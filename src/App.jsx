import { useGame } from './context/GameContext'
import SakuraPetals from './components/SakuraPetals'
import Particles from './components/Particles'
import MusicToggle from './components/MusicToggle'
import Welcome from './screens/Welcome'
import Story from './screens/Story'
import GameHub from './screens/GameHub'
import ProgressDashboard from './screens/ProgressDashboard'
import WishesLocked from './screens/WishesLocked'
import Celebration from './screens/Celebration'
import SwordSlash from './games/SwordSlash'
import MemoryCards from './games/MemoryCards'
import ReactionChallenge from './games/ReactionChallenge'
import BreathingQuiz from './games/BreathingQuiz'
import MazeCollect from './games/MazeCollect'
import { playClick } from './utils/audio'
import './App.css'

const GAME_COMPONENTS = {
  'sword-slash': SwordSlash,
  'memory-cards': MemoryCards,
  reaction: ReactionChallenge,
  'breathing-quiz': BreathingQuiz,
  'maze-collect': MazeCollect,
}

/** Main app shell — routes between screens */
export default function App() {
  const { currentScreen, activeGame, navigate, progress, resetAll } = useGame()

  const handleBackToHub = () => {
    playClick()
    navigate('hub')
  }

  const ActiveGame = activeGame ? GAME_COMPONENTS[activeGame] : null

  return (
    <div className="app">
      {/* Layered visual effects */}
      <div className="animated-bg" aria-hidden="true" />
      <Particles density={50} />
      <SakuraPetals count={20} />

      {/* Persistent UI chrome */}
      <MusicToggle />

      {currentScreen !== 'welcome' && currentScreen !== 'celebration' && (
        <nav className="top-nav">
          <button className="nav-btn" onClick={() => { playClick(); navigate('hub') }} title="Trial Hub">
            🏯 Hub
          </button>
          <button className="nav-btn" onClick={() => { playClick(); navigate('progress') }} title="Progress">
            📊 Progress
          </button>
          {progress.totalScore > 0 && (
            <span className="nav-score">⚔️ {progress.totalScore}</span>
          )}
        </nav>
      )}

      {/* Screen router */}
      <main className="main-content">
        {currentScreen === 'welcome' && <Welcome />}
        {currentScreen === 'story' && <Story />}
        {currentScreen === 'hub' && <GameHub />}
        {currentScreen === 'progress' && <ProgressDashboard />}
        {currentScreen === 'wishes-locked' && <WishesLocked />}
        {currentScreen === 'celebration' && <Celebration />}
        {currentScreen === 'game' && ActiveGame && <ActiveGame onBack={handleBackToHub} />}
      </main>

      {/* Dev reset — small footer link */}
      {progress.completedGames.length > 0 && currentScreen === 'hub' && (
        <button className="reset-btn" onClick={() => { if (confirm('Reset all progress?')) resetAll() }}>
          Reset Progress
        </button>
      )}
    </div>
  )
}
