import { useState, useEffect, useCallback, useRef } from 'react'
import GlowingButton from '../components/GlowingButton'
import Confetti from '../components/Confetti'
import { useGame } from '../context/GameContext'
import { playHit, playMiss, playVictory, playClick } from '../utils/audio'

const COLS = 15
const ROWS = 11
const CELL = 32

/** Game 5: Keyboard maze — collect spirits, avoid demons */
export default function MazeCollect({ onBack }) {
  const { completeGame } = useGame()
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)
  const [player, setPlayer] = useState({ x: 1, y: 1 })
  const [spirits, setSpirits] = useState([])
  const [enemies, setEnemies] = useState([])
  const [walls, setWalls] = useState([])
  const [showConfetti, setShowConfetti] = useState(false)
  const [lives, setLives] = useState(3)
  const collectedRef = useRef(0)
  const totalSpiritsRef = useRef(0)

  const generateMaze = useCallback(() => {
    const w = []
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1) w.push(`${x},${y}`)
        else if (Math.random() < 0.18 && !(x <= 2 && y <= 2)) w.push(`${x},${y}`)
      }
    }
    setWalls(w)

    const spiritPositions = []
    while (spiritPositions.length < 8) {
      const x = 1 + Math.floor(Math.random() * (COLS - 2))
      const y = 1 + Math.floor(Math.random() * (ROWS - 2))
      const key = `${x},${y}`
      if (!w.includes(key) && !(x <= 2 && y <= 2)) {
        spiritPositions.push({ x, y, id: spiritPositions.length })
      }
    }
    setSpirits(spiritPositions)
    totalSpiritsRef.current = spiritPositions.length
    collectedRef.current = 0

    const enemyPositions = []
    while (enemyPositions.length < 3) {
      const x = 1 + Math.floor(Math.random() * (COLS - 2))
      const y = 1 + Math.floor(Math.random() * (ROWS - 2))
      const key = `${x},${y}`
      if (!w.includes(key) && !(x <= 3 && y <= 3) && !spiritPositions.some((s) => s.x === x && s.y === y)) {
        enemyPositions.push({ x, y, id: enemyPositions.length, dir: Math.floor(Math.random() * 4) })
      }
    }
    setEnemies(enemyPositions)
  }, [])

  const startGame = () => {
    playClick()
    setPlayer({ x: 1, y: 1 })
    setScore(0)
    setLives(3)
    setFinished(false)
    generateMaze()
    setPlaying(true)
  }

  const endGame = useCallback((finalScore, won) => {
    setPlaying(false)
    setFinished(true)
    if (won || finalScore >= 50) {
      setShowConfetti(true)
      playVictory()
    }
    completeGame('maze-collect', finalScore)
  }, [completeGame])

  const movePlayer = useCallback((dx, dy) => {
    if (!playing) return
    setPlayer((p) => {
      const nx = p.x + dx
      const ny = p.y + dy
      if (walls.includes(`${nx},${ny}`)) return p
      if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) return p
      return { x: nx, y: ny }
    })
  }, [playing, walls])

  useEffect(() => {
    if (!playing) return
    const handleKey = (e) => {
      const map = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] }
      const dir = map[e.key]
      if (dir) {
        e.preventDefault()
        movePlayer(dir[0], dir[1])
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [playing, movePlayer])

  // Spirit collection
  useEffect(() => {
    if (!playing) return
    const spirit = spirits.find((s) => s.x === player.x && s.y === player.y)
    if (spirit) {
      playHit()
      collectedRef.current++
      const newScore = score + 15
      setScore(newScore)
      setSpirits((s) => s.filter((sp) => sp.id !== spirit.id))
      if (collectedRef.current >= totalSpiritsRef.current) {
        endGame(newScore + lives * 10, true)
      }
    }
  }, [player, spirits, playing, score, lives, endGame])

  // Enemy collision
  useEffect(() => {
    if (!playing) return
    const hit = enemies.some((e) => e.x === player.x && e.y === player.y)
    if (hit) {
      playMiss()
      setLives((l) => {
        const newLives = l - 1
        if (newLives <= 0) {
          endGame(score, false)
        } else {
          setPlayer({ x: 1, y: 1 })
        }
        return newLives
      })
    }
  }, [player, enemies, playing, score, endGame])

  // Enemy movement
  useEffect(() => {
    if (!playing) return
    const interval = setInterval(() => {
      setEnemies((ens) =>
        ens.map((e) => {
          const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]]
          let nd = e.dir
          if (Math.random() < 0.3) nd = Math.floor(Math.random() * 4)
          const [dx, dy] = dirs[nd]
          const nx = e.x + dx
          const ny = e.y + dy
          if (walls.includes(`${nx},${ny}`) || nx < 1 || ny < 1 || nx >= COLS - 1 || ny >= ROWS - 1) {
            return { ...e, dir: Math.floor(Math.random() * 4) }
          }
          return { ...e, x: nx, y: ny, dir: nd }
        })
      )
    }, 400)
    return () => clearInterval(interval)
  }, [playing, walls])

  return (
    <div className="game-screen maze-game">
      <Confetti active={showConfetti} onDone={() => setShowConfetti(false)} />

      <div className="game-header">
        <h2 className="cinzel">🏯 Spirit Maze</h2>
        {playing && (
          <div className="game-stats">
            <span>Score: <strong>{score}</strong></span>
            <span>Spirits: <strong>{collectedRef.current}/{totalSpiritsRef.current}</strong></span>
            <span>Lives: <strong>{'❤️'.repeat(lives)}</strong></span>
          </div>
        )}
      </div>

      {!playing && !finished && (
        <div className="game-intro">
          <p>Use arrow keys or WASD to collect all spirits ✨</p>
          <p className="text-gold">Avoid demons 👹 — you have 3 lives!</p>
          <GlowingButton onClick={startGame} variant="emerald">Enter the Maze</GlowingButton>
        </div>
      )}

      {finished && (
        <div className="game-result">
          <h3>{collectedRef.current >= totalSpiritsRef.current ? '🎉 Maze Conquered!' : 'The maze claims another...'}</h3>
          <p>Final Score: {score}</p>
          <div className="game-result-actions">
            <GlowingButton onClick={startGame} variant="primary">Try Again</GlowingButton>
            <GlowingButton onClick={() => { playClick(); onBack() }} variant="secondary">Back to Hub</GlowingButton>
          </div>
        </div>
      )}

      {playing && (
        <div className="maze-container">
          <div
            className="maze-grid"
            style={{ gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`, gridTemplateRows: `repeat(${ROWS}, ${CELL}px)` }}
          >
            {Array.from({ length: ROWS * COLS }).map((_, i) => {
              const x = i % COLS
              const y = Math.floor(i / COLS)
              const isWall = walls.includes(`${x},${y}`)
              const isPlayer = player.x === x && player.y === y
              const spirit = spirits.find((s) => s.x === x && s.y === y)
              const enemy = enemies.find((e) => e.x === x && e.y === y)
              return (
                <div key={i} className={`maze-cell ${isWall ? 'maze-wall' : 'maze-floor'}`}>
                  {isPlayer && <span className="maze-player">⚔️</span>}
                  {!isPlayer && spirit && <span className="maze-spirit">✨</span>}
                  {!isPlayer && !spirit && enemy && <span className="maze-enemy">👹</span>}
                </div>
              )
            })}
          </div>
          <p className="maze-hint">Arrow keys / WASD to move</p>
        </div>
      )}
    </div>
  )
}
