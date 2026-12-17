import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { STORE_COLORS } from '../../data/stores'
import { Sheet, StoreDot } from '../ui'

function ColorPicker({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2.5 px-4 pb-3">
      {STORE_COLORS.map((color) => (
        <button key={color} onClick={() => onChange(color)} aria-label={`Color ${color}`}
          className={`w-8 h-8 rounded-full transition-transform active:scale-90 ${value === color ? 'ring-[3px] ring-offset-2 ring-black/20' : ''}`}
          style={{ backgroundColor: color }} />
      ))}
    </div>
  )
}

function StoreRow({ store, onUpdate, onRemove }) {
  const [picking, setPicking] = useState(false)
  return (
    <div>
      <div className="flex items-center gap-3 px-4 py-2">
        <button onClick={() => setPicking(!picking)} className="p-1 -m-1" aria-label={`Change color of ${store.name}`}>
          <StoreDot color={store.color} size={22} />
        </button>
        <input value={store.name} onChange={(e) => onUpdate({ name: e.target.value })} aria-label="Store name"
          className="flex-1 min-w-0 bg-transparent text-base text-ink py-1.5 focus:outline-none" />
        <button onClick={onRemove} className="p-1.5 text-ink-faint active:text-[#ff3b30]" aria-label={`Remove ${store.name}`}><Trash2 size={16} /></button>
      </div>
      {picking && <ColorPicker value={store.color} onChange={(color) => { onUpdate({ color }); setPicking(false) }} />}
    </div>
  )
}

// Add, rename, recolor and remove stores. Changes apply straight away.
export default function StoresSheet({ stores, onAdd, onUpdate, onRemove, onClose }) {
  const [name, setName] = useState('')
  const unusedColor = STORE_COLORS.find((color) => !stores.some((store) => store.color === color)) ?? STORE_COLORS[0]

  function add(e) {
    e.preventDefault()
    if (!name.trim()) return
    onAdd(name.trim(), unusedColor)
    setName('')
  }

  return (
    <Sheet title="Stores" onClose={onClose}>
      <div className="card overflow-hidden divide-y divide-black/10">
        {stores.map((store) => (
          <StoreRow key={store.id} store={store} onUpdate={(changes) => onUpdate(store.id, changes)} onRemove={() => onRemove(store.id)} />
        ))}
        <form onSubmit={add} className="flex items-center gap-3 px-4 py-2">
          <StoreDot color={unusedColor} size={22} />
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New store, e.g. Super-Pharm" enterKeyHint="done"
            className="flex-1 min-w-0 bg-transparent text-base text-ink py-1.5 placeholder:text-ink-faint focus:outline-none" />
          <button type="submit" className="text-sm font-semibold text-accent disabled:opacity-30" disabled={!name.trim()}>Add</button>
        </form>
      </div>
      <p className="text-xs text-ink-faint px-4 mt-1.5 mb-2">Tap a color dot to change it. Removing a store moves its items to “No store”.</p>
    </Sheet>
  )
}
