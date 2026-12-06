import { motion } from 'framer-motion'
import { formatCurrency } from '../../utils/format'
import GlassCard, { CardHeader } from '../ui/GlassCard'

export default function BreakdownList({ title, description, items, color }) {
  return (
    <GlassCard className="p-6">
      <CardHeader title={title} description={description} />
      <ul className="mt-6 space-y-5">
        {items.map((item) => (
          <li key={item.name}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="font-medium">{item.name}</span>
              <span className="numeric text-mute">
                <span className="font-semibold text-ink">{formatCurrency(item.value)}</span> · {Math.round(item.share * 100)}%
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/[0.07]">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: color }}
                initial={{ width: 0 }}
                animate={{ width: `${item.share * 100}%` }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}
