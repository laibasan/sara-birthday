import { useState, useEffect, useCallback, useRef } from 'react'
import GlowingButton from '../components/GlowingButton'
import Confetti from '../components/Confetti'
import { useGame } from '../context/GameContext'
import { playSlash, playHit, playVictory, playClick } from '../utils/audio'

const GAME_DURATION = 30
const DEMON_EMOJIS = ['👹', '👺', '😈', '💀', '🦇']

/** Game 1: Click moving demons for points with slash effects */
export default function SwordSlash({ onBack }) {
  const { completeGame } = useGame()
  const [demons, setDemons] = useState([])
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [playing, setPlaying] = useState(false)
  const [slashes, setSlashes] = useState([])
  const [finished, setFinished] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const idRef = useRef(0)

  const spawnDemon = useCallback(() => {
    const id = ++idRef.current
    const demon = {
      id,
      x: 10 + Math.random() * 80,
      y: 15 + Math.random() * 65,
      emoji: DEMON_EMOJIS[Math.floor(Math.random() * DEMON_EMOJIS.length)],
      speed: 0.5 + Math.random() * 1.5,
      dir: Math.random() > 0.5 ? 1 : -1,
    }
    setDemons((d) => [...d, demon])
    setTimeout(() => {
      setDemons((d) => d.filter((dm) => dm.id !== id))
    }, 2000 + Math.random() * 1500)
  }, [])

  useEffect(() => {
    if (!playing || timeLeft <= 0) return
    const spawnInterval = setInterval(spawnDemon, 800)
    return () => clearInterval(spawnInterval)
  }, [playing, timeLeft, spawnDemon])

  useEffect(() => {
    if (!playing || timeLeft <= 0) return
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearInterval(timer)
  }, [playing, timeLeft])

  useEffect(() => {
    if (playing && timeLeft <= 0) {
      setPlaying(false)
      setFinished(true)
      if (score >= 100) {
        setShowConfetti(true)
        playVictory()
      }
      completeGame('sword-slash', score)
    }
  }, [playing, timeLeft, score, completeGame])

  const handleHit = (demon, e) => {
    playSlash()
    playHit()
    const rect = e.currentTarget.parentElement.getBoundingClientRect()
    const slashId = Date.now()
    setSlashes((s) => [...s, { id: slashId, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    setTimeout(() => setSlashes((s) => s.filter((sl) => sl.id !== slashId)), 400)
    setDemons((d) => d.filter((dm) => dm.id !== demon.id))
    setScore((s) => s + 10)
  }

  const startGame = () => {
    playClick()
    setScore(0)
    setTimeLeft(GAME_DURATION)
    setDemons([])
    setFinished(false)
    setPlaying(true)
  }

  return (
    <div className="game-screen sword-slash-game">
      <Confetti active={showConfetti} onDone={() => setShowConfetti(false)} />

      <div className="game-header">
        <h2 className="cinzel">⚔️ Sword Slash</h2>
        <div className="game-stats">
          <span>Score: <strong>{score}</strong></span>
          <span>Time: <strong>{timeLeft}s</strong></span>
        </div>
      </div>

      {!playing && !finished && (
        <div className="game-intro">
          <p>Click the demons before they disappear! Each hit = 10 points.</p>
          <p className="text-gold">Reach 100 points to complete the trial.</p>
          <GlowingButton onClick={startGame} variant="crimson">Draw Your Blade!</GlowingButton>
        </div>
      )}

      {finished && (
        <div className="game-result">
          <h3>{score >= 100 ? '🎉 Trial Complete!' : 'Keep Training!'}</h3>
          <p>Final Score: {score} points</p>
          <div className="game-result-actions">
            <GlowingButton onClick={startGame} variant="primary">Try Again</GlowingButton>
            <GlowingButton onClick={() => { playClick(); onBack() }} variant="secondary">Back to Hub</GlowingButton>
          </div>
        </div>
      )}

      {playing && (
        <div className="slash-arena">
          {demons.map((d) => (
            <button
              key={d.id}
              className="demon-target"
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
              onClick={(e) => handleHit(d, e)}
              aria-label="Demon target"
            >
              {d.emoji}
            </button>
          ))}
          {slashes.map((s) => (
            <div key={s.id} className="slash-effect" style={{ left: s.x, top: s.y }}>
              ✦
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
