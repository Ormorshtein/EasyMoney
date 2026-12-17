import { useState } from 'react'
import { Check } from 'lucide-react'
import { SectionLabel, Sheet, StoreDot } from '../ui'

export const NO_SECTION = { id: null, en: 'My additions', emoji: '📝' }

function OptionRow({ selected, onClick, children, last }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 pl-4 text-left active:bg-black/5">
      <span className={`flex-1 flex items-center gap-3 py-3 pr-4 ${last ? '' : 'border-b border-black/10'}`}>
        <span className="flex-1 flex items-center gap-3 min-w-0 text-base text-ink">{children}</span>
        {selected && <Check size={18} className="text-accent shrink-0" />}
      </span>
    </button>
  )
}

export function StoreOptions({ stores, value, onChange, onManage }) {
  return (
    <div className="card overflow-hidden">
      {stores.map((store) => (
        <OptionRow key={store.id} selected={value === store.id} onClick={() => onChange(store.id)}>
          <StoreDot color={store.color} size={12} /> <span className="truncate">{store.name}</span>
        </OptionRow>
      ))}
      <OptionRow selected={value !== undefined && !stores.some((store) => store.id === value)} onClick={() => onChange(null)} last={!onManage}>
        <span className="w-3 h-3 rounded-full ring-1 ring-inset ring-[#c7c7cc] shrink-0" /> <span className="text-ink-soft">No store</span>
      </OptionRow>
      {onManage && (
        <button onClick={onManage} className="w-full px-4 py-3 text-left text-base text-accent active:bg-black/5 border-t border-black/10">Edit stores…</button>
      )}
    </div>
  )
}

export function SectionOptions({ sections, value, onChange }) {
  const options = [...sections, NO_SECTION]
  return (
    <div className="card overflow-hidden">
      {options.map((section, i) => (
        <OptionRow key={section.id ?? 'none'} selected={value === section.id} onClick={() => onChange(section.id)} last={i === options.length - 1}>
          <span className="w-5 text-center">{section.emoji}</span> <span className="truncate">{section.en}</span>
        </OptionRow>
      ))}
    </div>
  )
}

// Details of one item. Changes are kept in a draft and only saved with Done.
export default function EditItemSheet({ item, original, sections, stores, onSave, onHide, onRemove, onReset, onManageStores, onClose }) {
  const [name, setName] = useState(item.en)
  const [note, setNote] = useState(item.note ?? '')
  const [store, setStore] = useState(item.store)
  const [category, setCategory] = useState(item.category)

  function save() {
    const changes = {}
    const trimmed = name.trim()
    if (trimmed && trimmed !== item.en) changes.en = original && trimmed === original.en ? undefined : trimmed
    if (note.trim() !== (item.note ?? '')) changes.note = note.trim() || undefined
    if (store !== item.store) changes.store = store
    if (category !== item.category) changes.category = category
    onSave(changes)
  }

  return (
    <Sheet title={item.custom ? 'Your item' : 'Shilav item'} onClose={onClose} onDone={save}>
      <div className="card overflow-hidden">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" aria-label="Name"
          className="w-full px-4 py-3 text-base text-ink bg-transparent focus:outline-none border-b border-black/10" />
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note: size, brand, how many…" aria-label="Note"
          className="w-full px-4 py-3 text-base text-ink bg-transparent focus:outline-none placeholder:text-ink-faint" />
      </div>
      {original && item.en !== original.en && (
        <p className="text-xs text-ink-faint px-4 mt-1.5">Shilav calls it “{original.en}” · <span dir="rtl" className="font-hebrew">{original.he}</span></p>
      )}

      <SectionLabel>Store · where you'll buy it</SectionLabel>
      <StoreOptions stores={stores} value={store} onChange={setStore} onManage={onManageStores} />

      <SectionLabel>Section</SectionLabel>
      <SectionOptions sections={sections} value={category} onChange={setCategory} />

      <div className="card overflow-hidden mt-7 mb-2 divide-y divide-black/10">
        {item.edited && (
          <button onClick={onReset} className="w-full px-4 py-3 text-left text-base text-accent active:bg-black/5">Reset to Shilav’s original</button>
        )}
        {item.custom ? (
          <button onClick={onRemove} className="w-full px-4 py-3 text-left text-base text-[#ff3b30] active:bg-black/5">Delete item</button>
        ) : (
          <button onClick={onHide} className="w-full px-4 py-3 text-left text-base text-[#ff3b30] active:bg-black/5">Hide from my list</button>
        )}
      </div>
      {!item.custom && <p className="text-xs text-ink-faint px-4">Hidden items can be brought back from the bottom of the list.</p>}
    </Sheet>
  )
}
