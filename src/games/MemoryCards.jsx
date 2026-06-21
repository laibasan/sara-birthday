import { useState, useEffect, useCallback } from 'react'
import GlowingButton from '../components/GlowingButton'
import Confetti from '../components/Confetti'
import { useGame } from '../context/GameContext'
import { playHit, playMiss, playVictory, playClick } from '../utils/audio'

const CHARACTERS = [
  { id: 1, name: 'Tanjiro', emoji: '🗡️', color: '#2dd4bf' },
  { id: 2, name: 'Nezuko', emoji: '🎋', color: '#f472b6' },
  { id: 3, name: 'Zenitsu', emoji: '⚡', color: '#fbbf24' },
  { id: 4, name: 'Inosuke', emoji: '🐗', color: '#a855f7' },
  { id: 5, name: 'Giyu', emoji: '🌊', color: '#3b82f6' },
  { id: 6, name: 'Shinobu', emoji: '🦋', color: '#c084fc' },
]

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Game 2: Memory card matching with Demon Slayer characters */
export default function MemoryCards({ onBack }) {
  const { completeGame } = useGame()
  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(0)
  const [timer, setTimer] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [lock, setLock] = useState(false)

  const initCards = useCallback(() => {
    const pairs = shuffle(CHARACTERS).slice(0, 6)
    const deck = shuffle([...pairs, ...pairs].map((c, i) => ({ ...c, uid: i })))
    setCards(deck)
    setFlipped([])
    setMatched([])
    setScore(0)
    setMoves(0)
    setTimer(0)
    setFinished(false)
  }, [])

  useEffect(() => {
    if (!playing || finished) return
    const interval = setInterval(() => setTimer((t) => t + 1), 1000)
    return () => clearInterval(interval)
  }, [playing, finished])

  useEffect(() => {
    if (flipped.length === 2) {
      setLock(true)
      setMoves((m) => m + 1)
      const [a, b] = flipped
      if (cards[a].id === cards[b].id) {
        playHit()
        setMatched((m) => [...m, a, b])
        const bonus = Math.max(20 - moves, 5)
        setScore((s) => s + bonus)
        setFlipped([])
        setLock(false)
      } else {
        playMiss()
        setTimeout(() => {
          setFlipped([])
          setLock(false)
        }, 800)
      }
    }
  }, [flipped, cards, moves])

  useEffect(() => {
    if (matched.length === 12 && playing) {
      const timeBonus = Math.max(60 - timer, 0)
      const finalScore = score + timeBonus
      setScore(finalScore)
      setFinished(true)
      setPlaying(false)
      setShowConfetti(true)
      playVictory()
      completeGame('memory-cards', finalScore)
    }
  }, [matched, playing, score, timer, completeGame])

  const handleCardClick = (index) => {
    if (lock || flipped.includes(index) || matched.includes(index)) return
    playClick()
    setFlipped((f) => [...f, index])
  }

  const startGame = () => {
    playClick()
    initCards()
    setPlaying(true)
  }

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`

  return (
    <div className="game-screen memory-game">
      <Confetti active={showConfetti} onDone={() => setShowConfetti(false)} />

      <div className="game-header">
        <h2 className="cinzel">🃏 Memory Cards</h2>
        {playing && (
          <div className="game-stats">
            <span>Score: <strong>{score}</strong></span>
            <span>Moves: <strong>{moves}</strong></span>
            <span>Time: <strong>{formatTime(timer)}</strong></span>
          </div>
        )}
      </div>

      {!playing && !finished && (
        <div className="game-intro">
          <p>Match all Demon Slayer character pairs!</p>
          <p className="text-gold">Fewer moves and faster time = more points.</p>
          <GlowingButton onClick={startGame} variant="purple">Begin Matching</GlowingButton>
        </div>
      )}

      {finished && (
        <div className="game-result">
          <h3>🎉 All Pairs Matched!</h3>
          <p>Score: {score} | Moves: {moves} | Time: {formatTime(timer)}</p>
          <div className="game-result-actions">
            <GlowingButton onClick={startGame} variant="primary">Play Again</GlowingButton>
            <GlowingButton onClick={() => { playClick(); onBack() }} variant="secondary">Back to Hub</GlowingButton>
          </div>
        </div>
      )}

      {playing && (
        <div className="memory-grid">
          {cards.map((card, i) => {
            const isFlipped = flipped.includes(i) || matched.includes(i)
            return (
              <button
                key={card.uid}
                className={`memory-card ${isFlipped ? 'memory-card--flipped' : ''} ${matched.includes(i) ? 'memory-card--matched' : ''}`}
                onClick={() => handleCardClick(i)}
                style={{ '--card-color': card.color }}
                aria-label={isFlipped ? card.name : 'Hidden card'}
              >
                <div className="memory-card-inner">
                  <div className="memory-card-front">⚔️</div>
                  <div className="memory-card-back">
                    <span className="memory-emoji">{card.emoji}</span>
                    <span className="memory-name">{card.name}</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
