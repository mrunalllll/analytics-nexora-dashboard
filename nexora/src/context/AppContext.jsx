import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { initialNotifications } from '../data/notifications'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { createPresetRange } from '../utils/dates'

const AppContext = createContext(null)

export const pages = ['overview', 'analytics', 'transactions', 'settings']

const defaultProfile = {
  name: 'Mrunal ',
  email: 'mrunalbhimarapu@gmail.app',
  role: 'Head of Growth',
  company: 'Nexora',
  timezone: 'Europe/London',
  bio: 'Keeps an eye on revenue, retention and the weekly numbers that matter.',
  emailAlerts: true,
  weeklyDigest: true,
  compactTables: false,
}

function readPageFromHash() {
  const page = window.location.hash.replace('#/', '')
  return pages.includes(page) ? page : 'overview'
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', 'dark')
  const [profile, setProfile] = useLocalStorage('profile', defaultProfile)
  const [page, setPage] = useState(readPageFromHash)
  const [range, setRange] = useState(() => createPresetRange('30d'))
  const [search, setSearch] = useState('')
  const [notifications, setNotifications] = useState(initialNotifications)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    const syncFromHash = () => setPage(readPageFromHash())
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const navigate = useCallback((nextPage) => {
    window.location.hash = `/${nextPage}`
    setPage(nextPage)
    window.scrollTo({ top: 0 })
  }, [])

  const showToast = useCallback((message) => setToast({ id: Date.now(), message }), [])

  const toggleTheme = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme])

  const markNotificationRead = useCallback((id) => {
    setNotifications((items) => items.map((item) => (item.id === id ? { ...item, read: true } : item)))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((items) => items.map((item) => ({ ...item, read: true })))
  }, [])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      profile,
      saveProfile: setProfile,
      page,
      navigate,
      range,
      setRange,
      search,
      setSearch,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      toast,
      showToast,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      profile,
      setProfile,
      page,
      navigate,
      range,
      search,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      toast,
      showToast,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
