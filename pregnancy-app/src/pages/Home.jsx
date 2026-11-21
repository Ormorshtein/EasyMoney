import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarHeart, HeartPulse, ShoppingBag, Palette, ChevronLeft, ChevronRight, Stethoscope, Pencil } from 'lucide-react'
import { calculateWeek, calculateDueDate, daysIntoWeek, daysUntilDue, pregnancyProgress, testStatus, trimester } from '../utils/pregnancy'
import { getWeekFact } from '../data/weekFacts'
import { medicalTests } from '../data/medicalTests'
import { useTheme } from '../context/ThemeContext'
import { ListRow, Page, PageHeader, ProgressRing, SectionLabel } from '../components/ui'
import LastPeriodForm from '../components/LastPeriodForm'

const GENDER_OPTIONS = [
  { value: 'boy',     label: 'Boy',            emoji: '👦' },
  { value: 'girl',    label: 'Girl',           emoji: '👧' },
  { value: 'unknown', label: "Don't know yet", emoji: '🤫' },
]

const QUICK_LINKS = [
  { label: 'Checkups',   hint: 'Tests, scans & appointments', icon: CalendarHeart, path: '/calendar', tile: 'bg-[#007aff]' },
  { label: 'Feelings',   hint: 'Log & review symptoms',       icon: HeartPulse,    path: '/symptoms', tile: 'bg-[#ff2d55]' },
  { label: 'Birth list', hint: 'Shilav checklist',            icon: ShoppingBag,   path: '/shopping', tile: 'bg-[#ff9500]' },
]

const TRIMESTER_ENDS = [13, 27, 40]

