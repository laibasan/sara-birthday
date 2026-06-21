import { BIRTHDAY_MONTH, BIRTHDAY_DAY } from '../constants'

/** Check if June 27 has arrived (uses visitor's local date/time) */
export function isBirthdayUnlocked() {
  const now = new Date()
  const unlock = new Date(now.getFullYear(), BIRTHDAY_MONTH, BIRTHDAY_DAY, 0, 0, 0, 0)
  return now >= unlock
}

/** Milliseconds until June 27 00:00 local time; null if already unlocked */
export function getTimeUntilBirthday() {
  if (isBirthdayUnlocked()) return null
  const now = new Date()
  const target = new Date(now.getFullYear(), BIRTHDAY_MONTH, BIRTHDAY_DAY, 0, 0, 0, 0)
  return Math.max(0, target - now)
}

/** Format countdown as { days, hours, minutes, seconds } */
export function getCountdownParts() {
  const ms = getTimeUntilBirthday()
  if (ms === null) return null
  const totalSec = Math.floor(ms / 1000)
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  }
}

/** Human-readable unlock date string */
export function getUnlockDateLabel() {
  const date = new Date(new Date().getFullYear(), BIRTHDAY_MONTH, BIRTHDAY_DAY)
  return date.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })
}
