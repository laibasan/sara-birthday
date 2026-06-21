import { STORAGE_KEY, DEFAULT_PROGRESS } from '../constants'

export function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) }
    // Migrate v1 key if present
    const v1 = localStorage.getItem('demon-slayer-birthday-progress')
    if (v1) {
      const old = JSON.parse(v1)
      return {
        ...DEFAULT_PROGRESS,
        totalScore: old.totalScore || 0,
        completedGames: old.completedGames || [],
        gameScores: old.gameScores || {},
        hasSeenStory: old.hasSeenStory || false,
      }
    }
  } catch { /* corrupted */ }
  return { ...DEFAULT_PROGRESS }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch { /* full */ }
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY)
  return { ...DEFAULT_PROGRESS }
}
