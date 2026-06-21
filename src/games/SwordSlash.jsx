import { useState, useEffect, useCallback, useRef } from 'react'
import Button from '../components/ui/Button'
import Confetti from '../components/effects/Confetti'
import { useGame } from '../context/GameContext'
import { getGameRank } from '../utils/ranks'
import { playSlash, playHit, playVictory, playClick } from '../utils/audio'

const DURATION = 30
const DEMONS = ['👹', '👺', '😈', '💀', '🦇']

export default function SwordSlash({ onBack }) {
  const { completeGame } = useGame()
  const [demons, setDemons] = useState([])
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(DURATION)
  const [playing, setPlaying] = useState(false)
  const [slashes, setSlashes] = useState([])
  const [finished, setFinished] = useState(false)
  const [confetti, setConfetti] = useState(false)
  const idRef = useRef(0)

  const spawn = useCallback(() => {
    const id = ++idRef.current
    setDemons((d) => [...d, { id, x: 10 + Math.random() * 80, y: 15 + Math.random() * 65, emoji: DEMONS[Math.floor(Math.random() * DEMONS.length)] }])
    setTimeout(() => setDemons((d) => d.filter((x) => x.id !== id)), 2000 + Math.random() * 1500)
  }, [])

  useEffect(() => {
    if (!playing || timeLeft <= 0) return
    const s = setInterval(spawn, 800)
    return () => clearInterval(s)
  }, [playing, timeLeft, spawn])

  useEffect(() => {
    if (!playing || timeLeft <= 0) return
    const t = setInterval(() => setTimeLeft((x) => x - 1), 1000)
    return () => clearInterval(t)
  }, [playing, timeLeft])

  useEffect(() => {
    if (playing && timeLeft <= 0) {
      setPlaying(false); setFinished(true)
      if (score >= 100) { setConfetti(true); playVictory() }
      completeGame('sword-slash', score)
    }
  }, [playing, timeLeft, score, completeGame])

  const hit = (d, e) => {
    playSlash(); playHit()
    const rect = e.currentTarget.parentElement.getBoundingClientRect()
    const sid = Date.now()
    setSlashes((s) => [...s, { id: sid, x: e.clientX - rect.left, y: e.clientY - rect.top }])
    setTimeout(() => setSlashes((s) => s.filter((x) => x.id !== sid)), 400)
    setDemons((ds) => ds.filter((x) => x.id !== d.id))
    setScore((s) => s + 10)
  }

  const start = () => { playClick(); setScore(0); setTimeLeft(DURATION); setDemons([]); setFinished(false); setPlaying(true) }
  const rank = getGameRank(score, 100)

  return (
    <div className="min-h-screen px-4 py-20 max-w-2xl mx-auto">
      <Confetti active={confetti} onDone={() => setConfetti(false)} />
      <h2 className="font-cinzel text-2xl text-gradient text-center mb-4">⚔️ Sword Slash Trial</h2>

      {playing && (
        <div className="flex justify-center gap-6 text-sm text-white/60 mb-4">
          <span>Score: <strong className="text-gold-glow">{score}</strong></span>
          <span>Time: <strong className="text-gold-glow">{timeLeft}s</strong></span>
        </div>
      )}

      {!playing && !finished && (
        <div className="glass p-6 text-center mb-6">
          <p className="text-white/70 mb-4">Tap the demons before they vanish! 10 pts each. Need 100+ to pass.</p>
          <Button variant="crimson" onClick={start}>Draw Your Blade!</Button>
        </div>
      )}

      {finished && (
        <div className="glass-strong p-6 text-center mb-6">
          <h3 className="font-cinzel text-gold-glow text-xl mb-2">{score >= 100 ? '🎉 Trial Complete!' : 'Keep Training!'}</h3>
          <p className="text-white/60 mb-1">Score: {score} · {rank.icon} {rank.label}</p>
          <div className="flex gap-3 justify-center mt-4 flex-wrap">
            <Button onClick={start}>Try Again</Button>
            <Button variant="ghost" onClick={() => { playClick(); onBack() }}>Back</Button>
          </div>
        </div>
      )}

      {playing && (
        <div className="relative w-full h-[55vh] min-h-[280px] rounded-2xl border border-crimson/30 bg-black/30 overflow-hidden touch-none">
          {demons.map((d) => (
            <button key={d.id} className="absolute text-4xl sm:text-5xl animate-pulse cursor-crosshair active:scale-125 transition-transform" style={{ left: `${d.x}%`, top: `${d.y}%` }} onClick={(e) => hit(d, e)} aria-label="Demon">{d.emoji}</button>
          ))}
          {slashes.map((s) => (
            <div
              key={s.id}
              className="absolute pointer-events-none"
              style={{ left: s.x, top: s.y, transform: 'translate(-50%,-50%)' }}
            >
              <div className="text-teal-glow text-5xl animate-slash select-none">✦</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
