import './App.css'
import { useGame } from './context/GameContext'
import SakuraPetals from './components/effects/SakuraPetals'
import Particles from './components/effects/Particles'
import Lanterns from './components/effects/Lanterns'
import MusicControl from './components/ui/MusicControl'
import Nav from './components/ui/Nav'
import Cinematic from './screens/Cinematic'
import StoryMode from './screens/StoryMode'
import Hub from './screens/Hub'
import MangaChapter from './screens/MangaChapter'
import ProgressDashboard from './screens/ProgressDashboard'
import BirthdayChamber from './screens/BirthdayChamber'
import Celebration from './screens/Celebration'
import SwordSlash from './games/SwordSlash'
import MemoryCards from './games/MemoryCards'
import ReactionChallenge from './games/ReactionChallenge'
import BreathingQuiz from './games/BreathingQuiz'
import MazeCollect from './games/MazeCollect'

const GAMES = {
  'sword-slash': SwordSlash,
  'memory-cards': MemoryCards,
  reaction: ReactionChallenge,
  'breathing-quiz': BreathingQuiz,
  'maze-collect': MazeCollect,
}

/** Main application shell */
export default function App() {
  const { screen, activeGame, navigate } = useGame()
  const ActiveGame = activeGame ? GAMES[activeGame] : null
  const hideNav = screen === 'cinematic' || screen === 'celebration'

  return (
    <div className="relative min-h-screen">
      {/* Animated background layers */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-night via-[#0f172a] to-[#1a0a2e] animate-[bg-shift_20s_ease_infinite] bg-[length:400%_400%]" />
      <Particles count={45} />
      <SakuraPetals count={18} />
      <Lanterns />

      <MusicControl />
      {!hideNav && <Nav />}

      <main className="relative z-10">
        {screen === 'cinematic' && <Cinematic />}
        {screen === 'story' && <StoryMode />}
        {screen === 'hub' && <Hub />}
        {screen === 'manga' && <MangaChapter />}
        {screen === 'progress' && <ProgressDashboard />}
        {screen === 'chamber' && <BirthdayChamber />}
        {screen === 'celebration' && <Celebration />}
        {screen === 'game' && ActiveGame && (
          <ActiveGame onBack={() => navigate('hub')} />
        )}
      </main>
    </div>
  )
}
