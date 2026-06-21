import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BIRTHDAY_WISHES, FRIEND_NAME } from '../constants'
import { asset } from '../utils/assets'
import Button from '../components/ui/Button'
import Fireworks from '../components/effects/Fireworks'
import SakuraPetals from '../components/effects/SakuraPetals'
import { useGame } from '../context/GameContext'
import { playClick, playVictory, toggleMusic } from '../utils/audio'
import { isBirthdayUnlocked } from '../utils/dateUnlock'

/** Birthday wishes reveal — only on June 27+ with all games done */
export default function Celebration() {
  const { navigate, setMusicOn, musicOn, allGamesComplete } = useGame()
  const [revealed, setRevealed] = useState(0)
  const [showFinal, setShowFinal] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!isBirthdayUnlocked() || !allGamesComplete) navigate('chamber')
  }, [allGamesComplete, navigate])

  useEffect(() => {
    if (!started) return
    if (revealed < BIRTHDAY_WISHES.length) {
      const t = setTimeout(() => setRevealed((r) => r + 1), 2000)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setShowFinal(true), 1500)
    return () => clearTimeout(t)
  }, [started, revealed])

  const handleStart = () => {
    playClick()
    if (!musicOn) { toggleMusic(true, 'celebration'); setMusicOn(true) }
    playVictory()
    setStarted(true)
  }

  return (
    <section className="min-h-screen px-4 py-20 max-w-2xl mx-auto relative">
      <Fireworks active={started} />
      <SakuraPetals count={30} />

      {!started ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <img src={asset('assets/celebration-scene.png')} alt="" className="rounded-2xl mb-6 border border-gold/30 shadow-2xl" />
          <h2 className="font-cinzel text-3xl text-gradient mb-4">The Birthday Chapter</h2>
          <p className="text-white/70 mb-8">Every trial conquered. Every chapter read. The wishes await.</p>
          <Button variant="gold" onClick={handleStart}>Reveal Birthday Wishes 🎂</Button>
        </motion.div>
      ) : (
        <div>
          <h2 className="font-cinzel text-2xl text-gradient text-center mb-8">Birthday Wishes ✨</h2>
          <div className="space-y-4">
            {BIRTHDAY_WISHES.slice(0, revealed).map((wish, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-strong p-4 flex gap-3"
              >
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-purple to-teal flex items-center justify-center text-sm font-bold shrink-0">
                  {i + 1}
                </span>
                <p className="text-white/85 leading-relaxed">{wish}</p>
              </motion.div>
            ))}
          </div>

          {showFinal && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-10 p-8 rounded-2xl border-2 border-gold/40 bg-gradient-to-br from-gold/10 to-purple/10 text-center"
            >
              <p className="text-4xl mb-4">⚔️🎂🌸</p>
              <h3 className="font-cinzel text-2xl text-gold-glow mb-2">
                You completed every chapter. Happy Birthday, {FRIEND_NAME}!
              </h3>
              <p className="text-white/60">May your path be forever illuminated.</p>
            </motion.div>
          )}

          {showFinal && (
            <div className="flex justify-center mt-8">
              <Button onClick={() => { playClick(); navigate('hub') }}>Return to HQ</Button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
