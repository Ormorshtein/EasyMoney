// Stores the lists can be grouped by. The user can rename, recolor, add and remove them;
// these are only the starting set.
export const DEFAULT_STORES = [
  { id: 'pharmacy',    name: 'Pharmacy',              color: '#34c759' },
  { id: 'baby',        name: 'Baby store',            color: '#007aff' },
  { id: 'supermarket', name: 'Supermarket',           color: '#ff9500' },
  { id: 'online',      name: 'Online',                color: '#af52de' },
  { id: 'borrow',      name: 'Borrow / hand-me-down', color: '#a2845e' },
  { id: 'home',        name: 'At home',               color: '#8e8e93' },
]

// iOS system colors offered when coloring a store.
export const STORE_COLORS = ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#30b0c7', '#007aff', '#5856d6', '#af52de', '#ff2d55', '#a2845e', '#8e8e93']

// A likely store for every Shilav item, so the "By store" view is useful from the start.
// Item ids are `<section>-<position>` (see shilavList.js); a section default covers most items.
const STORE_BY_SECTION = {
  room: 'baby', outings: 'baby', car: 'baby', clothing: 'baby', bath: 'baby', care: 'pharmacy',
  feeding: 'baby', mom: 'pharmacy', play: 'baby',
  labor: 'home', comfort: 'home', hygiene: 'pharmacy', nursing: 'baby',
}

const STORE_BY_ITEM = {
  // Bath time: soaps, shampoo, oils and lotion.
  'bath-3': 'pharmacy', 'bath-4': 'pharmacy', 'bath-5': 'pharmacy', 'bath-9': 'pharmacy', 'bath-11': 'pharmacy',
  // Daily care: diapers, wipes and laundry from the supermarket; cloth diapers and brush from the baby store.
  'care-1': 'supermarket', 'care-3': 'supermarket', 'care-6': 'baby', 'care-10': 'baby', 'care-11': 'online',
  'care-12': 'supermarket', 'care-13': 'supermarket',
  'feeding-8': 'pharmacy',
  // For mom: bras, nursing pillow, cover and pump from the baby store.
  'mom-1': 'baby', 'mom-5': 'baby', 'mom-6': 'baby', 'mom-7': 'baby',
  // Hospital bag.
  'labor-5': 'online', 'labor-7': 'pharmacy', 'labor-8': 'supermarket', 'labor-10': 'pharmacy',
  'labor-11': 'supermarket', 'labor-12': 'supermarket', 'labor-13': 'pharmacy',
  'comfort-2': 'pharmacy',
  'hygiene-4': 'home', 'hygiene-5': 'home', 'hygiene-6': 'home',
  'nursing-2': 'pharmacy', 'nursing-3': 'pharmacy',
}

export function defaultStoreFor(itemId) {
  return STORE_BY_ITEM[itemId] ?? STORE_BY_SECTION[itemId.split('-')[0]] ?? null
}
