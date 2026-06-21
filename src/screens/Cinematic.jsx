import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FRIEND_NAME } from '../constants'
import { asset } from '../utils/assets'
import Button from '../components/ui/Button'
import { useGame } from '../context/GameContext'
import { initAudio, playClick, playSlash } from '../utils/audio'

/** Opening cinematic with sword slash animation */
export default function Cinematic() {
  const { navigate, markCinematicSeen } = useGame()
  const [phase, setPhase] = useState(0)
  const [slash, setSlash] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => { setSlash(true); playSlash() }, 2200),
      setTimeout(() => setPhase(2), 3200),
      setTimeout(() => setPhase(3), 4500),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const handleBegin = () => {
    initAudio(); playClick()
    markCinematicSeen()
    navigate('story')
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${asset('assets/hero-landscape.png')})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night/60 via-night/40 to-night/90" />

      <AnimatePresence>
        {slash && (
          <>
            {/* Water Breathing Slash */}
            <motion.div
              initial={{ scale: 0, rotate: -45, opacity: 1 }}
              animate={{ scale: 3.5, rotate: 35, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center"
            >
              <div className="w-full h-2 bg-gradient-to-r from-transparent via-teal-glow to-transparent shadow-[0_0_50px_#2dd4bf,0_0_100px_#06b6d4]" />
            </motion.div>
            {/* Flame Breathing Slash */}
            <motion.div
              initial={{ scale: 0, rotate: 135, opacity: 1 }}
              animate={{ scale: 3.5, rotate: 55, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center"
            >
              <div className="w-full h-2 bg-gradient-to-r from-transparent via-gold-glow to-transparent shadow-[0_0_50px_#eab308,0_0_100px_#f97316]" />
            </motion.div>
            {/* Screen Flash */}
            <motion.div
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-white z-30 pointer-events-none"
            />
          </>
        )}
      </AnimatePresence>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
          className="text-crimson-glow font-cinzel text-lg mb-4 tracking-widest"
        >
          誕生日 · BIRTHDAY SAGA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, letterSpacing: '0.3em', filter: 'blur(8px)' }}
          animate={phase >= 2 ? { opacity: 1, letterSpacing: '0.05em', filter: 'blur(0)' } : {}}
          transition={{ duration: 1.2 }}
          className="font-cinzel text-4xl sm:text-5xl md:text-6xl font-bold text-gradient mb-4"
        >
          Happy Birthday, {FRIEND_NAME}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : {}}
          className="text-white/70 text-lg mb-10"
        >
          A Demon Slayer journey awaits. Five trials. Five chapters. One destiny.
        </motion.p>

        {phase >= 3 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Button variant="gold" onClick={handleBegin}>
              Begin Your Journey ⚔️
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
