import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { GAMES, CHAPTERS } from '../constants'
import { loadProgress, saveProgress, resetProgress } from '../utils/storage'
import { isBirthdayUnlocked } from '../utils/dateUnlock'
import { getRank } from '../utils/ranks'

const GameContext = createContext(null)

/** Check if a manga chapter is unlocked */
export function checkChapterUnlock(chapter, progress) {
  const req = chapter.unlockRequirement
  const gamesDone = progress.completedGames.length
  if (req.type === 'cinematic') return progress.hasSeenCinematic
  if (req.type === 'games') return gamesDone >= req.count
  if (req.type === 'birthday') return isBirthdayUnlocked() && gamesDone >= req.games
  return false
}

export function GameProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress)
  const [screen, setScreen] = useState(() => {
    const p = loadProgress()
    if (!p.hasSeenCinematic) return 'cinematic'
    if (!p.hasSeenStory) return 'story'
    return 'hub'
  })
  const [activeGame, setActiveGame] = useState(null)
  const [activeChapter, setActiveChapter] = useState(null)
  const [musicOn, setMusicOn] = useState(false)
  const [musicTheme, setMusicThemeState] = useState(progress.musicTheme || 'intro')

  useEffect(() => { saveProgress(progress) }, [progress])

  // Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', progress.darkMode !== false)
  }, [progress.darkMode])

  const allGamesComplete = GAMES.every((g) => progress.completedGames.includes(g.id))
  const birthdayUnlocked = isBirthdayUnlocked()
  const canOpenChamber = allGamesComplete && birthdayUnlocked
  const rank = getRank(progress.totalScore)

  const completeGame = useCallback((gameId, score) => {
    setProgress((prev) => {
      const game = GAMES.find((g) => g.id === gameId)
      const passed = score >= (game?.minScore ?? 0)
      const wasComplete = prev.completedGames.includes(gameId)
      const newCompleted = passed && !wasComplete ? [...prev.completedGames, gameId] : prev.completedGames
      const oldScore = prev.gameScores[gameId] || 0
      const bestScore = Math.max(oldScore, score)
      return {
        ...prev,
        gameScores: { ...prev.gameScores, [gameId]: bestScore },
        completedGames: newCompleted,
        totalScore: prev.totalScore + (bestScore - oldScore),
      }
    })
  }, [])

  const markChapterRead = useCallback((chapterId) => {
    setProgress((prev) => ({
      ...prev,
      readChapters: prev.readChapters.includes(chapterId)
        ? prev.readChapters
        : [...prev.readChapters, chapterId],
    }))
  }, [])

  const markCinematicSeen = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasSeenCinematic: true }))
  }, [])

  const markStorySeen = useCallback(() => {
    setProgress((prev) => ({ ...prev, hasSeenStory: true }))
  }, [])

  const toggleDarkMode = useCallback(() => {
    setProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }))
  }, [])

  const resetAll = useCallback(() => {
    setProgress(resetProgress())
    setScreen('cinematic')
    setActiveGame(null)
    setActiveChapter(null)
  }, [])

  const navigate = useCallback((s) => {
    setScreen(s)
    if (s !== 'game') setActiveGame(null)
    if (s !== 'manga') setActiveChapter(null)
  }, [])

  const startGame = useCallback((id) => { setActiveGame(id); setScreen('game') }, [])
  const openChapter = useCallback((id) => { setActiveChapter(id); setScreen('manga') }, [])

  const getUnlockedChapters = useCallback(() =>
    CHAPTERS.filter((ch) => checkChapterUnlock(ch, progress)), [progress])

  return (
    <GameContext.Provider value={{
      progress, screen, activeGame, activeChapter, musicOn, setMusicOn,
      musicTheme, setMusicThemeState, allGamesComplete, birthdayUnlocked,
      canOpenChamber, rank, completeGame, markChapterRead, markCinematicSeen,
      markStorySeen, toggleDarkMode, resetAll, navigate, startGame, openChapter,
      getUnlockedChapters, checkChapterUnlock,
    }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used within GameProvider')
  return ctx
}
