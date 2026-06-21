import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CHAPTERS } from '../constants'
import { asset } from '../utils/assets'
import Button from '../components/ui/Button'
import { useGame, checkChapterUnlock } from '../context/GameContext'
import { playClick } from '../utils/audio'
import { isBirthdayUnlocked, getUnlockDateLabel } from '../utils/dateUnlock'

/** Interactive manga chapter reader */
export default function MangaChapter() {
  const { activeChapter, progress, markChapterRead, navigate } = useGame()
  const chapter = CHAPTERS.find((c) => c.id === activeChapter)
  const [panelIndex, setPanelIndex] = useState(0)

  if (!chapter) return null

  const unlocked = checkChapterUnlock(chapter, progress)
  if (!unlocked) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-strong p-8 text-center max-w-md">
          <p className="text-4xl mb-4">🔒</p>
          <h2 className="font-cinzel text-xl text-gradient mb-2">Chapter Locked</h2>
          <p className="text-white/60 mb-6">Complete more trials to unlock this chapter.</p>
          <Button onClick={() => { playClick(); navigate('hub') }}>Back to Hub</Button>
        </div>
      </section>
    )
  }

  const panels = chapter.panels
  const panel = panels[panelIndex]
  const isLast = panelIndex >= panels.length - 1

  const next = () => {
    playClick()
    if (isLast) {
      markChapterRead(chapter.id)
      navigate('hub')
    } else {
      setPanelIndex((i) => i + 1)
    }
  }

  return (
    <section className="min-h-screen px-4 py-20 max-w-2xl mx-auto">
      <motion.div key={panelIndex} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
        <div className="text-center mb-4">
          <span className="text-xs text-teal-glow uppercase tracking-widest">Chapter {chapter.id}</span>
          <h2 className="font-cinzel text-2xl text-gradient">{chapter.title}</h2>
          <p className="text-white/50 text-sm">{chapter.subtitle}</p>
        </div>

        {panel.image && (
          <div className="manga-panel mb-4 aspect-video">
            <img src={asset(panel.image.replace(/^\//, ''))} alt="" className="w-full h-full object-cover" loading="lazy" />
          </div>
        )}

        <div className="mb-6 px-2">
          {panel.speaker && (
            <p className="font-cinzel text-gold-glow text-sm mb-2">{panel.speaker}</p>
          )}
          <div className="speech-bubble max-w-lg mx-auto">{panel.bubble}</div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-white/40 text-sm">{panelIndex + 1} / {panels.length}</span>
          <Button variant={isLast ? 'gold' : 'primary'} onClick={next}>
            {isLast ? 'Complete Chapter ✓' : 'Next Panel →'}
          </Button>
        </div>
      </motion.div>

      {chapter.id === 5 && !isBirthdayUnlocked() && (
        <p className="text-center text-orange-glow mt-6 text-sm">
          The final chapter unlocks on {getUnlockDateLabel()}.
        </p>
      )}
    </section>
  )
}
