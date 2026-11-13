import { useState, useRef } from 'react'
import { UploadCloud, Trash2, Eye } from 'lucide-react'
import { EmptyState, Page, PageHeader, SectionLabel } from '../components/ui'

const CATEGORIES = [
  { id: 'Blood Test',   emoji: '🩸', tint: 'bg-red-50' },
  { id: 'Ultrasound',   emoji: '🖤', tint: 'bg-violet-50' },
  { id: 'Referral',     emoji: '📨', tint: 'bg-sky-50' },
  { id: 'Prescription', emoji: '💊', tint: 'bg-emerald-50' },
  { id: 'Other',        emoji: '📄', tint: 'bg-amber-50' },
]

const categoryOf = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES.at(-1)

export default function Documents() {
  const [docs, setDocs] = useState(() => JSON.parse(localStorage.getItem('documents') || '[]'))
  const [category, setCategory] = useState(CATEGORIES[0].id)
  const [note, setNote] = useState('')
  const fileRef = useRef(null)

  function save(updated) {
    setDocs(updated)
    localStorage.setItem('documents', JSON.stringify(updated))
  }

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      save([{ id: Date.now(), name: file.name, category, note, date: new Date().toLocaleDateString('en-GB'), dataUrl: reader.result }, ...docs])
      setNote('')
      fileRef.current.value = ''
    }
    reader.readAsDataURL(file)
  }

  return (
    <Page>
      <PageHeader eyebrow="Vault" title="Your documents" subtitle="Scans, results and referrals — all in one safe place." />

      <div className="card p-4">
        <p className="eyebrow mb-3">What are you adding?</p>
        <div className="flex gap-2 mb-3 overflow-x-auto -mx-1 px-1 pb-1">
          {CATEGORIES.map(({ id, emoji }) => (
            <button key={id} onClick={() => setCategory(id)}
              className={`shrink-0 text-xs font-semibold px-3 py-2 rounded-full transition ${category === id ? 'bg-ink text-white' : 'bg-cream text-ink-soft hover:bg-accent-soft'}`}>
              {emoji} {id}
            </button>
          ))}
        </div>
        <input type="text" placeholder="Add a note (optional)" value={note} onChange={(e) => setNote(e.target.value)} className="field text-sm mb-3" />
        <input type="file" ref={fileRef} onChange={handleFileChange} accept=".pdf,.jpg,.jpeg,.png" className="hidden" />
        <button onClick={() => fileRef.current.click()}
          className="w-full rounded-2xl py-6 flex flex-col items-center gap-1.5 bg-accent-soft/70 border-2 border-dashed border-accent/30 text-accent-deep hover:bg-accent-soft transition">
          <UploadCloud size={28} />
          <span className="text-sm font-semibold">Tap to upload</span>
          <span className="text-[11px] text-ink-faint">PDF, JPG or PNG</span>
        </button>
      </div>

      <SectionLabel right={docs.length > 0 && <span className="text-xs text-ink-faint">{docs.length} file{docs.length > 1 ? 's' : ''}</span>}>
        Saved files
      </SectionLabel>

      {docs.length === 0
        ? <EmptyState emoji="🗂️" title="Your vault is empty" text="Upload your first scan or test result above." />
        : <div className="space-y-3">
            {docs.map((doc) => {
              const { emoji, tint } = categoryOf(doc.category)
              return (
                <div key={doc.id} className="card p-3.5 flex items-center gap-3">
                  <span className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0 ${tint}`}>{emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{doc.name}</p>
                    <p className="text-xs text-ink-faint">{doc.category} · {doc.date}</p>
                    {doc.note && <p className="text-xs text-ink-soft mt-0.5 truncate">{doc.note}</p>}
                  </div>
                  <a href={doc.dataUrl} target="_blank" rel="noreferrer" className="p-2 rounded-xl text-ink-faint hover:text-accent hover:bg-accent-soft transition" aria-label="View">
                    <Eye size={17} />
                  </a>
                  <button onClick={() => save(docs.filter((d) => d.id !== doc.id))} className="p-2 rounded-xl text-ink-faint hover:text-red-500 hover:bg-red-50 transition" aria-label="Delete">
                    <Trash2 size={17} />
                  </button>
                </div>
              )
            })}
          </div>}
    </Page>
  )
}
