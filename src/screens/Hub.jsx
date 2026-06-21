import { motion } from 'framer-motion'
import { CHAPTERS, GAMES, FRIEND_NAME } from '../constants'
import { asset } from '../utils/assets'
import Button from '../components/ui/Button'
import { useGame, checkChapterUnlock } from '../context/GameContext'
import { playClick } from '../utils/audio'
import { isBirthdayUnlocked, getUnlockDateLabel } from '../utils/dateUnlock'

/** Main hub — chapters, games, navigation */
export default function Hub() {
  const { progress, navigate, startGame, openChapter, allGamesComplete, birthdayUnlocked, rank } = useGame()

  return (
    <section className="min-h-screen px-4 py-20 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <h1 className="font-cinzel text-3xl sm:text-4xl text-gradient mb-2">Slayer Headquarters</h1>
        <p className="text-white/60">Welcome back, {FRIEND_NAME} · {rank.icon} {rank.label}</p>
      </motion.div>

      {/* Manga Chapters */}
      <div className="mb-12">
        <h2 className="font-cinzel text-xl text-teal-glow mb-4 flex items-center gap-2">
          <span>📖</span> Manga Chapters
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHAPTERS.map((ch) => {
            const unlocked = checkChapterUnlock(ch, progress)
            const read = progress.readChapters.includes(ch.id)
            return (
              <motion.button
                key={ch.id}
                whileHover={unlocked ? { scale: 1.02 } : {}}
                onClick={() => { if (unlocked) { playClick(); openChapter(ch.id) } }}
                className={`glass text-left p-4 transition-all ${unlocked ? 'hover:border-teal/40 cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs text-purple-glow">Ch. {ch.id}</span>
                  {read && <span className="text-emerald-glow text-xs">✓ Read</span>}
                  {!unlocked && <span className="text-xs">🔒</span>}
                </div>
                <h3 className="font-cinzel text-lg mb-1">{ch.title}</h3>
                <p className="text-white/50 text-xs">{ch.subtitle}</p>
                {ch.id === 5 && !birthdayUnlocked && (
                  <p className="text-orange-glow text-xs mt-2">Unlocks {getUnlockDateLabel()}</p>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Mini Games */}
      <div className="mb-12">
        <h2 className="font-cinzel text-xl text-crimson-glow mb-4 flex items-center gap-2">
          <span>⚔️</span> Demon Slayer Trials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GAMES.map((g) => {
            const done = progress.completedGames.includes(g.id)
            const score = progress.gameScores[g.id] || 0
            return (
              <motion.button
                key={g.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => { playClick(); startGame(g.id) }}
                className="glass p-4 text-left hover:border-gold/30 transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-3xl">{g.icon}</span>
                  {done && <span className="text-emerald-glow text-sm">✓</span>}
                </div>
                <h3 className="font-cinzel text-base mb-1">{g.title}</h3>
                <p className="text-white/50 text-xs mb-2">{g.description}</p>
                {score > 0 && <span className="text-gold-glow text-xs">Best: {score} pts</span>}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Hub actions */}
      <div className="flex flex-wrap gap-3 justify-center">
        <Button variant="ghost" onClick={() => { playClick(); navigate('progress') }}>📊 Progress</Button>
        <Button variant="gold" onClick={() => { playClick(); navigate('chamber') }}>
          {birthdayUnlocked && allGamesComplete ? '🎂 Birthday Chamber' : '🔒 Birthday Chamber'}
        </Button>
      </div>
    </section>
  )
}
