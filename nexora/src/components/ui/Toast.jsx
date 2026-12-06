import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Toast() {
  const { toast } = useApp()

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="glass pointer-events-auto flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium"
            style={{ backgroundColor: 'rgb(var(--canvas) / 0.85)' }}
          >
            <CheckCircle2 size={18} className="text-mint" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
