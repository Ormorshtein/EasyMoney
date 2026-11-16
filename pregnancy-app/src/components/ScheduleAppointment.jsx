import { useState } from 'react'
import { CalendarPlus, Download, CheckCircle2 } from 'lucide-react'
import { downloadIcs, formatWhen, googleCalendarUrl } from '../utils/calendarEvents'

const STORAGE_KEY = 'scheduled_appointments'

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

export function getScheduled(testId) {
  return readAll()[testId] || null
}

function saveScheduled(testId, when) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readAll(), [testId]: when }))
}

const toInputDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export default function ScheduleAppointment({ test, suggestedDate, onScheduled }) {
  const saved = getScheduled(test.id)
  const [date, setDate] = useState(saved?.date || toInputDate(suggestedDate))
  const [time, setTime] = useState(saved?.time || '')
  const when = { date, time }

  function markScheduled() {
    saveScheduled(test.id, when)
    onScheduled?.(when)
  }

  function openGoogle() {
    window.open(googleCalendarUrl(test, when), '_blank', 'noopener')
    markScheduled()
  }

  function saveIcs() {
    downloadIcs(test, when)
    markScheduled()
  }

  return (
    <div className="rounded-2xl bg-cream p-3.5 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-ink">Schedule this appointment</p>
        {saved && (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 size={13} /> Added · {formatWhen(saved)}
          </span>
        )}
      </div>
      <div className="grid grid-cols-5 gap-2">
        <label className="col-span-3 text-[11px] font-semibold text-ink-soft">
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="field mt-1 py-2 px-3 text-base" />
        </label>
        <label className="col-span-2 text-[11px] font-semibold text-ink-soft">
          Time <span className="font-normal text-ink-faint">(optional)</span>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="field mt-1 py-2 px-3 text-base" />
        </label>
      </div>
      <div className="grid gap-2">
        <button onClick={openGoogle} disabled={!date} className="btn-primary py-3 text-sm flex items-center justify-center gap-1.5 disabled:opacity-50">
          <CalendarPlus size={16} /> Add to Google Calendar
        </button>
        <button onClick={saveIcs} disabled={!date} className="py-3 text-sm font-semibold rounded-2xl bg-white ring-1 ring-line text-ink-soft hover:text-ink flex items-center justify-center gap-1.5 disabled:opacity-50">
          <Download size={16} /> Apple Calendar / other (.ics)
        </button>
      </div>
      <p className="text-[11px] text-ink-faint">{time ? '1-hour event.' : 'No time set — it will be an all-day event.'} Your calendar opens so you can confirm.</p>
    </div>
  )
}
