import { GAMES } from '../constants/games'
import GlowingButton from '../components/GlowingButton'
import ProgressBar from '../components/ProgressBar'
import { useGame } from '../context/GameContext'
import { playClick } from '../utils/audio'

/** Game selection hub */
export default function GameHub() {
  const { progress, startGame, navigate, allGamesComplete } = useGame()

  const handleGameClick = (gameId) => {
    playClick()
    startGame(gameId)
  }

  return (
    <section className="screen hub-screen">
      <h2 className="screen-title cinzel">Trial Selection</h2>
      <p className="screen-subtitle">Choose your challenge, slayer.</p>

      <ProgressBar />

      <div className="game-grid">
        {GAMES.map((game) => {
          const isComplete = progress.completedGames.includes(game.id)
          const score = progress.gameScores[game.id] || 0
          return (
            <button
              key={game.id}
              className={`game-card game-card--${game.color} ${isComplete ? 'game-card--complete' : ''}`}
              onClick={() => handleGameClick(game.id)}
            >
              {isComplete && <span className="game-card-badge">✓</span>}
              <span className="game-card-icon">{game.icon}</span>
              <h3 className="game-card-title">{game.title}</h3>
              <p className="game-card-desc">{game.description}</p>
              {score > 0 && <span className="game-card-score">Best: {score} pts</span>}
            </button>
          )
        })}
      </div>

      <div className="hub-actions">
        <GlowingButton onClick={() => { playClick(); navigate('progress') }} variant="secondary">
          View Progress
        </GlowingButton>
        <GlowingButton
          onClick={() => { playClick(); navigate(allGamesComplete ? 'celebration' : 'wishes-locked') }}
          variant={allGamesComplete ? 'gold' : 'secondary'}
        >
          {allGamesComplete ? '🎉 Birthday Wishes' : '🔒 Birthday Wishes'}
        </GlowingButton>
      </div>
    </section>
  )
}
