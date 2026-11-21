import { calculateDueDate, parseLocalDate } from './pregnancy'

const DAY_MS = 24 * 60 * 60 * 1000
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

// Hard limits: a pregnancy can't have started in the future or more than ~43 weeks ago.
const MAX_DAYS_AGO = 43 * 7
// Soft limits: allowed after the user confirms.
const EARLIEST_LIKELY_DAYS = 21 // most pregnancy tests turn positive ~3–4 weeks after the last period
const PAST_DUE_DAYS = 40 * 7

const pad = (n) => String(n).padStart(2, '0')
export const toIsoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

function startOfToday(now) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

// Bounds for <input type="date" min/max> so the picker itself steers away from impossible dates.
export function lastPeriodBounds(now = new Date()) {
  const today = startOfToday(now)
  return { min: toIsoDate(new Date(today.getTime() - MAX_DAYS_AGO * DAY_MS)), max: toIsoDate(today) }
}

function isRealDate(dateStr) {
  if (!ISO_DATE.test(dateStr)) return false
  const [y, m, d] = dateStr.split('-').map(Number)
  const date = parseLocalDate(dateStr)
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d
}

/**
 * Checks a last-period date.
 * Returns { error } when it can't be right, { warning } when it's unusual and needs confirming,
 * and a `summary` ("33 weeks + 4 days · due 31 December 2026") whenever the date is usable.
 */
export function validateLastPeriodDate(dateStr, now = new Date()) {
  if (!dateStr) return { error: 'Please pick a date.' }
  if (!isRealDate(dateStr)) return { error: "That isn't a valid date." }

  const days = Math.round((startOfToday(now) - parseLocalDate(dateStr)) / DAY_MS)
  if (days < 0) return { error: 'That date is in the future.' }
  if (days > MAX_DAYS_AGO) {
    const weeks = Math.floor(days / 7)
    return { error: `That's ${weeks} weeks ago — longer than a pregnancy lasts. Please check the date, especially the year.` }
  }

  const summary = `That makes you ${Math.floor(days / 7)} weeks + ${days % 7} days · due ${calculateDueDate(dateStr)}`
  if (days < EARLIEST_LIKELY_DAYS) {
    return { summary, warning: `That's only ${days} day${days === 1 ? '' : 's'} ago — usually too early for a pregnancy test to show. Is the date right?` }
  }
  if (days > PAST_DUE_DAYS) {
    return { summary, warning: "That puts you past your due date. Is the date right?" }
  }
  return { summary }
}

export function isUsableLastPeriodDate(dateStr) {
  return !validateLastPeriodDate(dateStr).error
}
