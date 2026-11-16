// Builds calendar events for checkups: a pre-filled Google Calendar link and an .ics file
// (Apple Calendar, Outlook). No account connection needed — the user confirms in their calendar app.

const DEFAULT_DURATION_MIN = 60

const pad = (n) => String(n).padStart(2, '0')
const compactDate = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
const compactDateTime = (d) => `${compactDate(d)}T${pad(d.getHours())}${pad(d.getMinutes())}00`

function eventRange({ date, time }) {
  const [y, m, d] = date.split('-').map(Number)
  if (!time) {
    const start = new Date(y, m - 1, d)
    const end = new Date(y, m - 1, d + 1)
    return { allDay: true, start, end }
  }
  const [hh, mm] = time.split(':').map(Number)
  const start = new Date(y, m - 1, d, hh, mm)
  const end = new Date(start.getTime() + DEFAULT_DURATION_MIN * 60_000)
  return { allDay: false, start, end }
}

function eventText(test) {
  const coverage = `${test.coverage}${test.cost ? ` · ${test.cost}` : ''}`
  return {
    title: `🩺 ${test.name}`,
    details: `${test.description}\n\nPregnancy week ${test.week} · ${coverage}\n\nAdded from Pregnancy Companion.`,
  }
}

export function googleCalendarUrl(test, when) {
  const { allDay, start, end } = eventRange(when)
  const format = allDay ? compactDate : compactDateTime
  const { title, details } = eventText(test)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details,
    dates: `${format(start)}/${format(end)}`,
    ctz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

const escapeIcs = (text) => text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (c) => `\\${c}`)

export function downloadIcs(test, when) {
  const { allDay, start, end } = eventRange(when)
  const { title, details } = eventText(test)
  const timing = allDay
    ? [`DTSTART;VALUE=DATE:${compactDate(start)}`, `DTEND;VALUE=DATE:${compactDate(end)}`]
    : [`DTSTART:${compactDateTime(start)}`, `DTEND:${compactDateTime(end)}`]
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pregnancy Companion//EN', 'BEGIN:VEVENT',
    `UID:checkup-${test.id}-${Date.now()}@pregnancy-companion`,
    `DTSTAMP:${compactDateTime(new Date())}`,
    ...timing,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(details)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: `${test.name.replace(/[^\w]+/g, '-')}.ics` })
  link.click()
  URL.revokeObjectURL(url)
}

export function formatWhen({ date, time }) {
  const label = new Date(`${date}T00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
  return time ? `${label}, ${time}` : label
}
