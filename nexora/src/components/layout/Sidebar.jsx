import { AnimatePresence, motion } from 'framer-motion'
import { BarChart3, LayoutDashboard, Receipt, Settings, X } from 'lucide-react'
import { useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import Avatar from '../ui/Avatar'
import Logo from '../ui/Logo'

const navigation = [
  {
    heading: 'Workspace',
    items: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'transactions', label: 'Transactions', icon: Receipt },
    ],
  },
  {
    heading: 'Account',
    items: [{ id: 'settings', label: 'Settings', icon: Settings }],
  },
]

function SidebarContent({ onNavigate, onClose }) {
  const { page, navigate, profile } = useApp()

  const go = (id) => {
    navigate(id)
    onNavigate?.()
  }

  return (
    <div className="flex h-full flex-col px-4 py-6">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="font-display text-xl font-semibold tracking-tight">Nexora</span>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close menu" className="rounded-lg p-2 text-mute hover:bg-ink/10 lg:hidden">
            <X size={18} />
          </button>
        )}
      </div>

      <nav aria-label="Main" className="mt-10 flex-1 space-y-7">
        {navigation.map((group) => (
          <div key={group.heading}>
            <p className="px-3 text-xs font-medium text-mute/80">{group.heading}</p>
            <ul className="mt-2 space-y-1">
              {group.items.map((item) => {
                const active = page === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        active ? 'text-ink' : 'text-mute hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                          className="absolute inset-0 rounded-xl border border-line/10 bg-gradient-to-r from-iris/20 to-iris/[0.04]"
                        />
                      )}
                      <item.icon size={18} className={`relative ${active ? 'text-iris' : ''}`} />
                      <span className="relative">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => go('settings')}
        className="glass flex items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-ink/5"
      >
        <Avatar name={profile.name} size={38} />
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold">{profile.name}</span>
          <span className="block truncate text-xs text-mute">{profile.role}</span>
        </span>
      </button>
    </div>
  )
}

export default function Sidebar({ mobileOpen, onMobileClose }) {
  useEffect(() => {
    if (!mobileOpen) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && onMobileClose()
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [mobileOpen, onMobileClose])

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[17rem] border-r border-line/[0.08] lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 40 }}
              className="glass absolute inset-y-0 left-0 w-72"
              style={{ backgroundColor: 'rgb(var(--canvas) / 0.96)' }}
            >
              <SidebarContent onNavigate={onMobileClose} onClose={onMobileClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
