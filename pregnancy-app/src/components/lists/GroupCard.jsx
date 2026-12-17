import { useState } from 'react'
import { ChevronDown, Plus } from 'lucide-react'

/**
 * A collapsible group of items: a Shilav section, or a store.
 * `icon` is an emoji (sections) or a color (stores). Rows are rendered by the parent.
 */
export default function GroupCard({ title, he, emoji, color, done, total, defaultOpen, onAdd, addPlaceholder, children }) {
  const [open, setOpen] = useState(defaultOpen)
  const complete = total > 0 && done === total

  return (
    <div className="card overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-black/5 transition-colors">
        {color ? (
          <span className="w-[34px] h-[34px] rounded-[8px] flex items-center justify-center shrink-0 text-white text-base font-semibold" style={{ backgroundColor: color }}>
            {complete ? '✓' : title.charAt(0)}
          </span>
        ) : (
          <span className={`w-[34px] h-[34px] rounded-[8px] flex items-center justify-center text-lg shrink-0 transition-colors ${complete ? 'bg-[#34c759]/15' : 'bg-cream'}`}>
            {complete ? '✅' : emoji}
          </span>
        )}
        <span className="flex-1 min-w-0">
          <span className="flex items-baseline gap-2">
            <span className="font-semibold text-ink truncate">{title}</span>
            {he && <span dir="rtl" lang="he" className="font-hebrew text-xs text-ink-faint truncate">{he}</span>}
          </span>
          <span className="flex items-center gap-2 mt-1.5">
            <span className="flex-1 h-1 rounded-full bg-line overflow-hidden">
              <span className="block h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
            </span>
            <span className="text-[11px] font-semibold text-ink-soft tabular-nums">{done}/{total}</span>
          </span>
        </span>
        <ChevronDown size={18} className={`text-ink-faint transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-black/10 divide-y divide-black/10">
          {children}
          {onAdd && <InlineAddRow onAdd={onAdd} placeholder={addPlaceholder} />}
        </div>
      )}
    </div>
  )
}

// Reminders-style "add" row: tap it, type, press return to add and keep typing; Done or an empty return closes it.
export function InlineAddRow({ onAdd, placeholder = 'Add item' }) {
  const [text, setText] = useState('')
  const [editing, setEditing] = useState(false)

  function submit() {
    const value = text.trim()
    if (!value) return setEditing(false)
    onAdd(value)
    setText('')
  }

  function close() {
    if (text.trim()) onAdd(text.trim())
    setText('')
    setEditing(false)
  }

  if (!editing) {
    return (
      <button onClick={() => setEditing(true)} className="w-full flex items-center gap-3 px-4 py-3 text-left text-accent active:bg-black/5 transition-colors">
        <span className="w-[22px] h-[22px] rounded-full bg-accent text-white flex items-center justify-center shrink-0"><Plus size={15} strokeWidth={3} /></span>
        <span className="text-sm">Add item</span>
      </button>
    )
  }

  return (
    <div className="flex items-center gap-3 px-4 py-2">
      <span className="w-[22px] h-[22px] rounded-full ring-[1.5px] ring-inset ring-[#c7c7cc] shrink-0" />
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') submit()
          if (e.key === 'Escape') { setText(''); setEditing(false) }
        }}
        placeholder={placeholder}
        enterKeyHint="done"
        autoFocus
        className="flex-1 min-w-0 bg-transparent text-base text-ink placeholder:text-ink-faint focus:outline-none py-1"
      />
      <button onClick={close} className="text-sm font-semibold text-accent px-1 active:opacity-50">Done</button>
    </div>
  )
}
