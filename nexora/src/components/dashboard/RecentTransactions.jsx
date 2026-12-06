import { useApp } from '../../context/AppContext'
import { useTransactions } from '../../hooks/useTransactions'
import GlassCard, { CardHeader } from '../ui/GlassCard'
import TransactionsTable from './TransactionsTable'

export default function RecentTransactions() {
  const { navigate, setSearch } = useApp()
  const rows = useTransactions()

  return (
    <GlassCard className="py-6">
      <div className="px-6 pb-5">
        <CardHeader
          title="Recent transactions"
          description={`${rows.length} in this period`}
          action={
            <button
              type="button"
              onClick={() => navigate('transactions')}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-iris transition hover:bg-iris/10"
            >
              View all
            </button>
          }
        />
      </div>
      <TransactionsTable rows={rows.slice(0, 6)} onClearSearch={() => setSearch('')} />
    </GlassCard>
  )
}
