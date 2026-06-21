import { useState } from 'react'
import GlowingButton from '../components/GlowingButton'
import Confetti from '../components/Confetti'
import { useGame } from '../context/GameContext'
import { playHit, playMiss, playVictory, playClick } from '../utils/audio'

const QUESTIONS = [
  {
    q: 'What is Tanjiro\'s breathing style?',
    options: ['Water Breathing', 'Flame Breathing', 'Wind Breathing', 'Sound Breathing'],
    answer: 0,
  },
  {
    q: 'What does Nezuko carry in her mouth?',
    options: ['A sword', 'A bamboo muzzle', 'A flower', 'A mask'],
    answer: 1,
  },
  {
    q: 'Which Hashira uses Insect Breathing?',
    options: ['Mitsuri', 'Shinobu', 'Kanao', 'Tamayo'],
    answer: 1,
  },
  {
    q: 'What color is Tanjiro\'s Nichirin sword after turning?',
    options: ['Blue', 'Black', 'Red', 'Yellow'],
    answer: 1,
  },
  {
    q: 'Who is known for Thunder Breathing?',
    options: ['Inosuke', 'Zenitsu', 'Tanjiro', 'Genya'],
    answer: 1,
  },
  {
    q: 'What is the demon slayer corps\' main goal?',
    options: ['Find treasure', 'Protect humanity from demons', 'Rule Japan', 'Train animals'],
    answer: 1,
  },
  {
    q: 'Which breathing style does Giyu use?',
    options: ['Flame', 'Water', 'Stone', 'Mist'],
    answer: 1,
  },
  {
    q: 'What marks a demon slayer who has awakened extraordinary power?',
    options: ['Demon Mark', 'Slayer Seal', 'Hashira Crest', 'Breathing Sigil'],
    answer: 0,
  },
]

/** Game 4: Multiple-choice Demon Slayer quiz */
export default function BreathingQuiz({ onBack }) {
  const { completeGame } = useGame()
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [finished, setFinished] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const question = QUESTIONS[current]

  const handleAnswer = (index) => {
    if (selected !== null) return
    playClick()
    setSelected(index)
    const correct = index === question.answer
    if (correct) {
      playHit()
      setScore((s) => s + 10)
    } else {
      playMiss()
    }
    setTimeout(() => {
      setShowResult(true)
    }, 500)
  }

  const handleNext = () => {
    playClick()
    if (current + 1 >= QUESTIONS.length) {
      const finalScore = score + (selected === question.answer ? 0 : 0)
      const total = score
      setFinished(true)
      if (total >= 70) {
        setShowConfetti(true)
        playVictory()
      }
      completeGame('breathing-quiz', total)
      return
    }
    setCurrent((c) => c + 1)
    setSelected(null)
    setShowResult(false)
  }

  const startQuiz = () => {
    playClick()
    setStarted(true)
    setCurrent(0)
    setScore(0)
    setSelected(null)
    setShowResult(false)
    setFinished(false)
  }

  return (
    <div className="game-screen quiz-game">
      <Confetti active={showConfetti} onDone={() => setShowConfetti(false)} />

      <div className="game-header">
        <h2 className="cinzel">🌊 Breathing Quiz</h2>
        {started && !finished && (
          <div className="game-stats">
            <span>Question: <strong>{current + 1}/{QUESTIONS.length}</strong></span>
            <span>Score: <strong>{score}</strong></span>
          </div>
        )}
      </div>

      {!started && (
        <div className="game-intro">
          <p>Test your Demon Slayer knowledge!</p>
          <p className="text-gold">8 questions · 10 points each · Need 70+ to pass.</p>
          <GlowingButton onClick={startQuiz} variant="teal">Begin Quiz</GlowingButton>
        </div>
      )}

      {finished && (
        <div className="game-result">
          <h3>{score >= 70 ? '🎉 Master of Breathing!' : 'Study the scrolls!'}</h3>
          <p>Final Score: {score}/{QUESTIONS.length * 10}</p>
          <div className="game-result-actions">
            <GlowingButton onClick={startQuiz} variant="primary">Retry Quiz</GlowingButton>
            <GlowingButton onClick={() => { playClick(); onBack() }} variant="secondary">Back to Hub</GlowingButton>
          </div>
        </div>
      )}

      {started && !finished && (
        <div className="quiz-content">
          <div className="quiz-question-card">
            <p className="quiz-question">{question.q}</p>
            <div className="quiz-options">
              {question.options.map((opt, i) => {
                let cls = 'quiz-option'
                if (showResult) {
                  if (i === question.answer) cls += ' quiz-option--correct'
                  else if (i === selected) cls += ' quiz-option--wrong'
                } else if (selected === i) cls += ' quiz-option--selected'
                return (
                  <button key={i} className={cls} onClick={() => handleAnswer(i)} disabled={selected !== null}>
                    <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span>
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
          {showResult && (
            <GlowingButton onClick={handleNext} variant="gold" className="quiz-next-btn">
              {current + 1 >= QUESTIONS.length ? 'See Results' : 'Next Question →'}
            </GlowingButton>
          )}
        </div>
      )}
    </div>
  )
}
