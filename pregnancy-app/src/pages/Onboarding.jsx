import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

const GENDER_OPTIONS = [
  { value: 'boy',     label: 'Boy',            emoji: '👦' },
  { value: 'girl',    label: 'Girl',           emoji: '👧' },
  { value: 'unknown', label: "Don't know yet", emoji: '🤫' },
]

const STEPS = [
  { emoji: '👋', title: "Hi there! What's your name?", hint: "We'll use it to greet you." },
  { emoji: '🗓️', title: 'When did your last period start?', hint: 'We use it to work out your week and due date. You can change it later.' },
  { emoji: '💛', title: 'Do you know if it’s a boy or a girl?', hint: 'Totally optional — surprises are lovely too.' },
]

function StepForm({ onSubmit, children }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit() }} className="space-y-4">
      {children}
      <button type="submit" className="btn-primary w-full py-3.5 flex items-center justify-center gap-2">
        Continue <ArrowRight size={18} />
      </button>
    </form>
  )
}

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [error, setError] = useState('')
  const { emoji, title, hint } = STEPS[step]

  function next(validationError) {
    if (validationError) return setError(validationError)
    setError('')
    setStep(step + 1)
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-10 max-w-sm mx-auto">
      <p className="font-display text-xl font-semibold text-accent mb-10">Pregnancy Companion<span className="text-ink">.</span></p>

      <div key={step} className="animate-fade-up">
        <div className="w-16 h-16 rounded-3xl bg-white shadow-soft ring-1 ring-line flex items-center justify-center text-3xl mb-6">{emoji}</div>
        <h1 className="font-display text-[30px] leading-tight font-semibold text-ink mb-2">{title}</h1>
        <p className="text-sm text-ink-soft mb-8">{hint}</p>

        {step === 0 && (
          <StepForm onSubmit={() => next(!name.trim() && 'Please enter your name.')}>
            <input type="text" value={name} onChange={(e) => { setName(e.target.value); setError('') }} placeholder="Your first name" autoFocus className="field text-lg" />
            {error && <p className="text-red-500 text-xs">{error}</p>}
          </StepForm>
        )}

        {step === 1 && (
          <StepForm onSubmit={() => next(!date ? 'Please pick a date.' : new Date(date) > new Date() && 'That date is in the future.')}>
            <input type="date" value={date} onChange={(e) => { setDate(e.target.value); setError('') }} className="field text-lg" />
            {error && <p className="text-red-500 text-xs">{error}</p>}
          </StepForm>
        )}

        {step === 2 && (
          <div className="space-y-3">
            {GENDER_OPTIONS.map(({ value, label, emoji: optionEmoji }) => (
              <button key={value} onClick={() => onComplete(name.trim(), date, value)}
                className="w-full card px-5 py-4 flex items-center gap-4 text-left hover:ring-accent/40 hover:shadow-lift transition">
                <span className="text-3xl">{optionEmoji}</span>
                <span className="font-semibold text-ink">{label}</span>
              </button>
            ))}
            <button onClick={() => onComplete(name.trim(), date, null)} className="w-full text-ink-faint text-sm py-3 hover:text-ink-soft">
              Skip for now
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-1.5 mt-12">
        {STEPS.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? 'w-8 bg-accent' : i < step ? 'w-3 bg-accent/50' : 'w-3 bg-line'}`} />
        ))}
      </div>
    </div>
  )
}
