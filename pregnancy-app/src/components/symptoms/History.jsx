import { AlertCircle, Sparkles, Trash2, X } from 'lucide-react'
import { adviceFor } from '../../utils/customSymptoms'
import { weekOn } from '../../utils/pregnancy'
import { dayLabel, groupByDay, timeOfDay } from '../../utils/symptomLog'

const shortDate = (date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

export function FilterBar({ entries, selected, onSelect }) {
  const counts = entries.reduce((acc, { symptom }) => ({ ...acc, [symptom]: (acc[symptom] || 0) + 1 }), {})
  const symptoms = Object.keys(counts).sort((a, b) => counts[b] - counts[a])
  const chip = (active) => `shrink-0 text-xs font-semibold px-3 py-2 rounded-full transition ${active ? 'bg-ink text-white' : 'bg-white text-ink-soft ring-1 ring-line'}`

  return (
    <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1">
      <button onClick={() => onSelect(null)} className={chip(!selected)}>All · {entries.length}</button>
      {symptoms.map((symptom) => (
        <button key={symptom} onClick={() => onSelect(symptom)} className={chip(selected === symptom)}>
          {symptom} · {counts[symptom]}
        </button>
      ))}
    </div>
  )
}

export function SymptomSummary({ symptom, entries, onClear }) {
  const days = groupByDay(entries)
  const first = new Date(entries.at(-1).at)
  const last = new Date(entries[0].at)
  const advice = adviceFor(symptom)

  return (
    <div className="card p-4 space-y-3 animate-fade-up">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-semibold text-ink">{symptom}</p>
          <p className="text-sm text-ink-soft mt-0.5">
            Logged {entries.length} time{entries.length > 1 ? 's' : ''} on {days.length} day{days.length > 1 ? 's' : ''}
            {days.length > 1 && <> · {shortDate(first)} – {shortDate(last)}</>}
          </p>
        </div>
        <button onClick={onClear} className="p-1.5 rounded-full text-ink-faint hover:bg-cream" aria-label="Clear filter"><X size={16} /></button>
      </div>
      {advice && (
        <div className="grid gap-2">
          <div className="bg-accent-soft rounded-2xl p-3 flex gap-2.5">
            <Sparkles size={15} className="text-accent-deep mt-0.5 shrink-0" />
            <p className="text-[13px] text-ink-soft leading-relaxed"><span className="font-bold text-accent-deep">What helps: </span>{advice.tip}</p>
          </div>
          <div className="bg-amber-50 rounded-2xl p-3 flex gap-2.5">
            <AlertCircle size={15} className="text-amber-600 mt-0.5 shrink-0" />
            <p className="text-[13px] text-ink-soft leading-relaxed"><span className="font-bold text-amber-700">Call your doctor if: </span>{advice.seeDoctor}</p>
          </div>
        </div>
      )}
    </div>
  )
}

function EntryRow({ entry, onSelect, onRemove }) {
  const date = new Date(entry.at)
  const { emoji, label } = timeOfDay(date)
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span className="w-9 h-9 rounded-xl bg-cream flex items-center justify-center text-base shrink-0" title={label}>{entry.approx ? '🗓️' : emoji}</span>
      <button onClick={() => onSelect(entry.symptom)} className="flex-1 min-w-0 text-left">
        <p className="text-sm font-semibold text-ink truncate">{entry.symptom}</p>
        <p className="text-xs text-ink-faint">
          {entry.approx ? 'Approx. date (logged before times were tracked)' : `${label} · ${date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`}
        </p>
        {entry.note && <p className="text-xs text-ink-soft italic mt-0.5 line-clamp-2">“{entry.note}”</p>}
      </button>
      <button onClick={() => onRemove(entry.id)} className="p-2 rounded-xl text-ink-faint hover:text-red-500 hover:bg-red-50 transition" aria-label="Delete entry">
        <Trash2 size={15} />
      </button>
    </div>
  )
}

export function Timeline({ entries, lastPeriodDate, onSelect, onRemove }) {
  return (
    <div className="space-y-4">
      {groupByDay(entries).map(({ date, entries: dayEntries }) => (
        <section key={date.toDateString()}>
          <div className="flex items-baseline justify-between px-1 mb-2">
            <p className="text-sm font-bold text-ink">{dayLabel(date)}</p>
            <p className="text-[11px] font-semibold text-ink-faint">Week {weekOn(lastPeriodDate, date)} · {dayEntries.length} logged</p>
          </div>
          <div className="card divide-y divide-line/60 overflow-hidden">
            {dayEntries.map((entry) => <EntryRow key={entry.id} entry={entry} onSelect={onSelect} onRemove={onRemove} />)}
          </div>
        </section>
      ))}
    </div>
  )
}
