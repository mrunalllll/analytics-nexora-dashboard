import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import NotificationsPanel from '../notifications/NotificationsPanel'
import SearchBox from '../search/SearchBox'
import Avatar from '../ui/Avatar'

export default function Topbar({ onOpenMenu }) {
  const { theme, toggleTheme, profile, navigate } = useApp()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 px-4 py-4 sm:px-8">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open menu"
        className="glass grid h-11 w-11 shrink-0 place-items-center rounded-xl lg:hidden"
      >
        <Menu size={18} />
      </button>

      <SearchBox />

      <div className="ml-auto flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${nextTheme} mode`}
          className="glass grid h-11 w-11 place-items-center overflow-hidden rounded-xl transition hover:bg-ink/5"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ rotate: -70, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 70, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18 }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </motion.span>
          </AnimatePresence>
        </button>

        <NotificationsPanel />

        <button
          type="button"
          onClick={() => navigate('settings')}
          aria-label="Open profile settings"
          className="hidden rounded-full ring-2 ring-line/10 transition hover:ring-iris/50 sm:block"
        >
          <Avatar name={profile.name} size={40} />
        </button>
      </div>
    </header>
  )
}
