import { useState, useEffect, useCallback, useRef } from 'react'
import Button from '../components/ui/Button'
import Confetti from '../components/effects/Confetti'
import { useGame } from '../context/GameContext'
import { getGameRank } from '../utils/ranks'
import { playHit, playMiss, playVictory, playClick } from '../utils/audio'

const COLS = 13; const ROWS = 11; const CELL = 28

export default function MazeCollect({ onBack }) {
  const { completeGame } = useGame()
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)
  const [player, setPlayer] = useState({ x: 1, y: 1 })
  const [spirits, setSpirits] = useState([])
  const [enemies, setEnemies] = useState([])
  const [walls, setWalls] = useState([])
  const [lives, setLives] = useState(3)
  const [confetti, setConfetti] = useState(false)
  const collected = useRef(0); const total = useRef(0)

  const gen = useCallback(() => {
    const w = []
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      if (x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1) w.push(`${x},${y}`)
      else if (Math.random() < 0.16 && !(x <= 2 && y <= 2)) w.push(`${x},${y}`)
    }
    setWalls(w)
    const sp = []; while (sp.length < 8) {
      const x = 1 + Math.floor(Math.random() * (COLS - 2)), y = 1 + Math.floor(Math.random() * (ROWS - 2))
      if (!w.includes(`${x},${y}`) && !(x <= 2 && y <= 2)) sp.push({ x, y, id: sp.length })
    }
    setSpirits(sp); total.current = sp.length; collected.current = 0
    const en = []; while (en.length < 3) {
      const x = 1 + Math.floor(Math.random() * (COLS - 2)), y = 1 + Math.floor(Math.random() * (ROWS - 2))
      if (!w.includes(`${x},${y}`) && !(x <= 3 && y <= 3) && !sp.some((s) => s.x === x && s.y === y)) en.push({ x, y, id: en.length })
    }
    setEnemies(en)
  }, [])

  const end = useCallback((final, won) => {
    setPlaying(false); setFinished(true)
    if (won || final >= 50) { setConfetti(true); playVictory() }
    completeGame('maze-collect', final)
  }, [completeGame])

  const start = () => { playClick(); setPlayer({ x: 1, y: 1 }); setScore(0); setLives(3); setFinished(false); gen(); setPlaying(true) }

  const move = useCallback((dx, dy) => {
    if (!playing) return
    setPlayer((p) => {
      const nx = p.x + dx, ny = p.y + dy
      if (walls.includes(`${nx},${ny}`) || nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) return p
      return { x: nx, y: ny }
    })
  }, [playing, walls])

  useEffect(() => {
    if (!playing) return
    const key = (e) => {
      const m = { ArrowUp: [0,-1], ArrowDown: [0,1], ArrowLeft: [-1,0], ArrowRight: [1,0], w: [0,-1], s: [0,1], a: [-1,0], d: [1,0] }
      if (m[e.key]) { e.preventDefault(); move(...m[e.key]) }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [playing, move])

  useEffect(() => {
    if (!playing) return
    const s = spirits.find((sp) => sp.x === player.x && sp.y === player.y)
    if (s) {
      playHit(); collected.current++
      const ns = score + 15; setScore(ns)
      setSpirits((x) => x.filter((sp) => sp.id !== s.id))
      if (collected.current >= total.current) end(ns + lives * 10, true)
    }
  }, [player, spirits, playing, score, lives, end])

  useEffect(() => {
    if (!playing) return
    if (enemies.some((e) => e.x === player.x && e.y === player.y)) {
      playMiss()
      setLives((l) => { const nl = l - 1; if (nl <= 0) end(score, false); else setPlayer({ x: 1, y: 1 }); return nl })
    }
  }, [player, enemies, playing, score, end])

  useEffect(() => {
    if (!playing) return
    const iv = setInterval(() => {
      setEnemies((ens) => ens.map((e) => {
        const dirs = [[0,-1],[0,1],[-1,0],[1,0]]; const [dx,dy] = dirs[Math.floor(Math.random()*4)]
        const nx = e.x + dx, ny = e.y + dy
        if (walls.includes(`${nx},${ny}`) || nx < 1 || ny < 1 || nx >= COLS-1 || ny >= ROWS-1) return e
        return { ...e, x: nx, y: ny }
      }))
    }, 450)
    return () => clearInterval(iv)
  }, [playing, walls])

  const rank = getGameRank(score, 50)

  return (
    <div className="min-h-screen px-4 py-20 max-w-lg mx-auto">
      <Confetti active={confetti} onDone={() => setConfetti(false)} />
      <h2 className="font-cinzel text-2xl text-gradient text-center mb-4">🏯 Maze Adventure</h2>

      {!playing && !finished && (
        <div className="glass p-6 text-center mb-4">
          <p className="text-white/70 mb-2">Use arrows or WASD. Collect ✨ avoid 👹</p>
          <Button onClick={start}>Enter the Maze</Button>
        </div>
      )}

      {playing && (
        <p className="text-center text-sm text-white/50 mb-3">Score {score} · Spirits {collected.current}/{total.current} · {'❤️'.repeat(lives)}</p>
      )}

      {finished && (
        <div className="glass-strong p-6 text-center mb-4">
          <h3 className="font-cinzel text-gold-glow mb-2">{collected.current >= total.current ? '🎉 Maze Conquered!' : 'Try Again!'}</h3>
          <p className="text-white/60 mb-1">Score {score} · {rank.icon} {rank.label}</p>
          <div className="flex gap-3 justify-center mt-4 flex-wrap">
            <Button onClick={start}>Retry</Button>
            <Button variant="ghost" onClick={() => { playClick(); onBack() }}>Back</Button>
          </div>
        </div>
      )}

      {playing && (
        <>
          <div className="overflow-x-auto flex justify-center">
            <div className="inline-grid border border-white/20 rounded-lg overflow-hidden" style={{ gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`, gridTemplateRows: `repeat(${ROWS}, ${CELL}px)` }}>
              {Array.from({ length: ROWS * COLS }).map((_, i) => {
                const x = i % COLS, y = Math.floor(i / COLS)
                const wall = walls.includes(`${x},${y}`)
                const isP = player.x === x && player.y === y
                const sp = spirits.find((s) => s.x === x && s.y === y)
                const en = enemies.find((e) => e.x === x && e.y === y)
                return (
                  <div key={i} className={`flex items-center justify-center text-sm ${wall ? 'bg-slate-800' : 'bg-emerald/5'}`}>
                    {isP ? '⚔️' : sp ? '✨' : en ? '👹' : ''}
                  </div>
                )
              })}
            </div>
          </div>
          <div className="flex flex-col items-center mt-6 select-none sm:hidden">
            <div className="grid grid-cols-3 gap-2 w-44">
              <div />
              <button
                className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xl font-bold bg-white/5 active:bg-white/20 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                onTouchStart={(e) => { e.preventDefault(); move(0, -1) }}
                onClick={() => move(0, -1)}
              >
                ▲
              </button>
              <div />

              <button
                className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xl font-bold bg-white/5 active:bg-white/20 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                onTouchStart={(e) => { e.preventDefault(); move(-1, 0) }}
                onClick={() => move(-1, 0)}
              >
                ◀
              </button>
              <div className="w-12 h-12 flex items-center justify-center text-white/30 text-[10px] font-bold">
                PAD
              </div>
              <button
                className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xl font-bold bg-white/5 active:bg-white/20 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                onTouchStart={(e) => { e.preventDefault(); move(1, 0) }}
                onClick={() => move(1, 0)}
              >
                ▶
              </button>

              <div />
              <button
                className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xl font-bold bg-white/5 active:bg-white/20 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                onTouchStart={(e) => { e.preventDefault(); move(0, 1) }}
                onClick={() => move(0, 1)}
              >
                ▼
              </button>
              <div />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
