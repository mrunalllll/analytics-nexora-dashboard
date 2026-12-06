import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useChartColors } from '../../hooks/useChartColors'
import { formatCurrency } from '../../utils/format'
import ChartTooltip from './ChartTooltip'

export default function ShareDonut({ items, centerLabel, centerValue }) {
  const colors = useChartColors()
  const palette = [colors.iris, colors.mint, colors.apricot, colors.rose, colors.axis]
  const slices = items.map((item, index) => ({ ...item, fill: palette[index % palette.length] }))

  return (
    <div className="relative mx-auto h-[220px] w-[220px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={<ChartTooltip formatValue={formatCurrency} />} />
          <Pie
            data={slices}
            dataKey="value"
            nameKey="name"
            innerRadius={68}
            outerRadius={98}
            paddingAngle={3}
            cornerRadius={7}
            stroke="none"
            animationDuration={800}
          >
            {slices.map((slice) => (
              <Cell key={slice.name} fill={slice.fill} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
        <p className="font-display text-2xl font-semibold">{centerValue}</p>
        <p className="text-xs text-mute">{centerLabel}</p>
      </div>
    </div>
  )
}

export function usePalette() {
  const colors = useChartColors()
  return [colors.iris, colors.mint, colors.apricot, colors.rose, colors.axis]
}
