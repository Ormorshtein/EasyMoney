import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronRight } from 'lucide-react'

// Shared building blocks styled after iOS (Human Interface Guidelines).

export function Page({ children }) {
  return (
    <div className="relative max-w-lg mx-auto px-4 pt-[calc(env(safe-area-inset-top)+12px)] pb-[calc(env(safe-area-inset-bottom)+100px)] animate-fade-up">
      {children}
    </div>
  )
}

// Large title that collapses into a compact, translucent navigation bar once it scrolls away.
// The bar is portalled to <body> so no animated/transformed ancestor can pin it to the page.
export function PageHeader({ eyebrow, title, subtitle, action }) {
  const titleRef = useRef(null)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting), { rootMargin: '-44px 0px 0px 0px' })
    observer.observe(titleRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {createPortal(<div
        aria-hidden={!compact}
        className={`fixed top-0 inset-x-0 z-30 pt-[env(safe-area-inset-top)] bg-[#f9f9f9]/80 backdrop-blur-xl backdrop-saturate-150 border-b border-black/10 transition-opacity duration-200 ${compact ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <p className="h-11 flex items-center justify-center text-[17px] font-semibold truncate px-16">{title}</p>
      </div>, document.body)}

      <header className="mb-5 px-1">
        <div className="flex items-start justify-between gap-3 min-h-[28px]">
          {eyebrow ? <p className="text-xs font-semibold uppercase text-ink-faint pt-1.5">{eyebrow}</p> : <span />}
          {action}
        </div>
        <h1 ref={titleRef} className="font-display text-3xl font-bold tracking-tight text-ink">{title}</h1>
        {subtitle && <p className="text-sm text-ink-soft mt-1">{subtitle}</p>}
      </header>
    </>
  )
}

export function SectionLabel({ children, right }) {
  return (
    <div className="flex items-end justify-between px-4 mt-7 mb-1.5">
      <p className="eyebrow">{children}</p>
      {right}
    </div>
  )
}

// iOS segmented control.
export function Segmented({ options, value, onChange }) {
  return (
    <div className="flex p-0.5 bg-fill rounded-[9px]">
      {options.map(([id, label]) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex-1 py-1.5 rounded-[7px] text-[13px] font-semibold transition-all ${
            value === id ? 'bg-white text-ink shadow-thumb' : 'text-ink'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

// iOS switch.
export function Switch({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-[51px] h-[31px] rounded-full transition-colors duration-200 shrink-0 ${checked ? 'bg-accent' : 'bg-[#e9e9eb]'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-[27px] h-[27px] rounded-full bg-white shadow-thumb transition-transform duration-200 ${checked ? 'translate-x-5' : ''}`} />
    </button>
  )
}

// Settings-style list row: white glyph on a colored rounded square, title/subtitle, chevron.
// The separator is inset to start after the icon, as on iOS; the last row in a group has none.
export function ListRow({ icon: Icon, tile, title, subtitle, accessory, onClick, last = false }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 pl-4 text-left active:bg-black/5 transition-colors">
      <span className={`w-[30px] h-[30px] rounded-[7px] flex items-center justify-center text-white shrink-0 ${tile}`}><Icon size={18} /></span>
      <span className={`flex-1 min-w-0 flex items-center gap-2 py-2.5 pr-3 ${last ? '' : 'border-b border-black/10'}`}>
        <span className="flex-1 min-w-0">
          <span className="block text-base text-ink truncate">{title}</span>
          {subtitle && <span className="block text-xs text-ink-faint truncate">{subtitle}</span>}
        </span>
        {accessory}
        <ChevronRight size={18} className="text-[#c4c4c7] shrink-0" />
      </span>
    </button>
  )
}

export function ProgressRing({ value, size = 120, stroke = 10, track = 'rgb(var(--accent-soft))', color = 'rgb(var(--accent))', children }) {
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
    <div className="card px-6 py-8 text-center">
      <div className="text-4xl mb-2">{emoji}</div>
      <p className="text-base font-semibold text-ink">{title}</p>
      <p className="text-sm text-ink-soft mt-1">{text}</p>
    </div>
  )
}

// iOS-style bottom sheet. `onDone` adds a Cancel/Done pair (Cancel = onClose); without it, Done just closes.
export function Sheet({ title, onClose, onDone, doneLabel = 'Done', children }) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/30 animate-fade-in" onClick={onClose} />
      <div className="relative w-full max-w-lg max-h-[88vh] overflow-y-auto overscroll-contain bg-cream rounded-t-[14px] animate-sheet-up pb-[calc(env(safe-area-inset-bottom)+20px)]">
        <div className="sticky top-0 z-10 grid grid-cols-[1fr_auto_1fr] items-center h-12 px-4 bg-cream/90 backdrop-blur-xl border-b border-black/10">
          <span>{onDone && <button onClick={onClose} className="text-base text-accent active:opacity-50">Cancel</button>}</span>
          <p className="text-base font-semibold text-ink truncate">{title}</p>
          <span className="text-right">
            <button onClick={onDone ?? onClose} className="text-base font-semibold text-accent active:opacity-50">{doneLabel}</button>
          </span>
        </div>
        <div className="px-4 pt-4">{children}</div>
      </div>
    </div>,
    document.body,
  )
}

export function StoreDot({ color, size = 10 }) {
  return <span className="inline-block rounded-full shrink-0" style={{ width: size, height: size, backgroundColor: color }} />
}
