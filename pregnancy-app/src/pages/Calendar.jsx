import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'
import { calculateWeek, getTestDate, dueDateOf, testStatus } from '../utils/pregnancy'
import { medicalTests } from '../data/medicalTests'
import { Page, PageHeader, SectionLabel } from '../components/ui'
import ScheduleAppointment, { getScheduled } from '../components/ScheduleAppointment'
import { formatWhen } from '../utils/calendarEvents'

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

const STATUS = {
  'done':     { icon: CheckCircle2,  label: 'Done',     dot: 'bg-emerald-400', tile: 'bg-emerald-50 text-emerald-600' },
  'book-now': { icon: AlertTriangle, label: 'Book now', dot: 'bg-amber-400',   tile: 'bg-amber-50 text-amber-600' },
  'upcoming': { icon: Clock,         label: 'Upcoming', dot: 'bg-sky-400',     tile: 'bg-sky-50 text-sky-600' },
}

const FILTERS = [['all', 'All'], ['upcoming', 'Upcoming'], ['done', 'Done']]

const keyOf = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
const sameDay = (a, b) => keyOf(a) === keyOf(b)

function monthCells(year, month) {
  const offset = new Date(year, month, 1).getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => new Date(year, month, i + 1))]
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

function TestCard({ test, currentWeek, suggestedDate, expanded, onToggle }) {
  const status = testStatus(test, currentWeek)
  const [scheduled, setScheduled] = useState(() => getScheduled(test.id))
  const { icon: Icon, tile } = STATUS[status]
  return (
    <div className="card overflow-hidden">
      <button className="w-full p-4 flex items-start gap-3 text-left" onClick={onToggle}>
        <span className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${tile}`}><Icon size={18} /></span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-ink text-sm">{test.name}</p>
          <div className="flex gap-1.5 mt-1.5 flex-wrap">
            <span className="chip bg-accent-soft text-accent-deep">Week {test.week}</span>
            <span className={`chip ${test.coverage === 'HMO covered' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'}`}>
              {test.coverage}{test.cost ? ` · ${test.cost}` : ''}
            </span>
            {test.urgent && <span className="chip bg-red-50 text-red-600">Time-sensitive</span>}
            {scheduled && <span className="chip bg-sky-50 text-sky-700">📅 {formatWhen(scheduled)}</span>}
          </div>
        </div>
        <ChevronDown size={17} className={`text-ink-faint mt-1 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>
      {expanded && (
        <div className="px-4 pb-4 pt-3 border-t border-line/70 space-y-2">
          <p className="text-sm text-ink-soft leading-relaxed">{test.description}</p>
          {status === 'book-now' && <p className="text-xs text-amber-800 bg-amber-50 rounded-xl px-3 py-2">Book now — you're at week {currentWeek} and this is due at week {test.week}.</p>}
          {test.urgent && status !== 'done' && <p className="text-xs text-red-700 bg-red-50 rounded-xl px-3 py-2">Narrow time window — book as early as possible.</p>}
          <ScheduleAppointment test={test} suggestedDate={suggestedDate} onScheduled={setScheduled} />
        </div>
      )}
    </div>
  )
}

export default function Calendar({ lastPeriodDate }) {
  const today = new Date()
  const currentWeek = calculateWeek(lastPeriodDate)
  const dueDate = useMemo(() => dueDateOf(lastPeriodDate), [lastPeriodDate])

  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() })
  const [selectedDate, setSelectedDate] = useState(null)
  const [expandedTest, setExpandedTest] = useState(null)
  const [filter, setFilter] = useState('all')

  const testsByDay = useMemo(() => {
    const map = {}
    medicalTests.forEach((test) => {
      const key = keyOf(getTestDate(lastPeriodDate, test.week))
      ;(map[key] ||= []).push(test)
    })
    return map
  }, [lastPeriodDate])

  function shiftMonth(delta) {
    const d = new Date(view.year, view.month + delta, 1)
    setView({ year: d.getFullYear(), month: d.getMonth() })
    setSelectedDate(null)
  }

  function jumpTo(date) {
    setView({ year: date.getFullYear(), month: date.getMonth() })
    setSelectedDate(date)
  }

  const monthLabel = new Date(view.year, view.month, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  const selectedTests = selectedDate ? testsByDay[keyOf(selectedDate)] || [] : []
  const listed = medicalTests.filter((t) => {
    const s = testStatus(t, currentWeek)
    return filter === 'all' || (filter === 'done' ? s === 'done' : s !== 'done')
  })

  return (
    <Page>
      <PageHeader eyebrow={`Week ${currentWeek}`} title="Checkups" subtitle="Your tests and scans — tap one to add it to your calendar." />

      <div className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => shiftMonth(-1)} className="w-9 h-9 rounded-xl hover:bg-accent-soft flex items-center justify-center text-ink-soft" aria-label="Previous month"><ChevronLeft size={18} /></button>
          <div className="text-center">
            <p className="font-display text-lg font-semibold">{monthLabel}</p>
            <button onClick={() => jumpTo(today)} className="text-[11px] font-semibold text-accent">Today</button>
          </div>
          <button onClick={() => shiftMonth(1)} className="w-9 h-9 rounded-xl hover:bg-accent-soft flex items-center justify-center text-ink-soft" aria-label="Next month"><ChevronRight size={18} /></button>
        </div>

        <div className="grid grid-cols-7 mb-1">
          {DAYS.map((d, i) => <div key={i} className="text-center text-[11px] font-bold text-ink-faint py-1">{d}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {monthCells(view.year, view.month).map((date, idx) => {
            if (!date) return <div key={`empty-${idx}`} />
            const tests = testsByDay[keyOf(date)] || []
            const isSelected = selectedDate && sameDay(date, selectedDate)
            const isToday = sameDay(date, today)
            const isDue = sameDay(date, dueDate)
            const statuses = tests.map((t) => testStatus(t, currentWeek))
            const dot = statuses.includes('book-now') ? 'book-now' : statuses.every((s) => s === 'done') ? 'done' : 'upcoming'
            return (
              <button
                key={keyOf(date)}
                onClick={() => { setSelectedDate(isSelected ? null : date); setExpandedTest(null) }}
                className={`relative aspect-square flex flex-col items-center justify-center rounded-2xl text-sm font-semibold transition ${
                  isSelected ? 'bg-accent text-white shadow-glow'
                    : isToday ? 'bg-accent-soft text-accent-deep ring-1 ring-accent/30'
                    : tests.length ? 'bg-cream text-ink hover:bg-accent-soft' : 'text-ink-soft hover:bg-cream'
                }`}
              >
                {isDue ? <span className="text-base leading-none">🍼</span> : date.getDate()}
                {tests.length > 0 && <span className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : STATUS[dot].dot}`} />}
              </button>
            )
          })}
        </div>

        <div className="flex gap-4 mt-4 pt-3 border-t border-line/70 flex-wrap justify-center">
          {Object.values(STATUS).map(({ dot, label }) => (
            <span key={label} className="flex items-center gap-1.5 text-[11px] text-ink-soft"><span className={`w-2 h-2 rounded-full ${dot}`} />{label}</span>
          ))}
          <span className="flex items-center gap-1.5 text-[11px] text-ink-soft">🍼 Due date</span>
        </div>
      </div>

      {selectedDate ? (
        <>
          <SectionLabel right={<button onClick={() => setSelectedDate(null)} className="text-xs font-semibold text-accent">Show all</button>}>
            {selectedDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
          </SectionLabel>
          {selectedTests.length === 0
            ? <div className="card p-5 text-center text-sm text-ink-soft">{sameDay(selectedDate, dueDate) ? 'Your due date 💛' : 'Nothing scheduled on this day.'}</div>
            : <div className="space-y-3">
                {selectedTests.map((test) => (
                  <TestCard key={test.id} test={test} currentWeek={currentWeek} suggestedDate={getTestDate(lastPeriodDate, test.week)} expanded={expandedTest === test.id} onToggle={() => setExpandedTest(expandedTest === test.id ? null : test.id)} />
                ))}
              </div>}
        </>
      ) : (
        <>
          <div className="flex gap-2 mt-6 mb-3">
            {FILTERS.map(([id, label]) => (
              <button key={id} onClick={() => setFilter(id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition ${filter === id ? 'bg-ink text-white' : 'bg-white text-ink-soft ring-1 ring-line'}`}>
                {label}
              </button>
            ))}
          </div>
          <ol className="relative ml-4 border-l-2 border-dashed border-line space-y-3">
            {listed.map((test) => {
              const date = getTestDate(lastPeriodDate, test.week)
              const status = testStatus(test, currentWeek)
              const { dot } = STATUS[status]
              const scheduled = getScheduled(test.id)
              return (
                <li key={test.id} className="relative pl-5">
                  <span className={`absolute -left-[7px] top-5 w-3 h-3 rounded-full ring-4 ring-cream ${dot}`} />
                  <button onClick={() => jumpTo(date)} className={`card w-full px-4 py-3 flex justify-between items-center gap-3 text-left hover:shadow-lift transition ${status === 'done' ? 'opacity-60' : ''}`}>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">{test.name}</p>
                      <p className="text-xs text-ink-faint mt-0.5">Week {test.week} · {date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
                    </div>
                    {scheduled && <span className="chip bg-sky-50 text-sky-700 shrink-0">📅 {formatWhen(scheduled)}</span>}
                    {!scheduled && status === 'book-now' && <span className="chip bg-amber-100 text-amber-700 shrink-0">Book now</span>}
                    {!scheduled && status !== 'book-now' && test.urgent && status !== 'done' && <span className="chip bg-red-50 text-red-600 shrink-0">Urgent</span>}
                  </button>
                </li>
              )
            })}
          </ol>
        </>
      )}
    </Page>
  )
}
