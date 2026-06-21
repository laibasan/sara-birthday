import { GAMES } from '../constants/games'
import { useGame } from '../context/GameContext'

/** Visual progress bar showing game completion */
export default function ProgressBar() {
  const { progress } = useGame()
  const completed = progress.completedGames.length
  const total = GAMES.length
  const pct = (completed / total) * 100

  return (
    <div className="progress-bar-wrap">
      <div className="progress-bar-label">
        <span>Trials Completed</span>
        <span>{completed}/{total}</span>
      </div>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-bar-score">
        ⚔️ Total Score: <strong>{progress.totalScore}</strong>
      </div>
    </div>
  )
}
