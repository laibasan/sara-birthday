import { RANKS } from '../constants'

/** Get rank from total score */
export function getRank(totalScore) {
  let current = RANKS[0]
  for (const rank of RANKS) {
    if (totalScore >= rank.minScore) current = rank
  }
  return current
}

/** Get rank for a single game score (scaled thresholds) */
export function getGameRank(score, minScore) {
  if (score >= minScore * 2.5) return RANKS[3]
  if (score >= minScore * 1.8) return RANKS[2]
  if (score >= minScore) return RANKS[1]
  return RANKS[0]
}

/** Progress toward next rank (0-100) */
export function getRankProgress(totalScore) {
  const rank = getRank(totalScore)
  const idx = RANKS.findIndex((r) => r.id === rank.id)
  if (idx >= RANKS.length - 1) return 100
  const next = RANKS[idx + 1]
  const range = next.minScore - rank.minScore
  const progress = totalScore - rank.minScore
  return Math.min(100, Math.round((progress / range) * 100))
}
