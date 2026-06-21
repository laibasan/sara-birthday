import { useState, useEffect, useCallback, useRef } from 'react'
import Button from '../components/ui/Button'
import Confetti from '../components/effects/Confetti'
import { useGame } from '../context/GameContext'
import { getGameRank } from '../utils/ranks'
import { playHit, playMiss, playVictory, playClick } from '../utils/audio'

const DIFF = {
  easy: { label: 'Water Breathing', rounds: 8, ms: 1500, pts: 10 },
  medium: { label: 'Thunder Breathing', rounds: 12, ms: 1000, pts: 15 },
  hard: { label: 'Sun Breathing', rounds: 16, ms: 700, pts: 20 },
}

export default function ReactionChallenge({ onBack }) {
  const { completeGame } = useGame()
  const [diff, setDiff] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)
  const [round, setRound] = useState(0)
  const [target, setTarget] = useState(null)
  const [hits, setHits] = useState(0)
  const [misses, setMisses] = useState(0)
  const [confetti, setConfetti] = useState(false)
  const toRef = useRef(null)

  const clearTo = () => { if (toRef.current) { clearTimeout(toRef.current); toRef.current = null } }

  const spawn = useCallback(() => {
    clearTo()
    setTarget({ x: 15 + Math.random() * 70, y: 20 + Math.random() * 55 })
    toRef.current = setTimeout(() => { playMiss(); setMisses((m) => m + 1); setTarget(null); setRound((r) => r + 1) }, DIFF[diff].ms)
  }, [diff])

  useEffect(() => {
    if (!playing || !diff) return
    const cfg = DIFF[diff]
    if (round >= cfg.rounds) {
      clearTo(); setPlaying(false); setFinished(true)
      const final = hits * cfg.pts
      setScore(final)
      if (final >= 60) { setConfetti(true); playVictory() }
      completeGame('reaction', final)
      return
    }
    if (!target) { const d = setTimeout(spawn, 400 + Math.random() * 400); return () => clearTimeout(d) }
  }, [playing, diff, round, target, hits, spawn, completeGame])

  useEffect(() => () => clearTo(), [])

  const onHit = () => {
    clearTo(); playHit()
    setHits((h) => h + 1); setScore((s) => s + DIFF[diff].pts); setTarget(null); setRound((r) => r + 1)
  }

  const start = (d) => { playClick(); setDiff(d); setScore(0); setRound(0); setHits(0); setMisses(0); setTarget(null); setFinished(false); setPlaying(true) }
  const rank = getGameRank(score, 60)

  return (
    <div className="min-h-screen px-4 py-20 max-w-2xl mx-auto">
      <Confetti active={confetti} onDone={() => setConfetti(false)} />
      <h2 className="font-cinzel text-2xl text-gradient text-center mb-4">⚡ Reaction Training</h2>

      {playing && diff && (
        <p className="text-center text-sm text-white/50 mb-4">Round {round + 1}/{DIFF[diff].rounds} · Hits {hits} · Score {score}</p>
      )}

      {!playing && !finished && (
        <div className="glass p-6 text-center space-y-3">
          <p className="text-white/70 mb-2">Tap targets before they vanish!</p>
          {Object.entries(DIFF).map(([k, c]) => (
            <Button key={k} variant={k === 'hard' ? 'crimson' : k === 'medium' ? 'gold' : 'primary'} onClick={() => start(k)} className="w-full">
              {c.label} — {c.rounds} rounds
            </Button>
          ))}
        </div>
      )}

      {finished && (
        <div className="glass-strong p-6 text-center mb-6">
          <h3 className="font-cinzel text-gold-glow mb-2">{score >= 60 ? '⚡ Lightning Reflexes!' : 'Keep Practicing!'}</h3>
          <p className="text-white/60 mb-1">Hits {hits} · Misses {misses} · {rank.icon} {rank.label}</p>
          <div className="flex gap-3 justify-center mt-4 flex-wrap">
            <Button onClick={() => { setFinished(false); setDiff(null) }}>Try Again</Button>
            <Button variant="ghost" onClick={() => { playClick(); onBack() }}>Back</Button>
          </div>
        </div>
      )}

      {playing && target && (
        <div className="relative w-full h-[50vh] min-h-[260px] rounded-2xl border border-gold/30 bg-black/30">
          <button
            className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex items-center justify-center text-2xl select-none"
            style={{ left: `${target.x}%`, top: `${target.y}%` }}
            onClick={onHit}
            aria-label="Target"
          >
            <div className="absolute inset-0 rounded-full border-2 border-gold animate-ping opacity-75" />
            <div className="absolute inset-1 rounded-full border border-gold-glow bg-gold/20 flex items-center justify-center shadow-[0_0_15px_#fde68a]">
              ⚡
            </div>
          </button>
        </div>
      )}
      {playing && !target && round < DIFF[diff]?.rounds && <p className="text-center text-white/40 mt-8 animate-pulse">Get ready...</p>}
    </div>
  )
}
