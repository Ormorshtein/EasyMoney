import { useState } from 'react'
import { parseLocalDate } from './pregnancy'

// Each entry: { id, symptom, at: ISO timestamp, note?: her own words, approx?: true }
// `approx` marks entries migrated from the old per-week format, which had no date or time.
const STORAGE_KEY = 'symptom_entries'
const LEGACY_KEY = /^symptoms_week_(\d+)$/

function readEntries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function migrateLegacyEntries(lastPeriodDate) {
  const legacyKeys = Object.keys(localStorage).filter((key) => LEGACY_KEY.test(key))
  if (legacyKeys.length === 0) return null

  const migrated = legacyKeys.flatMap((key) => {
    const week = Number(key.match(LEGACY_KEY)[1])
    const day = parseLocalDate(lastPeriodDate)
    day.setDate(day.getDate() + (week - 1) * 7)
    day.setHours(12, 0, 0, 0)
    const symptoms = JSON.parse(localStorage.getItem(key) || '[]')
    return symptoms.map((symptom, i) => ({ id: `legacy-${week}-${i}`, symptom, at: day.toISOString(), approx: true }))
  })
  legacyKeys.forEach((key) => localStorage.removeItem(key))
  return migrated
}

function loadEntries(lastPeriodDate) {
  const entries = readEntries()
  const migrated = migrateLegacyEntries(lastPeriodDate)
  if (!migrated) return entries
  const merged = [...entries, ...migrated]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
  return merged
}

export function useSymptomLog(lastPeriodDate) {
  const [entries, setEntries] = useState(() => loadEntries(lastPeriodDate))

  function save(next) {
    setEntries(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  return {
    entries: [...entries].sort((a, b) => b.at.localeCompare(a.at)),
    add(symptom, date = new Date(), note = '') {
      const entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, symptom, at: date.toISOString(), ...(note && note !== symptom ? { note } : {}) }
      save([...entries, entry])
      return entry
    },
    remove(id) {
      save(entries.filter((entry) => entry.id !== id))
    },
  }
}

const TIMES_OF_DAY = [
  { from: 5, label: 'Morning', emoji: '🌅' },
  { from: 12, label: 'Afternoon', emoji: '☀️' },
  { from: 17, label: 'Evening', emoji: '🌆' },
  { from: 21, label: 'Night', emoji: '🌙' },
]

export function timeOfDay(date) {
  const hour = date.getHours()
  if (hour < 5) return TIMES_OF_DAY[3]
  return [...TIMES_OF_DAY].reverse().find((t) => hour >= t.from)
}

const dayKey = (date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`

export function groupByDay(entries) {
  const groups = new Map()
  entries.forEach((entry) => {
    const date = new Date(entry.at)
    const key = dayKey(date)
    if (!groups.has(key)) groups.set(key, { date, entries: [] })
    groups.get(key).entries.push(entry)
  })
  return [...groups.values()]
}

export function dayLabel(date) {
  const today = new Date()
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)
  const formatted = date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
  if (dayKey(date) === dayKey(today)) return `Today · ${formatted}`
  if (dayKey(date) === dayKey(yesterday)) return `Yesterday · ${formatted}`
  return formatted
}
