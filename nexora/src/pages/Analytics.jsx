import { useMemo } from 'react'
import BreakdownList from '../components/dashboard/BreakdownList'
import ShareDonut, { usePalette } from '../components/charts/ShareDonut'
import UserChart from '../components/charts/UserChart'
import GlassCard, { CardHeader } from '../components/ui/GlassCard'
import PageHeader from '../components/ui/PageHeader'
import { useChartColors } from '../hooks/useChartColors'
import { useReport } from '../hooks/useReport'
import { channelShares, productShares, regionShares } from '../data/breakdowns'
import { formatCompactCurrency, formatCurrency } from '../utils/format'

const withRevenue = (shares, revenue) =>
  shares.map((item) => ({ ...item, value: Math.round(revenue * item.share) }))

export default function Analytics() {
  const { series, totals } = useReport()
  const colors = useChartColors()
  const palette = usePalette()

  const channels = useMemo(() => withRevenue(channelShares, totals.revenue), [totals.revenue])
  const regions = useMemo(() => withRevenue(regionShares, totals.revenue), [totals.revenue])
  const products = useMemo(() => withRevenue(productShares, totals.revenue), [totals.revenue])

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="See where customers come from, where they are and what they buy."
      />

      <div className="grid gap-4 xl:grid-cols-12">
        <GlassCard className="p-6 xl:col-span-8">
          <CardHeader
            title="Users over time"
            description="New signups on the left axis, active users on the right"
            action={
              <div className="flex items-center gap-4 text-sm text-mute">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.mint }} />
                  New signups
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors.iris }} />
                  Active users
                </span>
              </div>
            }
          />
          <div className="mt-6">
            <UserChart series={series} height={340} showAxes />
          </div>
        </GlassCard>

        <GlassCard className="p-6 xl:col-span-4">
          <CardHeader title="Revenue by channel" description="Where paying customers found you" />
          <div className="mt-4">
            <ShareDonut items={channels} centerValue={formatCompactCurrency(totals.revenue)} centerLabel="Total revenue" />
          </div>
          <ul className="mt-4 space-y-2.5">
            {channels.map((channel, index) => (
              <li key={channel.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: palette[index] }} />
                  {channel.name}
                </span>
                <span className="numeric text-mute">{formatCurrency(channel.value)}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <BreakdownList title="Top regions" description="Revenue by customer location" items={regions} color={colors.iris} />
        <BreakdownList title="Top products" description="Revenue by plan and add-on" items={products} color={colors.mint} />
      </div>
    </div>
  )
}
