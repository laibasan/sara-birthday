import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { asset } from '../utils/assets'
import Button from '../components/ui/Button'
import CountdownTimer from '../components/ui/CountdownTimer'
import Fireworks from '../components/effects/Fireworks'
import { useGame } from '../context/GameContext'
import { playClick, playVictory } from '../utils/audio'
import { isBirthdayUnlocked, getUnlockDateLabel } from '../utils/dateUnlock'

/** Locked birthday chamber with countdown until June 27 */
export default function BirthdayChamber() {
  const { allGamesComplete, birthdayUnlocked, canOpenChamber, navigate } = useGame()
  const [gateOpen, setGateOpen] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (canOpenChamber && started) {
      playVictory()
      const t = setTimeout(() => setGateOpen(true), 1500)
      return () => clearTimeout(t)
    }
  }, [canOpenChamber, started])

  // Before June 27
  if (!birthdayUnlocked) {
    return (
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative max-w-lg w-full"
        >
          <div className="relative rounded-2xl overflow-hidden border border-purple-glow/30 shadow-2xl shadow-purple/20">
            <img src={asset('assets/birthday-gate.png')} alt="" className="w-full aspect-[4/3] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-transparent" />
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl"
            >
              🔒
            </motion.div>
          </div>

          <div className="glass-strong -mt-8 relative z-10 mx-4 p-6 text-center">
            <h2 className="font-cinzel text-2xl text-gradient mb-3">The Birthday Chamber</h2>

            {allGamesComplete ? (
              <p className="text-teal-glow mb-4 font-cinzel">
                The Demon Slayer trials are complete. Await the final chapter.
              </p>
            ) : (
              <p className="text-white/60 mb-4">
                Complete all five trials to prepare for the final chapter.
              </p>
            )}

            <p className="text-orange-glow text-lg font-cinzel mb-6">
              The final chapter unlocks on {getUnlockDateLabel()}.
            </p>

            <CountdownTimer />

            <div className="mt-6">
              <Button variant="ghost" onClick={() => { playClick(); navigate('hub') }}>Return to HQ</Button>
            </div>
          </div>
        </motion.div>
      </section>
    )
  }

  // June 27+ but games not complete
  if (!allGamesComplete) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-strong p-8 text-center max-w-md">
          <p className="text-4xl mb-4">⚔️</p>
          <h2 className="font-cinzel text-xl text-gradient mb-2">Almost There, Slayer</h2>
          <p className="text-white/60 mb-2">June 27 has arrived, but trials remain.</p>
          <p className="text-white/60 mb-6">Complete all five games to open the gate.</p>
          <Button onClick={() => { playClick(); navigate('hub') }}>Continue Trials</Button>
        </div>
      </section>
    )
  }

  // June 27+ and all games complete — gate opening ceremony
  if (!started) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center max-w-lg">
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 3 }}>
            <img src={asset('assets/birthday-gate.png')} alt="" className="rounded-2xl border border-gold/30 mb-6 shadow-2xl shadow-gold/20" />
          </motion.div>
          <h2 className="font-cinzel text-3xl text-gradient mb-4">The Gate Awaits</h2>
          <p className="text-white/70 mb-8">All trials complete. The birthday chapter is ready.</p>
          <Button variant="gold" onClick={() => { playClick(); setStarted(true) }}>
            Open the Gate 🎂
          </Button>
        </motion.div>
      </section>
    )
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <Fireworks active={gateOpen} />

      <AnimatePresence>
        {!gateOpen ? (
          <motion.div
            key="opening"
            exit={{ opacity: 0, scale: 1.2 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5 }}
              className="text-8xl mb-4"
            >
              🔓
            </motion.div>
            <p className="font-cinzel text-2xl text-gold-glow animate-pulse">Opening...</p>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-lg"
          >
            <img src={asset('assets/celebration-scene.png')} alt="" className="rounded-2xl mb-6 border border-gold/30" />
            <h2 className="font-cinzel text-3xl text-gradient mb-4">The Gate Is Open!</h2>
            <Button variant="gold" onClick={() => { playClick(); navigate('celebration') }}>
              Enter Birthday Wishes ✨
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
