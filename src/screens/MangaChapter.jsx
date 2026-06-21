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
    <section className="min-h-screen px-4 py-20 max-w-2xl mx-auto flex flex-col justify-center">
      <div className="text-center mb-6">
        <span className="text-xs text-teal-glow uppercase tracking-widest font-semibold">Chapter {chapter.id}</span>
        <h2 className="font-cinzel text-3xl text-gradient mt-1">{chapter.title}</h2>
        <p className="text-white/50 text-sm mt-1">{chapter.subtitle}</p>
      </div>

      <div className="relative min-h-[420px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={panelIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col justify-between"
          >
            <div>
              {panel.image && (
                <div className="manga-panel mb-6 aspect-video overflow-hidden rounded-xl border-2 border-white/10 shadow-2xl">
                  <img src={asset(panel.image.replace(/^\//, ''))} alt="" className="w-full h-full object-cover" loading="lazy" />
                </div>
              )}

              <div className="mb-6 px-2">
                {panel.speaker && (
                  <p className="font-cinzel text-gold-glow text-sm mb-2 font-bold tracking-wider">{panel.speaker}</p>
                )}
                <div className="speech-bubble max-w-lg mx-auto shadow-lg">{panel.bubble}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div>
          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mb-6">
            {panels.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { playClick(); setPanelIndex(idx) }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === panelIndex ? 'w-6 bg-teal' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to panel ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => { playClick(); setPanelIndex((i) => Math.max(0, i - 1)) }}
              disabled={panelIndex === 0}
            >
              ← Prev
            </Button>
            <span className="text-white/40 text-sm font-semibold">{panelIndex + 1} / {panels.length}</span>
            <Button variant={isLast ? 'gold' : 'primary'} onClick={next}>
              {isLast ? 'Complete Chapter ✓' : 'Next →'}
            </Button>
          </div>
        </div>
      </div>

      {chapter.id === 5 && !isBirthdayUnlocked() && (
        <p className="text-center text-orange-glow mt-8 text-sm animate-pulse">
          The final chapter unlocks on {getUnlockDateLabel()}.
        </p>
      )}
    </section>
  )
}
