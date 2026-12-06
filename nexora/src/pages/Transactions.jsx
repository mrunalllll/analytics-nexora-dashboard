import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import TransactionsTable from '../components/dashboard/TransactionsTable'
import GlassCard from '../components/ui/GlassCard'
import PageHeader from '../components/ui/PageHeader'
import Segmented from '../components/ui/Segmented'
import { useApp } from '../context/AppContext'
import { useTransactions } from '../hooks/useTransactions'

const statusOptions = [
  { value: 'all', label: 'All' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
  { value: 'failed', label: 'Failed' },
  { value: 'refunded', label: 'Refunded' },
]

const PAGE_SIZE = 10

export default function Transactions() {
  const { search, setSearch, range } = useApp()
  const [status, setStatus] = useState('all')
  const [pageIndex, setPageIndex] = useState(0)
  const rows = useTransactions({ status })

  useEffect(() => setPageIndex(0), [status, search, range])

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const firstRow = pageIndex * PAGE_SIZE
  const visibleRows = rows.slice(firstRow, firstRow + PAGE_SIZE)

  return (
    <div className="space-y-6">
      <PageHeader title="Transactions" description="Every payment in the selected period. Use the search bar to find a customer or ID." />

      <GlassCard className="py-6">
        <div className="overflow-x-auto px-6 pb-5">
          <Segmented label="Filter by status" options={statusOptions} value={status} onChange={setStatus} />
        </div>

        <TransactionsTable rows={visibleRows} onClearSearch={() => setSearch('')} />

        {rows.length > 0 && (
          <div className="flex items-center justify-between border-t border-line/[0.07] px-6 pt-5 text-sm">
            <p className="numeric text-mute">
              Showing {firstRow + 1}–{Math.min(firstRow + PAGE_SIZE, rows.length)} of {rows.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous page"
                disabled={pageIndex === 0}
                onClick={() => setPageIndex((value) => value - 1)}
                className="grid h-9 w-9 place-items-center rounded-lg bg-ink/[0.06] transition hover:bg-ink/10 disabled:opacity-35"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="numeric min-w-[4.5rem] text-center text-mute">
                {pageIndex + 1} / {pageCount}
              </span>
              <button
                type="button"
                aria-label="Next page"
                disabled={pageIndex >= pageCount - 1}
                onClick={() => setPageIndex((value) => value + 1)}
                className="grid h-9 w-9 place-items-center rounded-lg bg-ink/[0.06] transition hover:bg-ink/10 disabled:opacity-35"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  )
}
