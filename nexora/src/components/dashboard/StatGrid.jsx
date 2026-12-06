import { Banknote, ShoppingBag, TrendingUp, Users } from 'lucide-react'
import { useChartColors } from '../../hooks/useChartColors'
import { useReport } from '../../hooks/useReport'
import { formatCurrency, formatNumber, formatPercent } from '../../utils/format'
import StatCard from './StatCard'

export default function StatGrid() {
  const { totals, changes, series, dayCount } = useReport()
  const colors = useChartColors()

  const comparisonCaption = `vs previous ${dayCount} days`
  const growth = changes.revenue

  const cards = [
    {
      id: 'revenue',
      label: 'Total revenue',
      icon: Banknote,
      value: totals.revenue,
      format: (value) => formatCurrency(Math.round(value)),
      change: changes.revenue,
      caption: comparisonCaption,
      dataKey: 'revenue',
      color: colors.iris,
    },
    {
      id: 'users',
      label: 'Total users',
      icon: Users,
      value: totals.totalUsers,
      format: (value) => formatNumber(Math.round(value)),
      change: changes.newUsers,
      caption: `${formatNumber(totals.newUsers)} new signups in this period`,
      dataKey: 'newUsers',
      color: colors.mint,
    },
    {
      id: 'orders',
      label: 'Total orders',
      icon: ShoppingBag,
      value: totals.orders,
      format: (value) => formatNumber(Math.round(value)),
      change: changes.orders,
      caption: comparisonCaption,
      dataKey: 'orders',
      color: colors.apricot,
    },
    {
      id: 'growth',
      label: 'Revenue growth',
      icon: TrendingUp,
      value: growth ?? 0,
      format: (value) => (growth === null ? '–' : formatPercent(value)),
      change: null,
      caption: growth === null ? 'Not enough earlier data to compare' : comparisonCaption,
      dataKey: 'revenue',
      color: colors.rose,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <StatCard key={card.id} index={index} series={series} {...card} />
      ))}
    </div>
  )
}
