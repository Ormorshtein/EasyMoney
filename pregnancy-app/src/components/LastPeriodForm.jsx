import { useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { lastPeriodBounds, validateLastPeriodDate } from '../utils/lastPeriodDate'

// Date field for the first day of the last period, with validation, a live preview
// of the week and due date, and a confirmation step for unusual-but-possible dates.
export default function LastPeriodForm({ initialDate = '', submitLabel, onSubmit, onCancel }) {
  const [date, setDate] = useState(initialDate)
  const [touched, setTouched] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const { min, max } = lastPeriodBounds()
  const result = validateLastPeriodDate(date)
  const showError = touched && result.error

  function submit(e) {
    e.preventDefault()
    setTouched(true)
    if (result.error) return
    if (result.warning && !confirming) {
      setConfirming(true)
      return
    }
    onSubmit(date)
  }

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <input
        type="date"
        value={date}
        min={min}
        max={max}
        onChange={(e) => { setDate(e.target.value); setTouched(true); setConfirming(false) }}
        className={`field text-lg ${showError ? 'ring-2 ring-[#ff3b30]/60' : ''}`}
        aria-invalid={Boolean(showError)}
      />

      {showError && <p className="text-[13px] text-[#d70015] px-1">{result.error}</p>}
      {!result.error && result.summary && <p className="text-[13px] text-ink-soft px-1">{result.summary}</p>}
      {confirming && result.warning && (
        <div className="rounded-2xl bg-[#ff9500]/10 p-3 flex gap-2.5 text-[13px] text-[#8a4b00]">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" /> {result.warning}
        </div>
      )}

      <div className="flex gap-2 pt-1">
        {onCancel && (
          <button type="button" onClick={onCancel} className="flex-1 py-3 rounded-2xl bg-fill text-ink font-semibold active:opacity-60">Cancel</button>
        )}
        <button type="submit" className="btn-primary flex-1 py-3">
          {confirming ? "Yes, that's right" : submitLabel}
        </button>
      </div>
    </form>
  )
}
