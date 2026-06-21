import { getGameRank } from '../../utils/ranks'
import Button from './Button'

/** Shared game completion screen with rank display */
export default function GameResult({ title, score, minScore, passed, onRetry, onBack }) {
  const rank = getGameRank(score, minScore)

  return (
    <div className="game-result">
      <h3>{passed ? `🎉 ${title}` : 'Keep Training!'}</h3>
      <p>Score: {score} points</p>
      <p className={`${rank.color} font-cinzel text-lg`}>{rank.icon} {rank.label}</p>
      <div className="game-result-actions">
        <Button onClick={onRetry}>Try Again</Button>
        <Button variant="ghost" onClick={onBack}>Back to HQ</Button>
      </div>
    </div>
  )
}
