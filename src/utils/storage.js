import { STORAGE_KEY, DEFAULT_PROGRESS } from '../constants/games'

/** Load saved progress from localStorage */
export function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) }
    }
  } catch {
    // Corrupted data — start fresh
  }
  return { ...DEFAULT_PROGRESS }
}

/** Persist progress to localStorage */
export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage full or unavailable
  }
}

/** Reset all progress */
export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY)
  return { ...DEFAULT_PROGRESS }
}
