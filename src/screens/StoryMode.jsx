import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import { useGame } from '../context/GameContext'
import { playClick } from '../utils/audio'

const LINES = [
  'In a world where shadows test the brave, a new warrior rises on the eve of destiny...',
  'You are a Demon Slayer trainee. Your blade is young, but your spirit burns bright.',
  'Five trials stand between you and the final chapter — a gate that opens only when the stars align.',
  'Complete every game. Read every chapter. On June 27, the birthday wishes shall be revealed.',
  '"Total Concentration Breathing... Begin!"',
]

/** Story mode introduction */
export default function StoryMode() {
  const { navigate, markStorySeen } = useGame()

  const handleContinue = () => {
    playClick(); markStorySeen(); navigate('hub')
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong max-w-2xl w-full p-6 sm:p-10"
      >
        <h2 className="font-cinzel text-3xl text-gradient text-center mb-2">Story Mode</h2>
        <p className="text-center text-white/50 text-sm mb-8">You are the chosen slayer</p>

        <div className="space-y-5 mb-10">
          {LINES.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.4 }}
              className={`leading-relaxed ${i === LINES.length - 1 ? 'text-gold-glow font-cinzel text-center text-lg italic' : 'text-white/75'}`}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <div className="flex justify-center gap-4 text-3xl mb-8 animate-breathe">
          {['🗡️', '🌊', '⚡', '🦋', '🏮'].map((e, i) => (
            <motion.span key={i} animate={{ y: [0, -8, 0] }} transition={{ delay: i * 0.2, repeat: Infinity, duration: 2 }}>{e}</motion.span>
          ))}
        </div>

        <div className="flex justify-center">
          <Button onClick={handleContinue}>Enter the Trials</Button>
        </div>
      </motion.div>
    </section>
  )
}
