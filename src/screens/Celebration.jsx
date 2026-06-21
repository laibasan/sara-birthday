import { useState, useEffect } from 'react'
import { BIRTHDAY_WISHES, FRIEND_NAME } from '../constants/games'
import GlowingButton from '../components/GlowingButton'
import Fireworks from '../components/Fireworks'
import { useGame } from '../context/GameContext'
import { playVictory, playClick, toggleMusic } from '../utils/audio'

/** Final celebration with wishes reveal */
export default function Celebration() {
  const { navigate, setMusicOn, musicOn } = useGame()
  const [revealedCount, setRevealedCount] = useState(0)
  const [showFinal, setShowFinal] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!started) return
    if (revealedCount < BIRTHDAY_WISHES.length) {
      const timer = setTimeout(() => setRevealedCount((c) => c + 1), 2000)
      return () => clearTimeout(timer)
    }
    const finalTimer = setTimeout(() => setShowFinal(true), 1500)
    return () => clearTimeout(finalTimer)
  }, [started, revealedCount])

  const handleBegin = () => {
    playClick()
    if (!musicOn) {
      toggleMusic(true)
      setMusicOn(true)
    }
    playVictory()
    setStarted(true)
  }

  return (
    <section className="screen celebration-screen">
      <Fireworks active={started} />

      {!started ? (
        <div className="celebration-intro">
          <div className="celebration-swords" aria-hidden="true">⚔️ ✨ ⚔️</div>
          <h2 className="screen-title cinzel celebration-title">
            All Trials Complete!
          </h2>
          <p className="screen-subtitle">
            You have proven yourself worthy, {FRIEND_NAME}.
          </p>
          <GlowingButton onClick={handleBegin} variant="gold" className="celebration-begin-btn">
            Reveal Birthday Wishes 🎂
          </GlowingButton>
        </div>
      ) : (
        <div className="celebration-wishes">
          <h2 className="screen-title cinzel">Birthday Wishes ✨</h2>
          <div className="wishes-list">
            {BIRTHDAY_WISHES.slice(0, revealedCount).map((wish, i) => (
              <div key={i} className="wish-card fade-in" style={{ animationDelay: '0.1s' }}>
                <span className="wish-number">{i + 1}</span>
                <p>{wish}</p>
              </div>
            ))}
          </div>

          {showFinal && (
            <div className="final-message fade-in">
              <div className="final-sword" aria-hidden="true">⚔️</div>
              <h3 className="cinzel">
                You have completed the trials. Happy Birthday, {FRIEND_NAME}! 🎂
              </h3>
              <p>May your path be forever illuminated. 🌸</p>
            </div>
          )}
        </div>
      )}

      {showFinal && (
        <GlowingButton
          onClick={() => { playClick(); navigate('hub') }}
          variant="primary"
          className="celebration-back-btn"
        >
          Return to Hub
        </GlowingButton>
      )}
    </section>
  )
}
