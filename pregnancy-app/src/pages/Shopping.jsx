import { useState } from 'react'
import { birthList, hospitalBag, SHILAV_SOURCES } from '../data/shilavList'
import { Page, PageHeader, Segmented } from '../components/ui'
import ListView from '../components/lists/ListView'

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

export default function Shopping() {
  const [tab, setTab] = useState('birth')

  return (
    <Page>
      <PageHeader eyebrow="Getting ready" title="Birth list" subtitle="Everything for baby's arrival, checked off one by one." />
      <div className="mb-4">
        <Segmented options={[['birth', '🧸 Baby gear'], ['bag', '🏥 Hospital bag']]} value={tab} onChange={setTab} />
      </div>
      <ListView key={tab} list={LISTS[tab]} />
    </Page>
  )
}
