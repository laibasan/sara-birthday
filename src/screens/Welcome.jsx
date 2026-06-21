import { FRIEND_NAME } from '../constants/games'
import GlowingButton from '../components/GlowingButton'
import { useGame } from '../context/GameContext'
import { initAudio, playClick } from '../utils/audio'

/** Landing page with dramatic animated title */
export default function Welcome() {
  const { navigate } = useGame()

  const handleStart = () => {
    initAudio()
    playClick()
    navigate('story')
  }

  return (
    <section className="screen welcome-screen">
      <div className="welcome-sword left" aria-hidden="true">⚔️</div>
      <div className="welcome-sword right" aria-hidden="true">⚔️</div>

      <div className="welcome-content">
        <p className="welcome-kanji" aria-hidden="true">誕生日</p>
        <h1 className="welcome-title">
          Happy Birthday, {FRIEND_NAME}!
        </h1>
        <p className="welcome-subtitle">
          Complete the trials to unlock your birthday wishes.
        </p>
        <div className="welcome-sparkles" aria-hidden="true">
          {['✨', '🌸', '⚔️', '🔥', '💜'].map((s, i) => (
            <span key={i} className="sparkle-icon" style={{ animationDelay: `${i * 0.3}s` }}>
              {s}
            </span>
          ))}
        </div>
        <GlowingButton onClick={handleStart} variant="gold" className="welcome-btn">
          Start Journey ⚔️
        </GlowingButton>
      </div>

      <div className="welcome-scroll-hint" aria-hidden="true">
        <span>↓</span>
      </div>
    </section>
  )
}
