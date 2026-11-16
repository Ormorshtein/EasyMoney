const DAY_MS = 1000 * 60 * 60 * 24
const PREGNANCY_DAYS = 280

export function parseLocalDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function daysSince(lastPeriodDate) {
  return Math.floor((new Date() - parseLocalDate(lastPeriodDate)) / DAY_MS)
}

export function calculateWeek(lastPeriodDate) {
  return Math.min(Math.max(Math.floor(daysSince(lastPeriodDate) / 7) + 1, 1), 42)
}

export function daysUntilDue(lastPeriodDate) {
  return Math.max(PREGNANCY_DAYS - daysSince(lastPeriodDate), 0)
}

export function pregnancyProgress(lastPeriodDate) {
  return Math.min(Math.max(daysSince(lastPeriodDate) / PREGNANCY_DAYS, 0), 1)
}

export function dueDateOf(lastPeriodDate) {
  const date = parseLocalDate(lastPeriodDate)
  date.setDate(date.getDate() + PREGNANCY_DAYS)
  return date
}

export function calculateDueDate(lastPeriodDate) {
  return dueDateOf(lastPeriodDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function getTestDate(lastPeriodDate, weekNumber) {
  const start = parseLocalDate(lastPeriodDate)
  start.setDate(start.getDate() + weekNumber * 7)
  return start
}

export function testStatus(test, currentWeek) {
  if (test.week < currentWeek) return 'done'
  if (test.bookBy <= currentWeek) return 'book-now'
  return 'upcoming'
}

export function trimester(week) {
  if (week <= 13) return '1st Trimester'
  if (week <= 27) return '2nd Trimester'
  return '3rd Trimester'
}

export function weekOn(lastPeriodDate, date) {
  const days = Math.floor((date - parseLocalDate(lastPeriodDate)) / DAY_MS)
  return Math.min(Math.max(Math.floor(days / 7) + 1, 1), 42)
}
