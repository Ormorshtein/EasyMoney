import { useState } from 'react'
import { Check, ChevronDown, Plus, Trash2, X } from 'lucide-react'

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => readJson(key, fallback))
  const update = (next) => {
    setValue(next)
    localStorage.setItem(key, JSON.stringify(next))
  }
  return [value, update]
}

export function useChecklist(listId) {
  const [checks, setChecks] = usePersistentState(`${listId}_checks`, {})
  const [customItems, setCustomItems] = usePersistentState(`${listId}_custom`, [])

  return {
    checks,
    customItems,
    toggle: (id) => setChecks({ ...checks, [id]: !checks[id] }),
    addItem: (text) => setCustomItems([...customItems, { id: `custom_${Date.now()}`, en: text }]),
    removeItem: (id) => {
      setCustomItems(customItems.filter((item) => item.id !== id))
      const { [id]: _removed, ...rest } = checks
      setChecks(rest)
    },
  }
}

function CheckBox({ checked }) {
  return (
    <span className={`w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${
      checked ? 'bg-accent text-white' : 'ring-[1.5px] ring-inset ring-[#c7c7cc]'
    }`}>
      {checked && <Check size={14} strokeWidth={3.2} />}
    </span>
  )
}

export function ItemRow({ item, checked, onToggle, onRemove, showEssential }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 group">
      <button onClick={onToggle} className="flex items-center gap-3 flex-1 min-w-0 text-left">
        <CheckBox checked={checked} />
        <span className="min-w-0">
          <span className={`block text-sm transition-colors ${checked ? 'line-through text-ink-faint' : 'text-ink'}`}>
            {item.en}
            {showEssential && item.essential && <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-accent align-middle" title="Shilav recommended" />}
          </span>
          {item.he && (
            <span dir="rtl" lang="he" className={`block font-hebrew text-xs mt-0.5 text-left ${checked ? 'text-ink-faint/70' : 'text-ink-faint'}`}>
              {item.he}
            </span>
          )}
        </span>
      </button>
      {onRemove && (
        <button onClick={onRemove} className="p-1.5 rounded-full text-ink-faint active:text-[#ff3b30] transition" aria-label="Remove item">
          <Trash2 size={15} />
        </button>
      )}
    </div>
  )
}

export function CategoryCard({ category, items, checks, onToggle, showEssential, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  const done = items.filter((item) => checks[item.id]).length
  const complete = done === items.length

  return (
    <div className="card overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-black/5 transition-colors">
        <span className={`w-[34px] h-[34px] rounded-[8px] flex items-center justify-center text-lg shrink-0 transition-colors ${complete ? 'bg-[#34c759]/15' : 'bg-cream'}`}>
          {complete ? '✅' : category.emoji}
        </span>
        <span className="flex-1 min-w-0">
          <span className="flex items-baseline gap-2">
            <span className="font-semibold text-ink">{category.en}</span>
            <span dir="rtl" lang="he" className="font-hebrew text-xs text-ink-faint truncate">{category.he}</span>
          </span>
          <span className="flex items-center gap-2 mt-1.5">
            <span className="flex-1 h-1 rounded-full bg-line overflow-hidden">
              <span className="block h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${(done / items.length) * 100}%` }} />
            </span>
            <span className="text-[11px] font-semibold text-ink-soft tabular-nums">{done}/{items.length}</span>
          </span>
        </span>
        <ChevronDown size={18} className={`text-ink-faint transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-line/70 divide-y divide-line/60">
          {items.map((item) => (
            <ItemRow key={item.id} item={item} checked={!!checks[item.id]} onToggle={() => onToggle(item.id)} showEssential={showEssential} />
          ))}
        </div>
      )}
    </div>
  )
}

export function AddItem({ onAdd }) {
  const [text, setText] = useState('')
  const [editing, setEditing] = useState(false)

  function submit() {
    const value = text.trim()
    if (!value) return
    onAdd(value)
    setText('')
    setEditing(false)
  }

  if (!editing) {
    return (
      <button onClick={() => setEditing(true)} className="w-full py-3.5 rounded-3xl border-2 border-dashed border-accent/30 text-accent-deep font-semibold text-sm flex items-center justify-center gap-2 hover:bg-accent-soft/60 transition">
        <Plus size={17} /> Add your own item
      </button>
    )
  }

  return (
    <div className="card p-2 flex gap-2 items-center">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="e.g. White noise machine"
        autoFocus
        className="field py-2.5"
      />
      <button onClick={submit} className="btn-primary px-4 py-2.5 text-sm">Add</button>
      <button onClick={() => { setEditing(false); setText('') }} className="p-2 text-ink-faint" aria-label="Cancel"><X size={18} /></button>
    </div>
  )
}
