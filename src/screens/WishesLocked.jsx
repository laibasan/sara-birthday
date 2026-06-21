import { GAMES } from '../constants/games'
import GlowingButton from '../components/GlowingButton'
import ProgressBar from '../components/ProgressBar'
import { useGame } from '../context/GameContext'
import { playClick } from '../utils/audio'

/** Locked wishes page — shown until all games complete */
export default function WishesLocked() {
  const { progress, navigate } = useGame()
  const remaining = GAMES.length - progress.completedGames.length

  return (
    <section className="screen wishes-locked-screen">
      <div className="lock-icon" aria-hidden="true">🔒</div>
      <h2 className="screen-title cinzel">Birthday Wishes Sealed</h2>
      <p className="screen-subtitle">
        Complete all trials to unlock your special birthday messages.
      </p>

      <ProgressBar />

      <div className="locked-message">
        <p>
          {remaining > 0
            ? `${remaining} trial${remaining > 1 ? 's' : ''} remaining...`
            : 'Almost there!'}
        </p>
        <div className="locked-games">
          {GAMES.map((g) => (
            <span
              key={g.id}
              className={`locked-game-icon ${progress.completedGames.includes(g.id) ? 'done' : ''}`}
              title={g.title}
            >
              {progress.completedGames.includes(g.id) ? '✅' : g.icon}
            </span>
          ))}
        </div>
      </div>

      <GlowingButton onClick={() => { playClick(); navigate('hub') }} variant="gold">
        Return to Trials
      </GlowingButton>
    </section>
  )
}
