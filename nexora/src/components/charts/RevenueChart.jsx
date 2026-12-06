import { useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useChartColors } from '../../hooks/useChartColors'
import { formatCompact, formatCompactCurrency, formatCurrency, formatNumber } from '../../utils/format'
import GlassCard, { CardHeader } from '../ui/GlassCard'
import Segmented from '../ui/Segmented'
import Toggle from '../ui/Toggle'
import ChartTooltip from './ChartTooltip'

const metricOptions = [
  { value: 'revenue', label: 'Revenue' },
  { value: 'orders', label: 'Orders' },
]

const metricFormats = {
  revenue: { axis: formatCompactCurrency, full: formatCurrency, name: 'Revenue' },
  orders: { axis: formatCompact, full: formatNumber, name: 'Orders' },
}

const granularityText = { day: 'day', week: 'week', month: 'month' }

export default function RevenueChart({ series, previousSeries, granularity }) {
  const colors = useChartColors()
  const [metric, setMetric] = useState('revenue')
  const [comparePrevious, setComparePrevious] = useState(true)

  const canCompare = previousSeries.length > 0
  const showPrevious = comparePrevious && canCompare
  const format = metricFormats[metric]

  const data = useMemo(
    () =>
      series.map((point, index) => ({
        label: point.label,
        value: point[metric],
        previous: previousSeries[index]?.[metric],
        previousLabel: previousSeries[index]?.label,
      })),
    [series, previousSeries, metric],
  )

  return (
    <GlassCard className="p-6">
      <CardHeader
        title="Revenue performance"
        description={`${format.name} by ${granularityText[granularity]}`}
        action={
          <div className="flex flex-wrap items-center gap-4">
            <label className={`flex items-center gap-2.5 text-sm ${canCompare ? 'text-mute' : 'text-mute/50'}`}>
              Previous period
              <Toggle
                checked={showPrevious}
                onChange={setComparePrevious}
                label="Compare with the previous period"
              />
            </label>
            <Segmented label="Metric" options={metricOptions} value={metric} onChange={setMetric} />
          </div>
        }
      />

      <div className="mt-6 h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colors.iris} stopOpacity={0.38} />
                <stop offset="100%" stopColor={colors.iris} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={colors.grid} strokeDasharray="4 6" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: colors.axis, fontSize: 12 }}
              minTickGap={32}
              tickMargin={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={54}
              tick={{ fill: colors.axis, fontSize: 12 }}
              tickFormatter={format.axis}
            />
            <Tooltip
              cursor={{ stroke: colors.muted, strokeDasharray: '4 4' }}
              content={<ChartTooltip formatValue={format.full} />}
            />
            {showPrevious && (
              <Area
                type="monotone"
                dataKey="previous"
                name="Previous period"
                stroke={colors.muted}
                strokeWidth={1.75}
                strokeDasharray="5 5"
                fill="none"
                dot={false}
                activeDot={{ r: 4, fill: colors.muted, stroke: colors.surface, strokeWidth: 2 }}
              />
            )}
            <Area
              type="monotone"
              dataKey="value"
              name={format.name}
              stroke={colors.iris}
              strokeWidth={2.5}
              fill="url(#revenue-fill)"
              dot={false}
              activeDot={{ r: 5.5, fill: colors.iris, stroke: colors.surface, strokeWidth: 2.5 }}
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
