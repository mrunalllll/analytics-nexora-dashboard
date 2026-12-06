import { AnimatePresence, motion } from 'framer-motion'
import AppShell from './components/layout/AppShell'
import Toast from './components/ui/Toast'
import { useApp } from './context/AppContext'
import Analytics from './pages/Analytics'
import Overview from './pages/Overview'
import Settings from './pages/Settings'
import Transactions from './pages/Transactions'

const pageComponents = {
  overview: Overview,
  analytics: Analytics,
  transactions: Transactions,
  settings: Settings,
}

export default function App() {
  const { page } = useApp()
  const Page = pageComponents[page]

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <Page />
        </motion.div>
      </AnimatePresence>
      <Toast />
    </AppShell>
  )
}
