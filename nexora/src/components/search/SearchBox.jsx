import { CornerDownLeft, Receipt, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { pages, useApp } from '../../context/AppContext'
import { transactions } from '../../data/transactions'
import { useClickOutside } from '../../hooks/useClickOutside'
import { matchesQuery } from '../../hooks/useTransactions'
import { createPresetRange } from '../../utils/dates'
import { formatPreciseCurrency } from '../../utils/format'
import Avatar from '../ui/Avatar'

const pageLabels = {
  overview: 'Overview',
  analytics: 'Analytics',
  transactions: 'Transactions',
  settings: 'Settings',
}

export default function SearchBox() {
  const { search, setSearch, navigate, setRange } = useApp()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const inputRef = useRef(null)

  useClickOutside(containerRef, () => setOpen(false), open)

  useEffect(() => {
    const focusOnSlash = (event) => {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      if (event.key === '/' && !typing) {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    document.addEventListener('keydown', focusOnSlash)
    return () => document.removeEventListener('keydown', focusOnSlash)
  }, [])

  const query = search.trim().toLowerCase()

  const pageMatches = useMemo(
    () => (query ? pages.filter((id) => pageLabels[id].toLowerCase().includes(query)) : []),
    [query],
  )

  const transactionMatches = useMemo(
    () => (query ? transactions.filter((item) => matchesQuery(item, query)).slice(0, 4) : []),
    [query],
  )

  const hasResults = pageMatches.length > 0 || transactionMatches.length > 0

  const openPage = (id) => {
    navigate(id)
    setOpen(false)
  }

  const openTransaction = (transaction) => {
    setRange(createPresetRange('12m'))
    setSearch(transaction.id)
    navigate('transactions')
    setOpen(false)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && query) {
      navigate('transactions')
      setOpen(false)
    }
    if (event.key === 'Escape') inputRef.current?.blur()
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
      <input
        ref={inputRef}
        type="search"
        value={search}
        placeholder="Search customers, products or IDs"
        aria-label="Search"
        onChange={(event) => {
          setSearch(event.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        className="field glass rounded-xl py-2.5 pl-10 pr-10 [&::-webkit-search-cancel-button]:hidden"
      />
      {search ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setSearch('')
            inputRef.current?.focus()
          }}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-mute hover:text-ink"
        >
          <X size={15} />
        </button>
      ) : (
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-line/15 px-1.5 text-xs text-mute sm:block">
          /
        </kbd>
      )}

      {open && query && (
        <div
          className="glass absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl p-2"
          style={{ backgroundColor: 'rgb(var(--canvas) / 0.94)' }}
        >
          {!hasResults && <p className="px-3 py-4 text-sm text-mute">No matches for "{search}". Check the spelling or try a company name.</p>}

          {pageMatches.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => openPage(id)}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm hover:bg-ink/[0.06]"
            >
              Go to {pageLabels[id]}
              <CornerDownLeft size={14} className="text-mute" />
            </button>
          ))}

          {transactionMatches.map((transaction) => (
            <button
              key={transaction.id}
              type="button"
              onClick={() => openTransaction(transaction)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-ink/[0.06]"
            >
              <Avatar name={transaction.customer} size={30} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{transaction.customer}</span>
                <span className="numeric block truncate text-xs text-mute">
                  {transaction.id} · {transaction.product}
                </span>
              </span>
              <span className="numeric text-sm">{formatPreciseCurrency(transaction.amount)}</span>
            </button>
          ))}

          {transactionMatches.length > 0 && (
            <button
              type="button"
              onClick={() => {
                navigate('transactions')
                setOpen(false)
              }}
              className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-iris hover:bg-iris/10"
            >
              <Receipt size={15} />
              See all matching transactions
            </button>
          )}
        </div>
      )}
    </div>
  )
}
