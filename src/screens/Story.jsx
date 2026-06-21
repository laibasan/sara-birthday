import GlowingButton from '../components/GlowingButton'
import { useGame } from '../context/GameContext'
import { playClick } from '../utils/audio'

/** Story introduction — become a Demon Slayer trainee */
export default function Story() {
  const { navigate, markStorySeen } = useGame()

  const handleContinue = () => {
    playClick()
    markStorySeen()
    navigate('hub')
  }

  return (
    <section className="screen story-screen">
      <div className="story-scroll">
        <h2 className="screen-title cinzel">The Tale Begins</h2>
        <div className="story-divider" aria-hidden="true">〰️ ⚔️ 〰️</div>

        <div className="story-text">
          <p className="story-paragraph fade-in" style={{ animationDelay: '0.2s' }}>
            In a world where demons lurk in the shadows, a new warrior awakens on a special day...
          </p>
          <p className="story-paragraph fade-in" style={{ animationDelay: '0.6s' }}>
            You have been chosen as a <strong>Demon Slayer trainee</strong>. Your mission is clear:
            master the ancient trials left by the Hashira and prove your worth.
          </p>
          <p className="story-paragraph fade-in" style={{ animationDelay: '1s' }}>
            Each trial you conquer will earn you <span className="text-gold">spirit points</span>.
            Complete all five challenges, and the greatest reward shall be revealed —
            <span className="text-teal"> birthday wishes</span> crafted just for you.
          </p>
          <p className="story-paragraph fade-in story-emphasis" style={{ animationDelay: '1.4s' }}>
            "Total Concentration Breathing... Begin!"
          </p>
        </div>

        <div className="story-characters" aria-hidden="true">
          <span>🗡️</span><span>🌊</span><span>⚡</span><span>🦋</span><span>🐗</span>
        </div>

        <GlowingButton onClick={handleContinue} variant="primary">
          Enter the Trials
        </GlowingButton>
      </div>
    </section>
  )
}
