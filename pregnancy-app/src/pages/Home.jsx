import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarHeart, HeartPulse, FolderHeart, ShoppingBag, Palette, ChevronLeft, ChevronRight, ArrowUpRight, Stethoscope } from 'lucide-react'
import { calculateWeek, calculateDueDate, daysUntilDue, pregnancyProgress, testStatus, trimester } from '../utils/pregnancy'
import { getWeekFact } from '../data/weekFacts'
import { medicalTests } from '../data/medicalTests'
import { useTheme } from '../context/ThemeContext'
import { Page, ProgressRing, SectionLabel } from '../components/ui'

const GENDER_OPTIONS = [
  { value: 'boy',     label: 'Boy',            emoji: '👦' },
  { value: 'girl',    label: 'Girl',           emoji: '👧' },
  { value: 'unknown', label: "Don't know yet", emoji: '🤫' },
]

const QUICK_LINKS = [
  { label: 'Checkups',  hint: 'Tests & scans',    icon: CalendarHeart, path: '/calendar',  tint: 'bg-sky-100 text-sky-600' },
  { label: 'Feelings',  hint: 'Log symptoms',     icon: HeartPulse,    path: '/symptoms',  tint: 'bg-violet-100 text-violet-600' },
  { label: 'Vault',     hint: 'Medical files',    icon: FolderHeart,   path: '/documents', tint: 'bg-emerald-100 text-emerald-600' },
  { label: 'Birth list', hint: 'Shilav checklist', icon: ShoppingBag,  path: '/shopping',  tint: 'bg-amber-100 text-amber-600' },
]

