import { useState, useEffect, useCallback } from 'react'
import Button from '../components/ui/Button'
import Confetti from '../components/effects/Confetti'
import { useGame } from '../context/GameContext'
import { getGameRank } from '../utils/ranks'
import { playHit, playMiss, playVictory, playClick } from '../utils/audio'

const CHARS = [
  { id: 1, name: 'Blade', emoji: '🗡️', color: '#2dd4bf' },
  { id: 2, name: 'Spirit', emoji: '🎋', color: '#f472b6' },
  { id: 3, name: 'Thunder', emoji: '⚡', color: '#fbbf24' },
  { id: 4, name: 'Beast', emoji: '🐗', color: '#a855f7' },
  { id: 5, name: 'Water', emoji: '🌊', color: '#3b82f6' },
  { id: 6, name: 'Butterfly', emoji: '🦋', color: '#c084fc' },
]

const shuffle = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]] } return x }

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
  const [confetti, setConfetti] = useState(false)
  const [lock, setLock] = useState(false)

  const init = useCallback(() => {
    const pairs = shuffle(CHARS).slice(0, 6)
    setCards(shuffle([...pairs, ...pairs].map((c, i) => ({ ...c, uid: i }))))
    setFlipped([]); setMatched([]); setScore(0); setMoves(0); setTimer(0); setFinished(false)
  }, [])

  useEffect(() => { if (playing && !finished) { const t = setInterval(() => setTimer((x) => x + 1), 1000); return () => clearInterval(t) } }, [playing, finished])

  useEffect(() => {
    if (flipped.length === 2) {
      setLock(true); setMoves((m) => m + 1)
      const [a, b] = flipped
      if (cards[a].id === cards[b].id) {
        playHit(); setMatched((m) => [...m, a, b]); setScore((s) => s + Math.max(20 - moves, 5)); setFlipped([]); setLock(false)
      } else { playMiss(); setTimeout(() => { setFlipped([]); setLock(false) }, 700) }
    }
  }, [flipped, cards, moves])

  useEffect(() => {
    if (matched.length === 12 && playing) {
      const final = score + Math.max(60 - timer, 0)
      setScore(final); setFinished(true); setPlaying(false); setConfetti(true); playVictory()
      completeGame('memory-cards', final)
    }
  }, [matched, playing, score, timer, completeGame])

  const fmt = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`
  const start = () => { playClick(); init(); setPlaying(true) }
  const rank = getGameRank(score, 80)

  return (
    <div className="min-h-screen px-4 py-20 max-w-md mx-auto">
      <Confetti active={confetti} onDone={() => setConfetti(false)} />
      <h2 className="font-cinzel text-2xl text-gradient text-center mb-4">🃏 Memory Cards</h2>
      {playing && <p className="text-center text-sm text-white/50 mb-4">Score {score} · Moves {moves} · {fmt(timer)}</p>}

      {!playing && !finished && (
        <div className="glass p-6 text-center mb-6">
          <p className="text-white/70 mb-4">Match all slayer symbol pairs!</p>
          <Button onClick={start}>Begin Matching</Button>
        </div>
      )}

      {finished && (
        <div className="glass-strong p-6 text-center mb-6">
          <h3 className="font-cinzel text-gold-glow mb-2">🎉 All Matched!</h3>
          <p className="text-white/60 mb-1">Score: {score} · {rank.icon} {rank.label}</p>
          <div className="flex gap-3 justify-center mt-4 flex-wrap">
            <Button onClick={start}>Play Again</Button>
            <Button variant="ghost" onClick={() => { playClick(); onBack() }}>Back</Button>
          </div>
        </div>
      )}

      {playing && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {cards.map((card, i) => {
            const show = flipped.includes(i) || matched.includes(i)
            return (
              <button key={card.uid} onClick={() => { if (!lock && !show) { playClick(); setFlipped((f) => [...f, i]) } }}
                className={`aspect-[3/4] rounded-lg border-2 transition-all duration-300 ${show ? 'border-teal/50' : 'border-white/20 hover:border-teal/30'} ${matched.includes(i) ? 'opacity-70' : ''}`}
                style={{ background: show ? `linear-gradient(135deg, ${card.color}, #1a0a2e)` : 'linear-gradient(135deg, #1e1b4b, #312e81)' }}>
                <span className="text-2xl">{show ? card.emoji : '⚔️'}</span>
                {show && <p className="text-[10px] mt-1">{card.name}</p>}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
