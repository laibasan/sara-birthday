import { useState } from 'react'
import Button from '../components/ui/Button'
import Confetti from '../components/effects/Confetti'
import { useGame } from '../context/GameContext'
import { getGameRank } from '../utils/ranks'
import { playHit, playMiss, playVictory, playClick } from '../utils/audio'

const QUESTIONS = [
  { q: 'What breathing style uses flowing water forms?', options: ['Water Breathing', 'Flame Breathing', 'Wind Breathing', 'Sound Breathing'], answer: 0 },
  { q: 'What protects slayers from demon blood techniques?', options: ['Wisteria', 'Bamboo', 'Iron', 'Silk'], answer: 0 },
  { q: 'Which breathing style focuses on insect-like strikes?', options: ['Flower', 'Insect', 'Mist', 'Love'], answer: 1 },
  { q: 'What color often marks a Nichirin blade awakening?', options: ['Black', 'White', 'Gray', 'Brown'], answer: 0 },
  { q: 'Which form emphasizes speed and thunder?', options: ['Stone', 'Thunder', 'Sun', 'Moon'], answer: 1 },
  { q: 'What is the slayer corps primary mission?', options: ['Find treasure', 'Protect humanity', 'Rule the land', 'Train animals'], answer: 1 },
  { q: 'Which element is associated with calm focus?', options: ['Chaos', 'Water', 'Fire', 'Sand'], answer: 1 },
  { q: 'What marks extraordinary slayer awakening?', options: ['Demon Mark', 'Slayer Seal', 'Crest', 'Sigil'], answer: 0 },
]

export default function BreathingQuiz({ onBack }) {
  const { completeGame } = useGame()
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [finished, setFinished] = useState(false)
  const [confetti, setConfetti] = useState(false)

  const q = QUESTIONS[current]

  const answer = (i) => {
    if (selected !== null) return
    playClick(); setSelected(i)
    if (i === q.answer) { playHit(); setScore((s) => s + 10) } else playMiss()
    setTimeout(() => setShowResult(true), 400)
  }

  const next = () => {
    playClick()
    if (current + 1 >= QUESTIONS.length) {
      setFinished(true)
      if (score >= 70) { setConfetti(true); playVictory() }
      completeGame('breathing-quiz', score)
      return
    }
    setCurrent((c) => c + 1); setSelected(null); setShowResult(false)
  }

  const start = () => { playClick(); setStarted(true); setCurrent(0); setScore(0); setSelected(null); setShowResult(false); setFinished(false) }
  const rank = getGameRank(score, 70)

  return (
    <div className="min-h-screen px-4 py-20 max-w-lg mx-auto">
      <Confetti active={confetti} onDone={() => setConfetti(false)} />
      <h2 className="font-cinzel text-2xl text-gradient text-center mb-4">🌊 Breathing Quiz</h2>

      {!started && (
        <div className="glass p-6 text-center">
          <p className="text-white/70 mb-4">8 questions · 10 pts each · Need 70+ to pass</p>
          <Button onClick={start}>Begin Quiz</Button>
        </div>
      )}

      {finished && (
        <div className="glass-strong p-6 text-center">
          <h3 className="font-cinzel text-gold-glow mb-2">{score >= 70 ? '🌊 Master of Breathing!' : 'Study the scrolls!'}</h3>
          <p className="text-white/60 mb-1">{score}/{QUESTIONS.length * 10} · {rank.icon} {rank.label}</p>
          <div className="flex gap-3 justify-center mt-4 flex-wrap">
            <Button onClick={start}>Retry</Button>
            <Button variant="ghost" onClick={() => { playClick(); onBack() }}>Back</Button>
          </div>
        </div>
      )}

      {started && !finished && (
        <div className="glass-strong p-6">
          <p className="text-white/40 text-sm mb-4">Question {current + 1}/{QUESTIONS.length} · Score {score}</p>
          <p className="text-lg mb-6 leading-relaxed">{q.q}</p>
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              let cls = 'w-full text-left px-4 py-3 rounded-xl border transition-all '
              if (showResult) cls += i === q.answer ? 'border-emerald bg-emerald/20' : i === selected ? 'border-crimson bg-crimson/20' : 'border-white/10'
              else cls += selected === i ? 'border-teal bg-teal/10' : 'border-white/10 hover:border-teal/40'
              return (
                <button key={i} className={cls} onClick={() => answer(i)} disabled={selected !== null}>
                  <span className="text-purple-glow mr-2">{String.fromCharCode(65 + i)}.</span>{opt}
                </button>
              )
            })}
          </div>
          {showResult && <div className="mt-6 flex justify-center"><Button variant="gold" onClick={next}>{current + 1 >= QUESTIONS.length ? 'Results' : 'Next →'}</Button></div>}
        </div>
      )}
    </div>
  )
}
