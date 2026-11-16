import { useState } from 'react'
import { AlertTriangle, Loader2, PhoneCall, Sparkles, X } from 'lucide-react'
import { requestSymptomName } from '../../utils/customSymptoms'

const MAX_CHARS = 400

const URGENCY = {
  emergency: {
    box: 'bg-red-50 ring-1 ring-red-200 text-red-800',
    icon: PhoneCall,
    text: 'This could need care now. Call your doctor or go to the delivery ward — in an emergency call MDA on 101.',
  },
  call_doctor: {
    box: 'bg-amber-50 ring-1 ring-amber-200 text-amber-800',
    icon: AlertTriangle,
    text: 'Worth checking with your doctor or HMO nurse line today.',
  },
}

function UrgencyBanner({ urgency }) {
  const level = URGENCY[urgency]
  if (!level) return null
  const Icon = level.icon
  return (
    <div className={`rounded-2xl p-3 flex gap-2.5 text-[13px] font-medium leading-relaxed ${level.box}`}>
      <Icon size={16} className="mt-0.5 shrink-0" /> {level.text}
    </div>
  )
}

function Suggestion({ result, description, onLog, onCancel }) {
  const [name, setName] = useState(result.name)
  return (
    <div className="rounded-2xl bg-accent-soft/60 p-3.5 space-y-3 animate-fade-up">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wide text-accent-deep flex items-center gap-1.5">
          <Sparkles size={13} /> {result.is_existing ? 'Matches a symptom you logged before' : 'Suggested name'}
        </p>
        <button onClick={onCancel} className="p-1 -m-1 text-ink-faint" aria-label="Discard"><X size={16} /></button>
      </div>
      <input value={name} onChange={(e) => setName(e.target.value)} className="field py-2.5 text-base font-semibold bg-white" aria-label="Symptom name" />
      {result.explanation && <p className="text-[13px] text-ink-soft leading-relaxed">{result.explanation}</p>}
      <UrgencyBanner urgency={result.urgency} />
      <button
        onClick={() => onLog(name.trim() || result.name, description, result)}
        className="btn-primary w-full py-3 text-sm"
      >
        Log “{name.trim() || result.name}”
      </button>
    </div>
  )
}

export default function DescribeSymptom({ week, knownNames, onLog }) {
  const [description, setDescription] = useState('')
  const [state, setState] = useState({ status: 'idle' })

  async function submit(e) {
    e.preventDefault()
    const text = description.trim()
    if (!text) return
    setState({ status: 'loading' })
    try {
      const result = await requestSymptomName({ description: text, week, knownNames })
      if (result.status === 'not_a_symptom') {
        setState({ status: 'error', message: "That doesn't sound like a symptom — try describing what you feel and where." })
        return
      }
      setState({ status: 'ready', result })
    } catch (error) {
      setState({ status: 'error', message: error.message })
    }
  }

  function log(name, text, result) {
    onLog(name, text, result)
    setDescription('')
    setState({ status: 'idle' })
  }

  return (
    <div className="space-y-3">
      <form onSubmit={submit} className="space-y-2">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value.slice(0, MAX_CHARS))}
          placeholder="Describe it in your own words, e.g. “sharp pain on the right side of my tummy”"
          rows={3}
          className="field text-base resize-none"
        />
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={!description.trim() || state.status === 'loading'}
            className="btn-primary px-4 py-2.5 text-sm flex items-center gap-1.5 disabled:opacity-50"
          >
            {state.status === 'loading' ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
            {state.status === 'loading' ? 'Naming…' : 'Name it'}
          </button>
          {state.status === 'error' && description.trim() && (
            <button type="button" onClick={() => log(description.trim(), description.trim(), null)} className="text-xs font-semibold text-ink-soft underline">
              Log my words as they are
            </button>
          )}
        </div>
      </form>

      {state.status === 'error' && <p className="text-xs text-red-600">{state.message}</p>}
      {state.status === 'ready' && (
        <Suggestion key={state.result.name} result={state.result} description={description.trim()} onLog={log} onCancel={() => setState({ status: 'idle' })} />
      )}
      <p className="text-[11px] text-ink-faint">Your description is sent to an AI assistant (Anthropic) only to suggest a name. It doesn't diagnose.</p>
    </div>
  )
}
