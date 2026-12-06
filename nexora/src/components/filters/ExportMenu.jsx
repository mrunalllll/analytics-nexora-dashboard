import { AnimatePresence, motion } from 'framer-motion'
import { Download, FileSpreadsheet, Receipt } from 'lucide-react'
import { useRef, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { useClickOutside } from '../../hooks/useClickOutside'
import { useReport } from '../../hooks/useReport'
import { useTransactions } from '../../hooks/useTransactions'
import { toKey } from '../../utils/dates'
import { downloadCsv } from '../../utils/exportCsv'
import { formatLongDate, formatTime } from '../../utils/format'

const metricColumns = [
  { label: 'Date', value: (day) => day.key },
  { label: 'Revenue (USD)', value: (day) => day.revenue },
  { label: 'Orders', value: (day) => day.orders },
  { label: 'New users', value: (day) => day.newUsers },
  { label: 'Active users', value: (day) => day.activeUsers },
  { label: 'Total users', value: (day) => day.totalUsers },
]

const transactionColumns = [
  { label: 'Transaction', value: (item) => item.id },
  { label: 'Date', value: (item) => formatLongDate(item.occurredAt) },
  { label: 'Time', value: (item) => formatTime(item.occurredAt) },
  { label: 'Customer', value: (item) => item.customer },
  { label: 'Company', value: (item) => item.company },
  { label: 'Email', value: (item) => item.email },
  { label: 'Product', value: (item) => item.product },
  { label: 'Payment method', value: (item) => item.method },
  { label: 'Status', value: (item) => item.status },
  { label: 'Amount (USD)', value: (item) => item.amount },
]

export default function ExportMenu() {
  const { range, showToast } = useApp()
  const report = useReport()
  const transactions = useTransactions()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useClickOutside(containerRef, () => setOpen(false), open)

  const rangeSuffix = `${toKey(range.start)}_to_${toKey(range.end)}`

  const exportOptions = [
    {
      icon: FileSpreadsheet,
      title: 'Daily performance',
      detail: `${report.days.length} days of revenue, orders and users`,
      run: () => downloadCsv(`nexora-performance-${rangeSuffix}.csv`, metricColumns, report.days),
    },
    {
      icon: Receipt,
      title: 'Transactions',
      detail: `${transactions.length} matching transactions`,
      disabled: transactions.length === 0,
      run: () => downloadCsv(`nexora-transactions-${rangeSuffix}.csv`, transactionColumns, transactions),
    },
  ]

  const handleExport = (option) => {
    option.run()
    setOpen(false)
    showToast(`${option.title} exported as CSV`)
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 rounded-xl bg-iris px-4 py-2.5 text-sm font-semibold text-canvas transition hover:brightness-110"
      >
        <Download size={16} strokeWidth={2.4} />
        Export CSV
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            style={{ backgroundColor: 'rgb(var(--canvas) / 0.92)' }}
            className="glass absolute right-0 z-30 mt-2 w-72 origin-top-right rounded-2xl p-2"
          >
            {exportOptions.map((option) => (
              <button
                key={option.title}
                type="button"
                role="menuitem"
                disabled={option.disabled}
                onClick={() => handleExport(option)}
                className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-ink/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-iris/15 text-iris">
                  <option.icon size={16} />
                </span>
                <span>
                  <span className="block text-sm font-medium">{option.title}</span>
                  <span className="block text-xs text-mute">{option.detail}</span>
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
