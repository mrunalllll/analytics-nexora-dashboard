import { SearchX } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatLongDate, formatPreciseCurrency, formatTime } from '../../utils/format'
import Avatar from '../ui/Avatar'
import EmptyState from '../ui/EmptyState'
import StatusBadge from '../ui/StatusBadge'

export default function TransactionsTable({ rows, onClearSearch }) {
  const { profile, search } = useApp()
  const rowPadding = profile.compactTables ? 'py-2.5' : 'py-4'

  if (rows.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="No transactions found"
        description={
          search
            ? `Nothing matches "${search}" in this date range. Try another name or transaction ID.`
            : 'There are no transactions in this date range. Try a longer range.'
        }
        action={
          search && (
            <button type="button" onClick={onClearSearch} className="rounded-xl bg-ink/10 px-4 py-2 text-sm font-medium hover:bg-ink/15">
              Clear search
            </button>
          )
        }
      />
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="text-mute">
            <th className="px-6 pb-3 font-medium">Customer</th>
            <th className="px-3 pb-3 font-medium">Product</th>
            <th className="px-3 pb-3 font-medium">Date</th>
            <th className="px-3 pb-3 text-right font-medium">Amount</th>
            <th className="px-6 pb-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((transaction) => (
            <tr key={transaction.id} className="border-t border-line/[0.07] transition-colors hover:bg-ink/[0.03]">
              <td className={`px-6 ${rowPadding}`}>
                <div className="flex items-center gap-3">
                  <Avatar name={transaction.customer} size={34} />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{transaction.customer}</p>
                    <p className="truncate text-xs text-mute">{transaction.company}</p>
                  </div>
                </div>
              </td>
              <td className={`px-3 ${rowPadding}`}>
                <p>{transaction.product}</p>
                <p className="numeric text-xs text-mute">
                  {transaction.id} · {transaction.method}
                </p>
              </td>
              <td className={`numeric whitespace-nowrap px-3 ${rowPadding}`}>
                <p>{formatLongDate(transaction.occurredAt)}</p>
                <p className="text-xs text-mute">{formatTime(transaction.occurredAt)}</p>
              </td>
              <td className={`numeric px-3 text-right font-semibold ${rowPadding}`}>
                {formatPreciseCurrency(transaction.amount)}
              </td>
              <td className={`px-6 ${rowPadding}`}>
                <StatusBadge status={transaction.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
