import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { birthList, hospitalBag, SHILAV_SOURCES } from '../data/shilavList'
import { Page, PageHeader, ProgressRing, Segmented, SectionLabel, Switch } from '../components/ui'
import { CategoryCard, InlineAddRow, ItemRow, useChecklist } from '../components/Checklist'

const LISTS = {
  birth: {
    id: 'shilav_birthlist',
    categories: birthList,
    source: SHILAV_SOURCES.birthList,
    sourceTitle: 'חבילת לידה – הרשימה המלאה',
    hasEssentials: true,
  },
  bag: {
    id: 'shilav_hospitalbag',
    categories: hospitalBag,
    source: SHILAV_SOURCES.hospitalBag,
    sourceTitle: 'רשימת תיק לידה',
    hasEssentials: false,
  },
}

function SummaryCard({ done, total, essentialsOnly }) {
  const left = total - done
  return (
    <div className="card p-5 flex items-center gap-5">
      <ProgressRing value={total ? done / total : 0} size={84} stroke={8} track="rgb(var(--accent-soft))" color="rgb(var(--accent))">
        <span className="font-display text-xl font-semibold text-ink">{total ? Math.round((done / total) * 100) : 0}%</span>
      </ProgressRing>
      <div>
        <p className="font-display text-xl font-semibold text-ink leading-tight">
          {left === 0 ? 'All set! 🎉' : `${left} thing${left > 1 ? 's' : ''} to go`}
        </p>
        <p className="text-sm text-ink-soft mt-1">
          {done} of {total} {essentialsOnly ? 'essentials' : 'items'} checked off
        </p>
      </div>
    </div>
  )
}

function ChecklistView({ list }) {
  const { checks, customItems, toggle, addItem, removeItem } = useChecklist(list.id)
  // Full list (essentials + Shilav's extended items) by default; the user's choice is remembered per list.
  const essentialsKey = `${list.id}_essentials_only`
  const [essentialsOnly, setEssentialsOnlyState] = useState(() => list.hasEssentials && localStorage.getItem(essentialsKey) === 'true')
  function setEssentialsOnly(value) {
    localStorage.setItem(essentialsKey, String(value))
    setEssentialsOnlyState(value)
  }

  const categoryIds = new Set(list.categories.map((category) => category.id))
  const customFor = (categoryId) => customItems.filter((item) => item.category === categoryId)
  // Items added before per-section adding existed (or to a section that no longer exists) live under "My additions".
  const uncategorized = customItems.filter((item) => !categoryIds.has(item.category))

  // Items you added yourself always count and show, even with "Essentials only" on.
  const categories = list.categories
    .map((category) => ({ category, items: category.items.filter((item) => !essentialsOnly || item.essential), custom: customFor(category.id) }))
    .filter(({ items, custom }) => items.length + custom.length > 0)
  const visibleItems = [...categories.flatMap(({ items, custom }) => [...items, ...custom]), ...uncategorized]
  const done = visibleItems.filter((item) => checks[item.id]).length

  return (
    <>
      <SummaryCard done={done} total={visibleItems.length} essentialsOnly={essentialsOnly} />

      {list.hasEssentials && (
        <>
          <div className="card mt-3 flex items-center justify-between gap-3 px-4 py-2.5">
            <span className="text-base text-ink">Essentials only</span>
            <Switch checked={essentialsOnly} onChange={setEssentialsOnly} label="Essentials only" />
          </div>
          <p className="text-xs text-ink-faint px-4 mt-1.5">
            {essentialsOnly ? "Shilav's recommended must-haves." : <>Full list. <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent align-middle" /> marks Shilav's recommended items.</>}
          </p>
        </>
      )}

      <div className="space-y-3 mt-4">
        {categories.map(({ category, items, custom }, index) => (
          <CategoryCard
            key={`${category.id}-${essentialsOnly}`}
            category={category}
            items={items}
            customItems={custom}
            checks={checks}
            onToggle={toggle}
            onAdd={(text) => addItem(text, category.id)}
            onRemove={removeItem}
            showEssential={!essentialsOnly && list.hasEssentials}
            defaultOpen={index === 0}
          />
        ))}
      </div>

      <SectionLabel>My additions</SectionLabel>
      <div className="card divide-y divide-black/10 overflow-hidden">
        {uncategorized.map((item) => (
          <ItemRow key={item.id} item={item} checked={!!checks[item.id]} onToggle={() => toggle(item.id)} onRemove={() => removeItem(item.id)} />
        ))}
        <InlineAddRow onAdd={(text) => addItem(text)} placeholder="Something that fits no section" />
      </div>

      <a href={list.source} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-1.5 text-xs text-ink-faint hover:text-ink-soft">
        List based on Shilav · <span dir="rtl" className="font-hebrew">{list.sourceTitle}</span> <ExternalLink size={12} />
      </a>
    </>
  )
}

export default function Shopping() {
  const [tab, setTab] = useState('birth')

  return (
    <Page>
      <PageHeader eyebrow="Getting ready" title="Birth list" subtitle="Everything for baby's arrival, checked off one by one." />
      <div className="mb-4">
        <Segmented options={[['birth', '🧸 Baby gear'], ['bag', '🏥 Hospital bag']]} value={tab} onChange={setTab} />
      </div>
      <ChecklistView key={tab} list={LISTS[tab]} />
    </Page>
  )
}