function SummaryCard({ lastPeriodDate, week, onEdit }) {
  const days = daysIntoWeek(lastPeriodDate)
  return (
    <div className="card p-4">
      <div className="flex items-center gap-4">
        <ProgressRing value={pregnancyProgress(lastPeriodDate)} size={112} stroke={12}>
          <span className="font-rounded text-[40px] font-bold leading-none text-ink">{week}</span>
          <span className="text-[11px] font-semibold text-ink-faint mt-0.5">WEEKS</span>
        </ProgressRing>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-accent">{trimester(week)}</p>
          <p className="text-lg font-semibold text-ink leading-tight mt-0.5">{week} weeks, {days} day{days === 1 ? '' : 's'}</p>
          <p className="text-sm text-ink-soft mt-2"><span className="font-rounded font-bold text-ink">{daysUntilDue(lastPeriodDate)}</span> days to go</p>
          <p className="text-xs text-ink-faint">Due {calculateDueDate(lastPeriodDate)}</p>
          <button onClick={onEdit} className="mt-1.5 flex items-center gap-1 text-[13px] text-accent active:opacity-50">
            <Pencil size={12} /> Edit dates
          </button>
        </div>
      </div>

      <div className="mt-4 flex gap-1">
        {TRIMESTER_ENDS.map((end, i) => {
          const start = i === 0 ? 0 : TRIMESTER_ENDS[i - 1]
          const fill = Math.min(Math.max((week - start) / (end - start), 0), 1)
          return (
            <div key={end} className="flex-1">
              <div className="h-1.5 rounded-full bg-accent-soft overflow-hidden">
                <div className="h-full bg-accent rounded-full transition-all duration-700" style={{ width: `${fill * 100}%` }} />
              </div>
              <p className="text-[11px] text-ink-faint mt-1">Trimester {i + 1}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function BabyCard({ currentWeek }) {
  const [week, setWeek] = useState(currentWeek)
  const { size, emoji, fact } = getWeekFact(week)
  const shift = (delta) => setWeek((w) => Math.min(Math.max(w + delta, 4), 42))

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[13px] font-semibold text-ink-faint">{week === currentWeek ? 'Baby this week' : `Baby at week ${week}`}</p>
        <div className="flex items-center bg-fill rounded-[9px]">
          <button onClick={() => shift(-1)} className="px-2.5 py-1 text-accent active:opacity-50" aria-label="Previous week"><ChevronLeft size={18} /></button>
          <button onClick={() => setWeek(currentWeek)} className="text-[13px] font-semibold text-ink min-w-[40px]">W{week}</button>
          <button onClick={() => shift(1)} className="px-2.5 py-1 text-accent active:opacity-50" aria-label="Next week"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="flex gap-4 items-center">
        <div className="shrink-0 w-20 h-20 rounded-full bg-cream flex items-center justify-center">
          <span key={week} className="text-[46px] animate-fade-up">{emoji}</span>
        </div>
        <div>
          <p className="text-xs text-ink-faint">About the size of a</p>
          <p className="text-xl font-bold text-ink leading-tight mb-1">{size}</p>
          <p className="text-sm text-ink-soft">{fact}</p>
        </div>
      </div>
    </div>
  )
}

function NextCheckup({ week, onOpen }) {
  const next = medicalTests.find((t) => testStatus(t, week) !== 'done')
  if (!next) return null
  const bookNow = testStatus(next, week) === 'book-now'
  const weeksAway = Math.max(next.week - week, 0)
  return (
    <div className="card overflow-hidden">
      <ListRow
        icon={Stethoscope}
        tile="bg-[#34c759]"
        title={next.name}
        subtitle={`Next checkup · week ${next.week} · ${weeksAway === 0 ? 'this week' : `in ${weeksAway} week${weeksAway > 1 ? 's' : ''}`}`}
        accessory={bookNow && <span className="chip bg-[#ff9500]/15 text-[#c86e00] shrink-0">Book now</span>}
        onClick={onOpen}
        last
      />
    </div>
  )
}

function Popover({ title, children }) {
  return (
    <div className="card p-4 mb-3 animate-fade-up">
      <p className="text-[13px] font-semibold text-ink-faint mb-3">{title}</p>
      {children}
    </div>
  )
}

const roundButton = 'w-9 h-9 rounded-full bg-white flex items-center justify-center active:opacity-60 transition-opacity'

export default function Home({ lastPeriodDate, gender, name, onGenderChange, onLastPeriodChange }) {
  const navigate = useNavigate()
  const { themeId, applyTheme, themes } = useTheme()
  const [open, setOpen] = useState(null)
  const week = calculateWeek(lastPeriodDate)
  const currentGender = GENDER_OPTIONS.find((g) => g.value === gender)
  const toggle = (panel) => setOpen(open === panel ? null : panel)
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <Page>
      <PageHeader
        eyebrow={today}
        title={name ? `Hi, ${name}` : 'Today'}
        action={
          <div className="flex gap-2">
            <button onClick={() => toggle('palette')} className={roundButton} aria-label="Change color"><Palette size={18} className="text-accent" /></button>
            <button onClick={() => toggle('gender')} className={`${roundButton} text-lg`} aria-label="Baby's sex">{currentGender ? currentGender.emoji : '❓'}</button>
          </div>
        }
      />

      {open === 'palette' && (
        <Popover title="App color">
          <div className="grid grid-cols-4 gap-3">
            {themes.map((t) => (
              <button key={t.id} onClick={() => { applyTheme(t.id); setOpen(null) }} className="flex flex-col items-center gap-1.5">
                <span
                  className={`w-10 h-10 rounded-full transition-transform active:scale-95 ${themeId === t.id ? 'ring-[3px] ring-offset-2 ring-black/20' : ''}`}
                  style={{ backgroundColor: t.swatch }}
                />
                <span className="text-[11px] text-ink-soft">{t.name}</span>
              </button>
            ))}
          </div>
        </Popover>
      )}

      {open === 'gender' && (
        <Popover title="It's a…">
          <div className="grid grid-cols-3 gap-2">
            {GENDER_OPTIONS.map(({ value, label, emoji }) => (
              <button
                key={value}
                onClick={() => { onGenderChange(value); setOpen(null) }}
                className={`flex flex-col items-center gap-1 py-3 rounded-2xl transition ${gender === value ? 'bg-accent-soft text-accent-deep' : 'bg-cream text-ink-soft'}`}
              >
                <span className="text-2xl">{emoji}</span>
                <span className="text-[12px] font-semibold">{label}</span>
              </button>
            ))}
          </div>
        </Popover>
      )}

      {open === 'dates' && (
        <Popover title="First day of your last period">
          <LastPeriodForm
            initialDate={lastPeriodDate}
            submitLabel="Save"
            onSubmit={(date) => { onLastPeriodChange(date); setOpen(null) }}
            onCancel={() => setOpen(null)}
          />
        </Popover>
      )}

      <div className="space-y-3">
        <SummaryCard lastPeriodDate={lastPeriodDate} week={week} onEdit={() => toggle('dates')} />
        <BabyCard key={week} currentWeek={week} />
        <NextCheckup week={week} onOpen={() => navigate('/calendar')} />
      </div>

      <SectionLabel>Jump to</SectionLabel>
      <div className="card overflow-hidden">
        {QUICK_LINKS.map(({ label, hint, icon, path, tile }, i) => (
          <ListRow key={path} icon={icon} tile={tile} title={label} subtitle={hint} onClick={() => navigate(path)} last={i === QUICK_LINKS.length - 1} />
        ))}
      </div>
    </Page>
  )
}
