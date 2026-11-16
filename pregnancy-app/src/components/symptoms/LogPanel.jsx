import { useState } from 'react'
import { Clock, Plus } from 'lucide-react'
import DescribeSymptom from './DescribeSymptom'

const pad = (n) => String(n).padStart(2, '0')
const toInputValue = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

export default function LogPanel({ week, symptomNames, onLog }) {
  const [customTime, setCustomTime] = useState(false)
  const [when, setWhen] = useState(() => toInputValue(new Date()))

  const loggedAt = () => (customTime && when ? new Date(when) : new Date())

  function log(symptom, note, aiResult) {
    onLog(symptom, loggedAt(), note, aiResult)
  }

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="eyebrow">Log a symptom</p>
        <button
          onClick={() => { setCustomTime(!customTime); setWhen(toInputValue(new Date())) }}
          className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full transition ${customTime ? 'bg-ink text-white' : 'bg-cream text-ink-soft'}`}
        >
          <Clock size={12} /> {customTime ? 'Custom time' : 'Now'}
        </button>
      </div>

      {customTime && (
        <input
          type="datetime-local"
          value={when}
          max={toInputValue(new Date())}
          onChange={(e) => setWhen(e.target.value)}
          className="field py-2 text-base mb-3"
        />
      )}

      <DescribeSymptom week={week} knownNames={symptomNames} onLog={log} />

      <p className="eyebrow mt-5 mb-3">Or tap one</p>
      <div className="flex flex-wrap gap-2">
        {symptomNames.map((symptom) => (
          <button
            key={symptom}
            onClick={() => log(symptom)}
            className="flex items-center gap-1.5 text-[13px] font-medium bg-cream text-ink-soft px-3.5 py-2 rounded-full hover:bg-accent-soft hover:text-accent-deep active:scale-95 transition"
          >
            <Plus size={13} /> {symptom}
          </button>
        ))}
      </div>
    </div>
  )
}
