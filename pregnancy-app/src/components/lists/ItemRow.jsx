import { Check } from 'lucide-react'
import { StoreDot } from '../ui'

// Without onClick it is purely visual (used inside a row that is itself a button).
function Circle({ on, onClick, label }) {
  const circle = (
    <span className={`w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${
      on ? 'bg-accent text-white' : 'ring-[1.5px] ring-inset ring-[#c7c7cc]'
    }`}>
      {on && <Check size={14} strokeWidth={3.2} />}
    </span>
  )
  if (!onClick) return circle
  return <button onClick={onClick} aria-label={label} aria-pressed={on} className="p-2 -m-2 shrink-0">{circle}</button>
}

/**
 * One list item, Reminders-style: the circle checks it off, tapping the text opens its details.
 * In select mode the whole row toggles selection instead.
 * `tag` is the line under the name: the item's store in the section view, its section in the store view.
 */
export default function ItemRow({ item, checked, onToggle, onOpen, tag, showEssential, selecting, selected, onSelect }) {
  const body = (
    <span className="min-w-0 flex-1">
      <span className={`block text-sm transition-colors ${checked && !selecting ? 'line-through text-ink-faint' : 'text-ink'}`}>
        {item.en}
        {showEssential && item.essential && <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-accent align-middle" title="Shilav recommended" />}
      </span>
      {item.he && (
        <span dir="rtl" lang="he" className="block font-hebrew text-xs mt-0.5 text-left text-ink-faint">{item.he}</span>
      )}
      {(tag || item.note) && (
        <span className="flex items-center gap-1.5 mt-0.5 text-[12px] text-ink-faint min-w-0">
          {tag && (
            <span className="flex items-center gap-1 shrink-0" style={tag.color ? { color: tag.color } : undefined}>
              {tag.color && <StoreDot color={tag.color} size={7} />}{tag.label}
            </span>
          )}
          {tag && item.note && <span>·</span>}
          {item.note && <span className="truncate">{item.note}</span>}
        </span>
      )}
    </span>
  )

  if (selecting) {
    return (
      <button onClick={onSelect} className="w-full flex items-center gap-3 px-4 py-2.5 text-left active:bg-black/5">
        <Circle on={selected} />
        {body}
      </button>
    )
  }

  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      <Circle on={checked} onClick={onToggle} label={checked ? `Uncheck ${item.en}` : `Check ${item.en}`} />
      <button onClick={onOpen} className="flex-1 min-w-0 flex text-left active:opacity-60" aria-label={`Edit ${item.en}`}>
        {body}
      </button>
    </div>
  )
}
