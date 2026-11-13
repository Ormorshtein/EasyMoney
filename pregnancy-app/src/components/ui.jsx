// Small shared building blocks used across pages.

export function Page({ children }) {
  return <div className="relative max-w-lg mx-auto px-5 pt-8 pb-32 animate-fade-up">{children}</div>
}

export function PageHeader({ eyebrow, title, subtitle, action }) {
  return (
    <header className="flex items-end justify-between gap-4 mb-6">
      <div>
        {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
        <h1 className="font-display text-[32px] leading-[1.05] font-semibold text-ink">{title}</h1>
        {subtitle && <p className="text-sm text-ink-soft mt-2">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}

export function SectionLabel({ children, right }) {
  return (
    <div className="flex items-center justify-between mb-3 mt-7 px-1">
      <p className="eyebrow">{children}</p>
      {right}
    </div>
  )
}

export function Segmented({ options, value, onChange }) {
  return (
    <div className="flex p-1 bg-white/70 rounded-2xl ring-1 ring-line shadow-soft">
      {options.map(([id, label]) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            value === id ? 'bg-accent text-white shadow-glow' : 'text-ink-soft hover:text-ink'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export function ProgressRing({ value, size = 120, stroke = 10, track = 'rgba(255,255,255,.25)', color = '#fff', children }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.min(Math.max(value, 0), 1)
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped)}
          style={{ transition: 'stroke-dashoffset .8s cubic-bezier(.2,.7,.3,1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}

export function EmptyState({ emoji, title, text }) {
  return (
    <div className="card p-8 text-center">
      <div className="text-4xl mb-3">{emoji}</div>
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      <p className="text-sm text-ink-soft mt-1">{text}</p>
    </div>
  )
}

export function Backdrop() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute -top-32 -right-24 w-80 h-80 rounded-full bg-accent/20 blur-3xl transition-colors duration-700" />
      <div className="absolute top-1/3 -left-32 w-72 h-72 rounded-full bg-accent-pair/20 blur-3xl transition-colors duration-700" />
      <div className="absolute -bottom-24 right-0 w-72 h-72 rounded-full bg-accent-soft blur-3xl transition-colors duration-700" />
    </div>
  )
}
