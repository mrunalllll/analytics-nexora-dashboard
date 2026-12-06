import { useReport } from '../../hooks/useReport'
import { formatCompact, formatNumber } from '../../utils/format'
import UserChart from '../charts/UserChart'
import DeltaBadge from '../ui/DeltaBadge'
import GlassCard, { CardHeader } from '../ui/GlassCard'
import { useChartColors } from '../../hooks/useChartColors'

function Summary({ label, value, change, color }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-sm text-mute">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
        {label}
      </p>
      <p className="numeric mt-1 font-display text-2xl font-semibold">{value}</p>
      <div className="mt-1.5">
        <DeltaBadge value={change} />
      </div>
    </div>
  )
}

export default function UserAnalyticsCard() {
  const { series, totals, changes } = useReport()
  const colors = useChartColors()

  return (
    <GlassCard className="flex flex-col p-6">
      <CardHeader title="User analytics" description="Signups and daily active users" />

      <div className="mt-5 grid grid-cols-2 gap-4">
        <Summary label="Active users" value={formatCompact(totals.activeUsers)} change={changes.activeUsers} color={colors.iris} />
        <Summary label="New signups" value={formatNumber(totals.newUsers)} change={changes.newUsers} color={colors.mint} />
      </div>

      <div className="mt-6 flex-1">
        <UserChart series={series} height={220} />
      </div>
    </GlassCard>
  )
}
