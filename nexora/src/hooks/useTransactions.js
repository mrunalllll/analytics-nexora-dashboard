import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { transactions } from '../data/transactions'
import { startOfDay, toKey } from '../utils/dates'

export function matchesQuery(transaction, query) {
  const text = query.trim().toLowerCase()
  if (!text) return true
  return [transaction.id, transaction.customer, transaction.company, transaction.product, transaction.email]
    .join(' ')
    .toLowerCase()
    .includes(text)
}

export function useTransactions({ status = 'all', respectRange = true } = {}) {
  const { range, search } = useApp()

  return useMemo(() => {
    const startKey = toKey(range.start)
    const endKey = toKey(range.end)

    return transactions.filter((transaction) => {
      const dayKey = toKey(startOfDay(transaction.occurredAt))
      if (respectRange && (dayKey < startKey || dayKey > endKey)) return false
      if (status !== 'all' && transaction.status !== status) return false
      return matchesQuery(transaction, search)
    })
  }, [range, search, status, respectRange])
}
