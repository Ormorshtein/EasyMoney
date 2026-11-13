import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { birthList, hospitalBag, SHILAV_SOURCES } from '../data/shilavList'
import { Page, PageHeader, ProgressRing, Segmented, SectionLabel } from '../components/ui'
import { AddItem, CategoryCard, ItemRow, useChecklist } from '../components/Checklist'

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
  const [essentialsOnly, setEssentialsOnly] = useState(list.hasEssentials)

  const categories = list.categories
    .map((category) => ({ category, items: category.items.filter((item) => !essentialsOnly || item.essential) }))
    .filter(({ items }) => items.length > 0)
  const visibleItems = [...categories.flatMap(({ items }) => items), ...customItems]
  const done = visibleItems.filter((item) => checks[item.id]).length

  return (
    <>
      <SummaryCard done={done} total={visibleItems.length} essentialsOnly={essentialsOnly} />

      {list.hasEssentials && (
        <div className="flex items-center justify-between mt-4 px-1">
          <p className="text-xs text-ink-soft">
            {essentialsOnly ? "Shilav's recommended must-haves" : <>Full list · <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent align-middle" /> = recommended</>}
          </p>
          <button
            onClick={() => setEssentialsOnly(!essentialsOnly)}
            className="flex items-center gap-2 text-xs font-semibold text-ink-soft"
            role="switch"
            aria-checked={essentialsOnly}
          >
            Essentials only
            <span className={`w-9 h-5 rounded-full p-0.5 transition-colors ${essentialsOnly ? 'bg-accent' : 'bg-line'}`}>
              <span className={`block w-4 h-4 rounded-full bg-white shadow transition-transform ${essentialsOnly ? 'translate-x-4' : ''}`} />
            </span>
          </button>
        </div>
      )}

      <div className="space-y-3 mt-4">
        {categories.map(({ category, items }, index) => (
          <CategoryCard
            key={`${category.id}-${essentialsOnly}`}
            category={category}
            items={items}
            checks={checks}
            onToggle={toggle}
            showEssential={!essentialsOnly && list.hasEssentials}
            defaultOpen={index === 0}
          />
        ))}
      </div>

      <SectionLabel>My additions</SectionLabel>
      {customItems.length > 0 && (
        <div className="card mb-3 divide-y divide-line/60 overflow-hidden">
          {customItems.map((item) => (
            <ItemRow key={item.id} item={item} checked={!!checks[item.id]} onToggle={() => toggle(item.id)} onRemove={() => removeItem(item.id)} />
          ))}
        </div>
      )}
      <AddItem onAdd={addItem} />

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
