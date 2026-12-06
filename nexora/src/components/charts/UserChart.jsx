import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useChartColors } from '../../hooks/useChartColors'
import { formatCompact, formatNumber } from '../../utils/format'
import ChartTooltip from './ChartTooltip'

const seriesNames = { newUsers: 'New signups', activeUsers: 'Active users' }

export default function UserChart({ series, height = 220, showAxes = false }) {
  const colors = useChartColors()

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={series} margin={{ top: 8, right: showAxes ? 4 : 0, bottom: 0, left: showAxes ? 0 : -8 }}>
          <CartesianGrid vertical={false} stroke={colors.grid} strokeDasharray="4 6" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: colors.axis, fontSize: 12 }}
            minTickGap={showAxes ? 32 : 24}
            tickMargin={10}
          />
          <YAxis
            yAxisId="signups"
            hide={!showAxes}
            tickLine={false}
            axisLine={false}
            width={44}
            tick={{ fill: colors.mint, fontSize: 12 }}
            tickFormatter={formatCompact}
          />
          <YAxis
            yAxisId="active"
            orientation="right"
            hide={!showAxes}
            tickLine={false}
            axisLine={false}
            width={44}
            tick={{ fill: colors.iris, fontSize: 12 }}
            tickFormatter={formatCompact}
          />
          <Tooltip
            cursor={{ fill: colors.grid }}
            content={<ChartTooltip formatValue={formatNumber} />}
          />
          <Bar
            yAxisId="signups"
            dataKey="newUsers"
            name={seriesNames.newUsers}
            fill={colors.mint}
            fillOpacity={0.85}
            radius={[6, 6, 0, 0]}
            maxBarSize={22}
            animationDuration={700}
          />
          <Line
            yAxisId="active"
            type="monotone"
            dataKey="activeUsers"
            name={seriesNames.activeUsers}
            stroke={colors.iris}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: colors.iris, stroke: colors.surface, strokeWidth: 2 }}
            animationDuration={900}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
