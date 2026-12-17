import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { useListItems, useStores } from '../../utils/listState'
import { Segmented, Sheet, Switch } from '../ui'
import EditItemSheet, { NO_SECTION, SectionOptions, StoreOptions } from './EditItemSheet'
import GroupCard from './GroupCard'
import ItemRow from './ItemRow'
import { HiddenItems, SelectBar, StoreChips, SummaryCard } from './ListExtras'
import StoresSheet from './StoresSheet'

const NO_STORE = { id: null, name: 'No store', color: '#c7c7cc' }

// A per-list setting remembered in localStorage (view, essentials switch).
function useRemembered(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback
    } catch {
      return fallback
    }
  })
  return [value, (next) => { localStorage.setItem(key, JSON.stringify(next)); setValue(next) }]
}

export default function ListView({ list }) {
  const { items, checks, toggle, addItem, update, updateMany, reset, removeItem } = useListItems(list)
  const { stores, addStore, updateStore, removeStore } = useStores()
  const [view, setView] = useRemembered(`${list.id}_view`, 'section')
  const [essentialsOnly, setEssentialsOnly] = useRemembered(`${list.id}_essentials_only`, false)
  const [focusStore, setFocusStore] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [managingStores, setManagingStores] = useState(false)
  const [selected, setSelected] = useState(null) // a Set while in select mode
  const [picker, setPicker] = useState(null) // 'store' | 'section' while bulk-assigning

  const storeById = new Map(stores.map((store) => [store.id, store]))
  const sectionById = new Map(list.categories.map((section) => [section.id, section]))
  const storeIdOf = (item) => (storeById.has(item.store) ? item.store : null)
  const onlyEssentials = list.hasEssentials && essentialsOnly
  const visible = items.filter((item) => !item.hidden && (!onlyEssentials || item.custom || item.essential))
  const done = visible.filter((item) => checks[item.id]).length

  const leftByStore = {}
  visible.forEach((item) => {
    if (!checks[item.id]) leftByStore[storeIdOf(item)] = (leftByStore[storeIdOf(item)] ?? 0) + 1
  })

  const groups = view === 'section'
    ? [...list.categories, NO_SECTION].map((section) => ({
        key: section.id ?? 'none', title: section.en, he: section.he, emoji: section.emoji, keepEmpty: section.id === null,
        items: visible.filter((item) => item.category === section.id),
        onAdd: (text) => addItem(text, section.id),
      }))
    : [...stores, NO_STORE].map((store) => ({
        key: store.id ?? 'none', title: store.name, color: store.color, keepEmpty: focusStore === store.id,
        items: visible.filter((item) => storeIdOf(item) === store.id),
        onAdd: (text) => addItem(text, null, store.id),
      }))
  const shownGroups = groups
    .filter((group) => view === 'section' || focusStore === 'all' || group.key === focusStore)
    .filter((group) => group.items.length || group.keepEmpty)

  function tagFor(item) {
    if (view === 'store') {
      const section = sectionById.get(item.category) ?? NO_SECTION
      return { label: `${section.emoji} ${section.en}` }
    }
    const store = storeById.get(item.store)
    return store ? { label: store.name, color: store.color } : null
  }

  const toggleSelected = (id) => {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
  }
  const applyToSelected = (changes) => {
    updateMany([...selected], changes)
    setPicker(null)
    setSelected(null)
  }

  const editing = items.find((item) => item.id === editingId)
  const original = editing && !editing.custom ? list.categories.flatMap((section) => section.items).find((item) => item.id === editing.id) : null
  const closeEditor = () => setEditingId(null)

  return (
    <>
      <SummaryCard done={done} total={visible.length} essentialsOnly={onlyEssentials} />

      <div className="flex items-center gap-3 mt-4">
        <div className="flex-1">
          <Segmented options={[['section', 'By section'], ['store', 'By store']]} value={view} onChange={(next) => { setView(next); setFocusStore('all') }} />
        </div>
        <button onClick={() => setSelected(selected ? null : new Set())} className="text-base font-semibold text-accent active:opacity-50 px-1">
          {selected ? 'Done' : 'Select'}
        </button>
      </div>

      {view === 'store' && (
        <div className="mt-3">
          <StoreChips stores={stores} leftByStore={leftByStore} value={focusStore} onChange={setFocusStore} />
        </div>
      )}

      {list.hasEssentials && (
        <div className="card mt-3 flex items-center justify-between gap-3 px-4 py-2.5">
          <span className="text-base text-ink">Essentials only</span>
          <Switch checked={essentialsOnly} onChange={setEssentialsOnly} label="Essentials only" />
        </div>
      )}
      <p className="text-xs text-ink-faint px-4 mt-1.5">
        {selected ? 'Tap items to select them, then move them to another store or section.' : 'Tap the circle to check an item off, or tap its name to edit it.'}
        {!selected && view === 'section' && list.hasEssentials && !essentialsOnly && <> <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent align-middle" /> = Shilav recommended.</>}
      </p>

      <div className="space-y-3 mt-4">
        {shownGroups.map((group, index) => (
          <GroupCard
            key={`${view}-${focusStore}-${group.key}-${onlyEssentials}`}
            title={group.title} he={group.he} emoji={group.emoji} color={group.color}
            done={group.items.filter((item) => checks[item.id]).length} total={group.items.length}
            defaultOpen={index === 0 || focusStore !== 'all'}
            onAdd={selected ? null : group.onAdd} addPlaceholder={`Add to ${group.title}`}
          >
            {group.items.map((item) => (
              <ItemRow
                key={item.id} item={item} checked={!!checks[item.id]} tag={tagFor(item)}
                showEssential={view === 'section' && list.hasEssentials && !essentialsOnly}
                onToggle={() => toggle(item.id)} onOpen={() => setEditingId(item.id)}
                selecting={!!selected} selected={selected?.has(item.id)} onSelect={() => toggleSelected(item.id)}
              />
            ))}
          </GroupCard>
        ))}
        {view === 'store' && focusStore === 'all' && (
          <button onClick={() => setManagingStores(true)} className="w-full text-sm text-accent py-2 active:opacity-50">Edit stores…</button>
        )}
      </div>

      <HiddenItems items={items.filter((item) => item.hidden)} onRestore={(id) => update(id, { hidden: undefined })} />

      <a href={list.source} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-1.5 text-xs text-ink-faint hover:text-ink-soft">
        List based on Shilav · <span dir="rtl" className="font-hebrew">{list.sourceTitle}</span> <ExternalLink size={12} />
      </a>

      {selected && <div className="h-16" aria-hidden />}
      {selected && <SelectBar count={selected.size} onStore={() => setPicker('store')} onSection={() => setPicker('section')} />}

      {picker === 'store' && (
        <Sheet title={`Move ${selected.size} item${selected.size > 1 ? 's' : ''} to store`} onClose={() => setPicker(null)} onDone={() => setPicker(null)}>
          <StoreOptions stores={stores} value={undefined} onChange={(store) => applyToSelected({ store })} />
        </Sheet>
      )}
      {picker === 'section' && (
        <Sheet title={`Move ${selected.size} item${selected.size > 1 ? 's' : ''} to section`} onClose={() => setPicker(null)} onDone={() => setPicker(null)}>
          <SectionOptions sections={list.categories} value={undefined} onChange={(category) => applyToSelected({ category })} />
        </Sheet>
      )}

      {editing && (
        <EditItemSheet
          key={editing.id} item={editing} original={original} sections={list.categories} stores={stores}
          onSave={(changes) => { update(editing.id, changes); closeEditor() }}
          onHide={() => { update(editing.id, { hidden: true }); closeEditor() }}
          onRemove={() => { removeItem(editing.id); closeEditor() }}
          onReset={() => { reset(editing.id); closeEditor() }}
          onManageStores={() => setManagingStores(true)}
          onClose={closeEditor}
        />
      )}
      {managingStores && (
        <StoresSheet stores={stores} onAdd={addStore} onUpdate={updateStore} onRemove={removeStore} onClose={() => setManagingStores(false)} />
      )}
    </>
  )
}
