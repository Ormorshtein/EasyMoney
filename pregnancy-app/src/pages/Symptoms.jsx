import { useState } from 'react'
import { ChevronDown, AlertCircle, Sparkles, X, Plus } from 'lucide-react'
import { calculateWeek } from '../utils/pregnancy'
import { commonSymptoms, symptomAdvice } from '../data/symptoms'
import { EmptyState, Page, PageHeader, SectionLabel } from '../components/ui'

function SymptomCard({ symptom, expanded, onToggle, onRemove }) {
  const advice = symptomAdvice[symptom]
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-2 p-4">
        <button className="flex-1 flex items-center gap-3 text-left" onClick={onToggle}>
          <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
          <span className="font-semibold text-ink text-sm">{symptom}</span>
          {advice?.common && <span className="chip bg-cream text-ink-soft">Common</span>}
        </button>
        <button onClick={onToggle} className="p-1 text-ink-faint" aria-label="Toggle advice">
          <ChevronDown size={17} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
        <button onClick={onRemove} className="p-1 text-ink-faint hover:text-red-500" aria-label="Remove symptom"><X size={16} /></button>
      </div>
      {expanded && advice && (
        <div className="px-4 pb-4 space-y-2">
          <div className="bg-accent-soft rounded-2xl p-3.5 flex gap-2.5">
            <Sparkles size={16} className="text-accent-deep mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-accent-deep mb-1">What helps</p>
              <p className="text-sm text-ink-soft leading-relaxed">{advice.tip}</p>
            </div>
          </div>
          <div className="bg-amber-50 rounded-2xl p-3.5 flex gap-2.5">
            <AlertCircle size={16} className="text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-amber-700 mb-1">Call your doctor if</p>
              <p className="text-sm text-ink-soft leading-relaxed">{advice.seeDoctor}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Symptoms({ lastPeriodDate }) {
  const week = calculateWeek(lastPeriodDate)
  const storageKey = `symptoms_week_${week}`
  const [logged, setLogged] = useState(() => JSON.parse(localStorage.getItem(storageKey) || '[]'))
  const [expanded, setExpanded] = useState(null)

  function save(updated) {
    setLogged(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
  }

  function addSymptom(symptom) {
    if (logged.includes(symptom)) return
    save([...logged, symptom])
    setExpanded(symptom)
  }

  function removeSymptom(symptom) {
    save(logged.filter((s) => s !== symptom))
    if (expanded === symptom) setExpanded(null)
  }

  const available = commonSymptoms.filter((s) => !logged.includes(s))

  return (
    <Page>
      <PageHeader eyebrow={`Week ${week}`} title="How are you feeling?" subtitle="Log what's going on and get gentle, practical tips." />

      {logged.length === 0
        ? <EmptyState emoji="🌷" title="Nothing logged yet" text="Tap anything below that you're feeling this week." />
        : <div className="space-y-3">
            {logged.map((symptom) => (
              <SymptomCard
                key={symptom}
                symptom={symptom}
                expanded={expanded === symptom}
                onToggle={() => setExpanded(expanded === symptom ? null : symptom)}
                onRemove={() => removeSymptom(symptom)}
              />
            ))}
          </div>}

      {available.length > 0 && (
        <>
          <SectionLabel>Tap to log</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {available.map((s) => (
              <button key={s} onClick={() => addSymptom(s)}
                className="flex items-center gap-1.5 text-[13px] font-medium bg-white text-ink-soft ring-1 ring-line px-3.5 py-2 rounded-full shadow-soft hover:bg-accent-soft hover:text-accent-deep hover:ring-accent/30 transition">
                <Plus size={13} /> {s}
              </button>
            ))}
          </div>
        </>
      )}

      <p className="text-[11px] text-ink-faint text-center mt-8">Not medical advice. When in doubt, call your doctor or HMO nurse line.</p>
    </Page>
  )
}
