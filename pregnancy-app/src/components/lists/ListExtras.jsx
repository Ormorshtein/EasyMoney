import { useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown } from 'lucide-react'
import { ProgressRing, StoreDot } from '../ui'

export function SummaryCard({ done, total, essentialsOnly }) {
  const left = total - done
  return (
    <div className="card p-5 flex items-center gap-5">
      <ProgressRing value={total ? done / total : 0} size={84} stroke={8}>
        <span className="font-display text-xl font-semibold text-ink">{total ? Math.round((done / total) * 100) : 0}%</span>
      </ProgressRing>
      <div>
        <p className="font-display text-xl font-semibold text-ink leading-tight">
          {left === 0 ? 'All set! 🎉' : `${left} thing${left > 1 ? 's' : ''} to go`}
        </p>
        <p className="text-sm text-ink-soft mt-1">{done} of {total} {essentialsOnly ? 'essentials' : 'items'} checked off</p>
      </div>
    </div>
  )
}

// Horizontal chips to focus the store view on one store; each shows how many items are still to buy there.
export function StoreChips({ stores, leftByStore, value, onChange }) {
  const chip = (active) => `shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold transition-colors ${
    active ? 'bg-ink text-white' : 'bg-white text-ink'
  }`
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
      <button onClick={() => onChange('all')} className={chip(value === 'all')}>All stores</button>
      {stores.map((store) => (
        <button key={store.id} onClick={() => onChange(store.id)} className={chip(value === store.id)}>
          <StoreDot color={store.color} size={8} /> {store.name}
          <span className={value === store.id ? 'text-white/70' : 'text-ink-faint'}>{leftByStore[store.id] ?? 0}</span>
        </button>
      ))}
    </div>
  )
}

// Bar above the tab bar while selecting several items. Portalled so the page's animation can't pin it.
export function SelectBar({ count, onStore, onSection }) {
  const action = 'px-3 py-1.5 rounded-full bg-accent text-white text-[13px] font-semibold disabled:opacity-30 active:opacity-60'
  return createPortal(
    <div className="fixed inset-x-0 z-40 bottom-[calc(env(safe-area-inset-bottom)+56px)] px-4 animate-fade-up">
      <div className="max-w-lg mx-auto flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white shadow-lift ring-1 ring-black/5">
        <span className="flex-1 text-sm text-ink-soft">{count ? `${count} selected` : 'Tap items to select'}</span>
        <button onClick={onStore} disabled={!count} className={action}>Set store</button>
        <button onClick={onSection} disabled={!count} className={action}>Move</button>
      </div>
    </div>,
    document.body,
  )
}

export function HiddenItems({ items, onRestore }) {
  const [open, setOpen] = useState(false)
  if (!items.length) return null
  return (
    <div className="card overflow-hidden mt-3">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 py-3 text-left active:bg-black/5">
        <span className="text-sm text-ink-soft">Hidden items ({items.length})</span>
        <ChevronDown size={18} className={`text-ink-faint transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-black/10 divide-y divide-black/10">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 px-4 py-2.5">
              <span className="flex-1 min-w-0 text-sm text-ink-faint truncate">{item.en}</span>
              <button onClick={() => onRestore(item.id)} className="text-sm font-semibold text-accent active:opacity-50">Show</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
