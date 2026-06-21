import { motion } from 'framer-motion'
import { CHAPTERS, GAMES } from '../constants'
import { getRank, getRankProgress, getGameRank } from '../utils/ranks'
import Button from '../components/ui/Button'
import { useGame, checkChapterUnlock } from '../context/GameContext'
import { playClick } from '../utils/audio'

/** Progress dashboard with rank and chapter tracking */
export default function ProgressDashboard() {
  const { progress, navigate } = useGame()
  const rank = getRank(progress.totalScore)
  const rankProgress = getRankProgress(progress.totalScore)

  return (
    <section className="min-h-screen px-4 py-20 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="font-cinzel text-3xl text-gradient text-center mb-8">Slayer Progress</h2>

        <div className="glass-strong p-6 mb-8 text-center">
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 3 }} className="text-5xl mb-2">
            {rank.icon}
          </motion.div>
          <h3 className={`font-cinzel text-2xl ${rank.color}`}>{rank.label}</h3>
          <p className="text-white/50 text-sm mt-1">{progress.totalScore} total points</p>
          <div className="mt-4 h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${rankProgress}%` }} className="h-full bg-gradient-to-r from-teal to-gold rounded-full" />
          </div>
          <p className="text-white/40 text-xs mt-2">{rankProgress}% to next rank</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { label: 'Trials', value: `${progress.completedGames.length}/${GAMES.length}` },
            { label: 'Chapters', value: `${progress.readChapters.length}/${CHAPTERS.length}` },
            { label: 'Score', value: progress.totalScore },
          ].map((s) => (
            <div key={s.label} className="glass p-4 text-center">
              <div className="font-cinzel text-xl text-gold-glow">{s.value}</div>
              <div className="text-white/40 text-xs">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-2 mb-8">
          {GAMES.map((g) => {
            const score = progress.gameScores[g.id] || 0
            const gameRank = getGameRank(score, g.minScore)
            const done = progress.completedGames.includes(g.id)
            return (
              <div key={g.id} className={`glass p-3 flex items-center gap-3 ${done ? 'border-emerald/30' : ''}`}>
                <span className="text-2xl">{g.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-cinzel text-sm truncate">{g.title}</p>
                  <p className="text-white/40 text-xs">{done ? `${score} pts · ${gameRank.label}` : 'Not completed'}</p>
                </div>
                <span>{done ? '✅' : '⏳'}</span>
              </div>
            )
          })}
        </div>

        <div className="space-y-2 mb-8">
          <h3 className="font-cinzel text-sm text-purple-glow mb-2">Chapters</h3>
          {CHAPTERS.map((ch) => {
            const unlocked = checkChapterUnlock(ch, progress)
            const read = progress.readChapters.includes(ch.id)
            return (
              <div key={ch.id} className="glass p-3 flex items-center justify-between text-sm">
                <span className="text-white/70">Ch.{ch.id} {ch.title}</span>
                <span>{read ? '📖' : unlocked ? '📄' : '🔒'}</span>
              </div>
            )
          })}
        </div>

        <div className="flex justify-center">
          <Button onClick={() => { playClick(); navigate('hub') }}>Back to HQ</Button>
        </div>
      </motion.div>
    </section>
  )
}
