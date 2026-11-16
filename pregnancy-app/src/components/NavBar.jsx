import { NavLink } from 'react-router-dom'
import { Home, CalendarHeart, HeartPulse, ShoppingBag } from 'lucide-react'

const links = [
  { to: '/', icon: Home, label: 'Today' },
  { to: '/calendar', icon: CalendarHeart, label: 'Checkups' },
  { to: '/symptoms', icon: HeartPulse, label: 'Feelings' },
  { to: '/shopping', icon: ShoppingBag, label: 'Lists' },
]

// iOS tab bar: full width, translucent, hairline on top, sits above the home indicator.
export default function NavBar() {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-30 bg-[#f9f9f9]/85 backdrop-blur-xl backdrop-saturate-150 border-t border-black/10 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-lg mx-auto flex">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-0.5 pt-1.5 pb-1 transition-colors ${isActive ? 'text-accent' : 'text-[#999999]'}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={25} strokeWidth={isActive ? 2.2 : 1.8} />
                <span className="text-[10px] font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