const TRIMESTER_ENDS = [13, 27, 40]

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function HeroCard({ lastPeriodDate, week }) {
  const daysLeft = daysUntilDue(lastPeriodDate)
  return (
    <div className="relative overflow-hidden rounded-[32px] p-6 text-white shadow-glow bg-gradient-to-br from-accent via-accent to-accent-pair transition-colors duration-500">
      <div aria-hidden className="absolute -top-16 -right-10 w-52 h-52 rounded-full bg-white/15" />
      <div aria-hidden className="absolute -bottom-20 -left-12 w-48 h-48 rounded-full bg-white/10" />

      <div className="relative flex items-center gap-5">
        <ProgressRing value={pregnancyProgress(lastPeriodDate)} size={128} stroke={9}>
          <span className="font-display text-5xl font-semibold leading-none">{week}</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-white/80 mt-1">weeks</span>
        </ProgressRing>
        <div className="min-w-0">
          <span className="chip bg-white/20 text-white backdrop-blur">{trimester(week)}</span>
          <p className="font-display text-3xl font-semibold mt-3 leading-none">{daysLeft}</p>
          <p className="text-sm text-white/85">days to go</p>
          <p className="text-xs text-white/70 mt-3">Due {calculateDueDate(lastPeriodDate)}</p>
        </div>
      </div>

      <div className="relative mt-6 flex gap-1.5">
        {TRIMESTER_ENDS.map((end, i) => {
          const start = i === 0 ? 0 : TRIMESTER_ENDS[i - 1]
          const fill = Math.min(Math.max((week - start) / (end - start), 0), 1)
          return (
            <div key={end} className="flex-1">
              <div className="h-1.5 rounded-full bg-white/25 overflow-hidden">
                <div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${fill * 100}%` }} />
              </div>
              <p className="text-[10px] font-semibold text-white/75 mt-1.5">T{i + 1}</p>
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
  const shift = (delta) => setWeek((w) => Math.min(Math.max(w + delta, 4), 40))

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="eyebrow">Baby {week === currentWeek ? 'this week' : `at week ${week}`}</p>
        <div className="flex items-center gap-1">
          <button onClick={() => shift(-1)} className="p-1.5 rounded-full hover:bg-accent-soft text-ink-soft" aria-label="Previous week"><ChevronLeft size={16} /></button>
          <button onClick={() => setWeek(currentWeek)} className="text-[11px] font-bold text-accent px-1">W{week}</button>
          <button onClick={() => shift(1)} className="p-1.5 rounded-full hover:bg-accent-soft text-ink-soft" aria-label="Next week"><ChevronRight size={16} /></button>
        </div>
      </div>
      <div className="flex gap-5 items-center">
        <div className="relative shrink-0 w-24 h-24 rounded-full bg-accent-soft flex items-center justify-center">
          <div aria-hidden className="absolute inset-2 rounded-full bg-white/70" />
          <span key={week} className="relative text-[52px] animate-float">{emoji}</span>
        </div>
        <div>
          <p className="text-sm text-ink-soft">About the size of a</p>
          <p className="font-display text-2xl font-semibold text-ink leading-tight mb-1.5">{size}</p>
          <p className="text-[13px] text-ink-soft leading-relaxed">{fact}</p>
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
    <button onClick={onOpen} className="card w-full p-4 flex items-center gap-4 text-left hover:shadow-lift transition-shadow">
      <div className="w-12 h-12 rounded-2xl bg-accent-soft text-accent-deep flex items-center justify-center shrink-0">
        <Stethoscope size={22} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="eyebrow mb-0.5">Next checkup</p>
        <p className="font-semibold text-ink text-sm truncate">{next.name}</p>
        <p className="text-xs text-ink-soft mt-0.5">
          Week {next.week} · {weeksAway === 0 ? 'this week' : `in ${weeksAway} week${weeksAway > 1 ? 's' : ''}`}
        </p>
      </div>
      {bookNow
        ? <span className="chip bg-amber-100 text-amber-700 shrink-0">Book now</span>
        : <ArrowUpRight size={18} className="text-ink-faint shrink-0" />}
    </button>
  )
}

function Popover({ title, children }) {
  return (
    <div className="card p-4 mb-4 animate-fade-up">
      <p className="eyebrow mb-3">{title}</p>
      {children}
    </div>
  )
}

export default function Home({ lastPeriodDate, gender, name, onGenderChange }) {
  const navigate = useNavigate()
  const { themeId, applyTheme, themes } = useTheme()
  const [open, setOpen] = useState(null)
  const week = calculateWeek(lastPeriodDate)
  const currentGender = GENDER_OPTIONS.find((g) => g.value === gender)
  const toggle = (panel) => setOpen(open === panel ? null : panel)
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <Page>
      <header className="flex justify-between items-start mb-6">
        <div>
          <p className="eyebrow mb-1.5">{today}</p>
          <h1 className="font-display text-[32px] leading-[1.05] font-semibold">
            {greeting()},<br /><span className="text-accent">{name || 'mama'}</span>
          </h1>
        </div>
        <div className="flex gap-2 pt-1">
          <button onClick={() => toggle('palette')} className="w-11 h-11 rounded-2xl bg-white shadow-soft ring-1 ring-line flex items-center justify-center hover:shadow-lift transition" aria-label="Change color">
            <Palette size={19} className="text-accent" />
          </button>
          <button onClick={() => toggle('gender')} className="w-11 h-11 rounded-2xl bg-white shadow-soft ring-1 ring-line flex items-center justify-center text-xl hover:shadow-lift transition" aria-label="Baby's sex">
            {currentGender ? currentGender.emoji : '❓'}
          </button>
        </div>
      </header>

      {open === 'palette' && (
        <Popover title="Pick your color">
          <div className="grid grid-cols-4 gap-3">
            {themes.map((t) => (
              <button key={t.id} onClick={() => { applyTheme(t.id); setOpen(null) }} className="flex flex-col items-center gap-1.5">
                <span
                  className={`w-10 h-10 rounded-full transition-transform hover:scale-110 ${themeId === t.id ? 'ring-[3px] ring-offset-2 ring-ink/20 scale-110' : ''}`}
                  style={{ backgroundColor: t.swatch }}
                />
                <span className="text-[10px] font-semibold text-ink-soft">{t.name}</span>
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
                className={`flex flex-col items-center gap-1 py-3 rounded-2xl transition ${gender === value ? 'bg-accent-soft text-accent-deep ring-1 ring-accent/30' : 'bg-cream hover:bg-accent-soft/60 text-ink-soft'}`}
              >
                <span className="text-2xl">{emoji}</span>
                <span className="text-[11px] font-semibold">{label}</span>
              </button>
            ))}
          </div>
        </Popover>
      )}

      <HeroCard lastPeriodDate={lastPeriodDate} week={week} />

      <div className="mt-4 space-y-4">
        <BabyCard currentWeek={week} />
        <NextCheckup week={week} onOpen={() => navigate('/calendar')} />
      </div>

      <SectionLabel>Jump to</SectionLabel>
      <div className="grid grid-cols-2 gap-3">
        {QUICK_LINKS.map(({ label, hint, icon: Icon, path, tint }) => (
          <button key={path} onClick={() => navigate(path)} className="card p-4 flex flex-col gap-3 text-left hover:shadow-lift hover:-translate-y-0.5 transition">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${tint}`}><Icon size={19} /></div>
            <div>
              <p className="font-semibold text-sm text-ink">{label}</p>
              <p className="text-xs text-ink-faint">{hint}</p>
            </div>
          </button>
        ))}
      </div>
    </Page>
  )
}
