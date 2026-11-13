import { NavLink } from 'react-router-dom'
import { Home, CalendarHeart, HeartPulse, FolderHeart, ShoppingBag } from 'lucide-react'

const links = [
  { to: '/', icon: Home, label: 'Today' },
  { to: '/calendar', icon: CalendarHeart, label: 'Checkups' },
  { to: '/symptoms', icon: HeartPulse, label: 'Feelings' },
  { to: '/documents', icon: FolderHeart, label: 'Vault' },
  { to: '/shopping', icon: ShoppingBag, label: 'Lists' },
]

export default function NavBar() {
  return (
    <nav className="fixed bottom-4 inset-x-4 z-20 flex justify-center pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-1 p-1.5 bg-white/85 backdrop-blur-xl rounded-[26px] shadow-lift ring-1 ring-line/70 w-full max-w-md">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-0.5 py-2 rounded-[20px] transition-all duration-300 ${
                isActive ? 'bg-accent-soft text-accent-deep' : 'text-ink-faint hover:text-ink-soft'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={21} strokeWidth={isActive ? 2.4 : 1.9} />
                <span className={`text-[10px] font-semibold ${isActive ? '' : 'opacity-80'}`}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
