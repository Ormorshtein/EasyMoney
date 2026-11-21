import { useState } from 'react'
import { Check, ChevronDown, Plus, Trash2 } from 'lucide-react'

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
    // `category` is the id of the list section the item belongs to; null means "My additions".
    addItem: (text, category = null) => setCustomItems([...customItems, { id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`, en: text, category }]),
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

export function CategoryCard({ category, items, customItems = [], checks, onToggle, onAdd, onRemove, showEssential, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  const allItems = [...items, ...customItems]
  const done = allItems.filter((item) => checks[item.id]).length
  const complete = allItems.length > 0 && done === allItems.length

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
              <span className="block h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${(done / allItems.length) * 100}%` }} />
            </span>
            <span className="text-[11px] font-semibold text-ink-soft tabular-nums">{done}/{allItems.length}</span>
          </span>
        </span>
        <ChevronDown size={18} className={`text-ink-faint transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-black/10 divide-y divide-black/10">
          {items.map((item) => (
            <ItemRow key={item.id} item={item} checked={!!checks[item.id]} onToggle={() => onToggle(item.id)} showEssential={showEssential} />
          ))}
          {customItems.map((item) => (
            <ItemRow key={item.id} item={item} checked={!!checks[item.id]} onToggle={() => onToggle(item.id)} onRemove={() => onRemove(item.id)} />
          ))}
          {onAdd && <InlineAddRow onAdd={onAdd} placeholder={`Add to ${category.en}`} />}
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
    if (!value) {
      setEditing(false)
      return
    }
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
