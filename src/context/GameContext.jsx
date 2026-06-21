import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { loadProgress, saveProgress, resetProgress } from '../utils/storage'
import { GAMES } from '../constants/games'

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress)
  const [currentScreen, setCurrentScreen] = useState('welcome')
  const [activeGame, setActiveGame] = useState(null)
  const [musicOn, setMusicOn] = useState(false)

  // Persist on every progress change
  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const allGamesComplete = GAMES.every((g) => progress.completedGames.includes(g.id))

  const completeGame = useCallback((gameId, score) => {
    setProgress((prev) => {
      const game = GAMES.find((g) => g.id === gameId)
      const passed = score >= (game?.minScore ?? 0)
      const wasComplete = prev.completedGames.includes(gameId)
      const newCompleted =
        passed && !wasComplete
          ? [...prev.completedGames, gameId]
          : prev.completedGames
      const oldScore = prev.gameScores[gameId] || 0
      const bestScore = Math.max(oldScore, score)
      const scoreDiff = bestScore - oldScore
      const allDone = GAMES.every((g) => newCompleted.includes(g.id))
      return {
        ...prev,
        gameScores: { ...prev.gameScores, [gameId]: bestScore },
        completedGames: newCompleted,
        totalScore: prev.totalScore + scoreDiff,
        wishesUnlocked: allDone || prev.wishesUnlocked,
      }
    })
  }, [])

  const markStorySeen = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasSeenStory: true }))
  }, [])

  const resetAll = useCallback(() => {
    setProgress(resetProgress())
    setCurrentScreen('welcome')
    setActiveGame(null)
  }, [])

  const navigate = useCallback((screen) => {
    setCurrentScreen(screen)
    if (screen !== 'game') setActiveGame(null)
  }, [])

  const startGame = useCallback((gameId) => {
    setActiveGame(gameId)
    setCurrentScreen('game')
  }, [])

  return (
    <GameContext.Provider
      value={{
        progress,
        currentScreen,
        activeGame,
        musicOn,
        setMusicOn,
        allGamesComplete,
        completeGame,
        markStorySeen,
        resetAll,
        navigate,
        startGame,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
