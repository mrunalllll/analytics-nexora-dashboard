import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, Bell, BellOff, CheckCircle2, Info } from 'lucide-react'
import { useRef, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { useClickOutside } from '../../hooks/useClickOutside'
import { timeAgo } from '../../utils/format'
import EmptyState from '../ui/EmptyState'
import Segmented from '../ui/Segmented'

const typeStyles = {
  success: { icon: CheckCircle2, tone: 'bg-mint/15 text-mint' },
  warning: { icon: AlertTriangle, tone: 'bg-apricot/15 text-apricot' },
  info: { icon: Info, tone: 'bg-iris/15 text-iris' },
}

const filters = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
]

export default function NotificationsPanel() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp()
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const containerRef = useRef(null)

  useClickOutside(containerRef, () => setOpen(false), open)

  const unreadCount = notifications.filter((item) => !item.read).length
  const visible = filter === 'unread' ? notifications.filter((item) => !item.read) : notifications

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="glass relative grid h-11 w-11 place-items-center rounded-xl transition hover:bg-ink/5"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="numeric absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose px-1 text-[11px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            style={{ backgroundColor: 'rgb(var(--canvas) / 0.94)' }}
            className="glass fixed inset-x-3 top-[4.5rem] z-40 origin-top-right rounded-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-[24rem]"
          >
            <div className="flex items-center justify-between px-5 pt-5">
              <h2 className="text-base font-semibold">Notifications</h2>
              <button
                type="button"
                onClick={markAllNotificationsRead}
                disabled={unreadCount === 0}
                className="text-sm font-medium text-iris disabled:text-mute disabled:opacity-60"
              >
                Mark all as read
              </button>
            </div>

            <div className="px-5 pt-3">
              <Segmented label="Filter notifications" options={filters} value={filter} onChange={setFilter} />
            </div>

            <ul className="max-h-[22rem] overflow-y-auto p-2 pt-3">
              {visible.length === 0 && (
                <EmptyState
                  icon={BellOff}
                  title="You're all caught up"
                  description="New alerts about payments, signups and reports will show up here."
                />
              )}
              {visible.map((item) => {
                const { icon: Icon, tone } = typeStyles[item.type]
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => markNotificationRead(item.id)}
                      className="flex w-full gap-3 rounded-xl p-3 text-left transition hover:bg-ink/[0.05]"
                    >
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${tone}`}>
                        <Icon size={16} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <span className={`text-sm leading-snug ${item.read ? 'text-mute' : 'font-semibold'}`}>{item.title}</span>
                          {!item.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-iris" />}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-mute">{item.body}</span>
                        <span className="mt-1.5 block text-xs text-mute/70">{timeAgo(item.minutesAgo)}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
