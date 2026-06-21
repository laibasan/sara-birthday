import { useState, useEffect, useCallback, useRef } from 'react'
import GlowingButton from '../components/GlowingButton'
import Confetti from '../components/Confetti'
import { useGame } from '../context/GameContext'
import { playHit, playMiss, playVictory, playClick } from '../utils/audio'

const DIFFICULTIES = {
  easy: { label: 'Water Breathing', rounds: 8, lifetime: 1500, points: 10 },
  medium: { label: 'Thunder Breathing', rounds: 12, lifetime: 1000, points: 15 },
  hard: { label: 'Sun Breathing', rounds: 16, lifetime: 700, points: 20 },
}

/** Game 3: Click targets before they disappear */
export default function ReactionChallenge({ onBack }) {
  const { completeGame } = useGame()
  const [difficulty, setDifficulty] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)
  const [round, setRound] = useState(0)
  const [target, setTarget] = useState(null)
  const [hits, setHits] = useState(0)
  const [misses, setMisses] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const timeoutRef = useRef(null)

  const clearTargetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  const spawnTarget = useCallback(() => {
    clearTargetTimeout()
    setTarget({
      x: 15 + Math.random() * 70,
      y: 20 + Math.random() * 60,
      id: Date.now(),
    })
    const config = DIFFICULTIES[difficulty]
    timeoutRef.current = setTimeout(() => {
      playMiss()
      setMisses((m) => m + 1)
      setTarget(null)
      setRound((r) => r + 1)
    }, config.lifetime)
  }, [difficulty])

  useEffect(() => {
    if (!playing || !difficulty) return
    const config = DIFFICULTIES[difficulty]
    if (round >= config.rounds) {
      clearTargetTimeout()
      setPlaying(false)
      setFinished(true)
      const finalScore = hits * config.points
      setScore(finalScore)
      if (finalScore >= 60) {
        setShowConfetti(true)
        playVictory()
      }
      completeGame('reaction', finalScore)
      return
    }
    if (!target) {
      const delay = setTimeout(spawnTarget, 500 + Math.random() * 500)
      return () => clearTimeout(delay)
    }
  }, [playing, difficulty, round, target, hits, spawnTarget, completeGame])

  useEffect(() => () => clearTargetTimeout(), [])

  const handleHit = () => {
    clearTargetTimeout()
    playHit()
    const config = DIFFICULTIES[difficulty]
    setHits((h) => h + 1)
    setScore((s) => s + config.points)
    setTarget(null)
    setRound((r) => r + 1)
  }

  const startGame = (diff) => {
    playClick()
    setDifficulty(diff)
    setScore(0)
    setRound(0)
    setHits(0)
    setMisses(0)
    setTarget(null)
    setFinished(false)
    setPlaying(true)
  }

  return (
    <div className="game-screen reaction-game">
      <Confetti active={showConfetti} onDone={() => setShowConfetti(false)} />

      <div className="game-header">
        <h2 className="cinzel">⚡ Reaction Challenge</h2>
        {playing && difficulty && (
          <div className="game-stats">
            <span>Round: <strong>{round + 1}/{DIFFICULTIES[difficulty].rounds}</strong></span>
            <span>Hits: <strong>{hits}</strong></span>
            <span>Score: <strong>{score}</strong></span>
          </div>
        )}
      </div>

      {!playing && !finished && (
        <div className="game-intro">
          <p>Click the glowing targets before they vanish!</p>
          <p className="text-gold">Choose your breathing style:</p>
          <div className="difficulty-buttons">
            {Object.entries(DIFFICULTIES).map(([key, cfg]) => (
              <GlowingButton key={key} onClick={() => startGame(key)} variant={key === 'hard' ? 'crimson' : key === 'medium' ? 'gold' : 'teal'}>
                {cfg.label}
                <small>{cfg.rounds} rounds · {cfg.lifetime}ms</small>
              </GlowingButton>
            ))}
          </div>
        </div>
      )}

      {finished && (
        <div className="game-result">
          <h3>{score >= 60 ? '🎉 Lightning Reflexes!' : 'Keep Practicing!'}</h3>
          <p>Hits: {hits} | Misses: {misses} | Score: {score}</p>
          <div className="game-result-actions">
            <GlowingButton onClick={() => { setFinished(false); setDifficulty(null) }} variant="primary">Try Again</GlowingButton>
            <GlowingButton onClick={() => { playClick(); onBack() }} variant="secondary">Back to Hub</GlowingButton>
          </div>
        </div>
      )}

      {playing && target && (
        <div className="reaction-arena">
          <button
            className="reaction-target"
            style={{ left: `${target.x}%`, top: `${target.y}%` }}
            onClick={handleHit}
            aria-label="Reaction target"
          >
            <span className="target-ring" />
            <span className="target-core">⚡</span>
          </button>
        </div>
      )}

      {playing && !target && round < DIFFICULTIES[difficulty]?.rounds && (
        <div className="reaction-wait">Get ready...</div>
      )}
    </div>
  )
}
