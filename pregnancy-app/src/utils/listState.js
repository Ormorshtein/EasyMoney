import { useState } from 'react'
import { DEFAULT_STORES, defaultStoreFor } from '../data/stores'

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

const newId = (prefix) => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

// Stores are shared by both lists.
export function useStores() {
  const [stores, setStores] = usePersistentState('list_stores', DEFAULT_STORES)
  return {
    stores,
    addStore: (name, color) => setStores([...stores, { id: newId('store'), name, color }]),
    updateStore: (id, changes) => setStores(stores.map((store) => (store.id === id ? { ...store, ...changes } : store))),
    // Items in a removed store simply become "No store".
    removeStore: (id) => setStores(stores.filter((store) => store.id !== id)),
  }
}

/**
 * Shilav's items stay as they are in shilavList.js; the user's changes (name, note, store,
 * section, hidden) are kept per item in `<listId>_edits` and laid on top, so any item can be
 * reset to the original. Items the user added live in `<listId>_custom`.
 */
export function useListItems(list) {
  const [checks, setChecks] = usePersistentState(`${list.id}_checks`, {})
  const [customItems, setCustomItems] = usePersistentState(`${list.id}_custom`, [])
  const [edits, setEdits] = usePersistentState(`${list.id}_edits`, {})

  const sectionIds = new Set(list.categories.map((category) => category.id))
  const shilavItems = list.categories.flatMap((category) => category.items.map((item) => ({ ...item, category: category.id, custom: false })))
  // A custom item's section is null ("My additions") when it was added there or its section no longer exists.
  const ownItems = customItems.map((item) => ({ ...item, category: sectionIds.has(item.category) ? item.category : null, custom: true }))

  const items = [...shilavItems, ...ownItems].map((item) => {
    const edit = edits[item.id] ?? {}
    const store = edit.store !== undefined ? edit.store : item.store !== undefined ? item.store : defaultStoreFor(item.id)
    return {
      ...item,
      ...edit,
      store,
      category: edit.category !== undefined && (edit.category === null || sectionIds.has(edit.category)) ? edit.category : item.category,
      he: edit.en ? null : item.he, // the Hebrew name no longer matches once renamed
      edited: !item.custom && Object.keys(edit).length > 0,
    }
  })

  // A change set to `undefined` drops that edit (e.g. renaming an item back to Shilav's name).
  const updateMany = (ids, changes) => {
    const next = { ...edits }
    ids.forEach((id) => {
      const merged = Object.fromEntries(Object.entries({ ...next[id], ...changes }).filter(([, value]) => value !== undefined))
      if (Object.keys(merged).length) next[id] = merged
      else delete next[id]
    })
    setEdits(next)
  }

  return {
    items,
    checks,
    toggle: (id) => setChecks({ ...checks, [id]: !checks[id] }),
    addItem: (text, category = null, store = null) => setCustomItems([...customItems, { id: newId('custom'), en: text, category, store }]),
    update: (id, changes) => updateMany([id], changes),
    updateMany,
    reset: (id) => {
      const { [id]: _removed, ...rest } = edits
      setEdits(rest)
    },
    removeItem: (id) => {
      setCustomItems(customItems.filter((item) => item.id !== id))
      const { [id]: _check, ...restChecks } = checks
      setChecks(restChecks)
      const { [id]: _edit, ...restEdits } = edits
      setEdits(restEdits)
    },
  }
}
