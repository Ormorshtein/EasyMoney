import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { calculateWeek } from '../utils/pregnancy'
import { useSymptomLog } from '../utils/symptomLog'
import { getCustomSymptoms, saveCustomSymptom } from '../utils/customSymptoms'
import { commonSymptoms } from '../data/symptoms'
import { EmptyState, Page, PageHeader, SectionLabel } from '../components/ui'
import LogPanel from '../components/symptoms/LogPanel'
import { FilterBar, SymptomSummary, Timeline } from '../components/symptoms/History'

const TOAST_MS = 4000

function UndoToast({ toast, onUndo }) {
  if (!toast) return null
  return createPortal(
    <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+64px)] inset-x-0 z-40 flex justify-center px-5 pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-4 bg-ink text-white text-sm rounded-2xl pl-4 pr-2 py-2 shadow-lift animate-fade-up">
        <span>Logged <b>{toast.symptom}</b> · {new Date(toast.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
        <button onClick={onUndo} className="font-semibold text-accent-soft px-3 py-1.5 rounded-xl hover:bg-white/10">Undo</button>
      </div>
    </div>,
    document.body,
  )
}

export default function Symptoms({ lastPeriodDate }) {
  const week = calculateWeek(lastPeriodDate)
  const { entries, add, remove } = useSymptomLog(lastPeriodDate)
  const [filter, setFilter] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), TOAST_MS)
    return () => clearTimeout(timer)
  }, [toast])

  const symptomNames = [...new Set([...Object.keys(getCustomSymptoms()), ...entries.map((e) => e.symptom), ...commonSymptoms])]

  function logSymptom(symptom, date, note, aiResult) {
    if (aiResult) {
      saveCustomSymptom(symptom, { explanation: aiResult.explanation, tip: aiResult.tip, seeDoctor: aiResult.see_doctor_if, urgency: aiResult.urgency })
    }
    setToast(add(symptom, date, note))
  }

  const visible = filter ? entries.filter((entry) => entry.symptom === filter) : entries
  const activeFilter = visible.length > 0 ? filter : null

  function selectSymptom(symptom) {
    setFilter(symptom)
    window.scrollTo({ top: document.getElementById('history')?.offsetTop - 16, behavior: 'smooth' })
  }

  return (
    <Page>
      <PageHeader eyebrow={`Week ${week}`} title="How are you feeling?" subtitle="Log what you feel, when you feel it — and spot patterns over time." />

      <LogPanel week={week} symptomNames={symptomNames} onLog={logSymptom} />

      <div id="history">
        <SectionLabel>History</SectionLabel>
      </div>

      {entries.length === 0 ? (
        <EmptyState emoji="🌷" title="Nothing logged yet" text="Describe what you feel or tap a symptom above — it's saved with the date and time." />
      ) : (
        <div className="space-y-4">
          <FilterBar entries={entries} selected={activeFilter} onSelect={setFilter} />
          {activeFilter && <SymptomSummary symptom={activeFilter} entries={visible} onClear={() => setFilter(null)} />}
          <Timeline entries={activeFilter ? visible : entries} lastPeriodDate={lastPeriodDate} onSelect={selectSymptom} onRemove={remove} />
        </div>
      )}

      <p className="text-[11px] text-ink-faint text-center mt-8">Not medical advice. When in doubt, call your doctor or HMO nurse line.</p>

      <UndoToast toast={toast} onUndo={() => { remove(toast.id); setToast(null) }} />
    </Page>
  )
}
