import { GameProvider } from './context/GameContext'
import App from './App'

export default function Root() {
  return (
    <GameProvider>
      <App />
    </GameProvider>
  )
}
