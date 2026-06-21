import { GAMES } from '../constants/games'
import GlowingButton from '../components/GlowingButton'
import ProgressBar from '../components/ProgressBar'
import { useGame } from '../context/GameContext'
import { playClick } from '../utils/audio'

/** Progress dashboard showing all trial status */
export default function ProgressDashboard() {
  const { progress, navigate, allGamesComplete } = useGame()

  return (
    <section className="screen progress-screen">
      <h2 className="screen-title cinzel">Slayer Progress</h2>
      <ProgressBar />

      <div className="progress-list">
        {GAMES.map((game) => {
          const isComplete = progress.completedGames.includes(game.id)
          const score = progress.gameScores[game.id] || 0
          return (
            <div key={game.id} className={`progress-item ${isComplete ? 'progress-item--done' : ''}`}>
              <span className="progress-item-icon">{game.icon}</span>
              <div className="progress-item-info">
                <h3>{game.title}</h3>
                <p>{isComplete ? `Completed — ${score} pts` : 'Not yet completed'}</p>
              </div>
              <span className="progress-item-status">
                {isComplete ? '✅' : '⏳'}
              </span>
            </div>
          )
        })}
      </div>

      <div className="progress-summary">
        <div className="progress-stat">
          <span className="progress-stat-value">{progress.completedGames.length}/{GAMES.length}</span>
          <span className="progress-stat-label">Trials Done</span>
        </div>
        <div className="progress-stat">
          <span className="progress-stat-value">{progress.totalScore}</span>
          <span className="progress-stat-label">Total Points</span>
        </div>
        <div className="progress-stat">
          <span className="progress-stat-value">{allGamesComplete ? '🎊' : '🔒'}</span>
          <span className="progress-stat-label">Wishes</span>
        </div>
      </div>

      <GlowingButton onClick={() => { playClick(); navigate('hub') }} variant="primary">
        Back to Trials
      </GlowingButton>
    </section>
  )
}
