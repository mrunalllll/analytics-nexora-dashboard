import { TrendingDown, TrendingUp } from 'lucide-react'
import { formatPercent } from '../../utils/format'

export default function DeltaBadge({ value }) {
  if (value === null) {
    return <span className="text-xs text-mute">No comparison</span>
  }

  const positive = value >= 0
  const Icon = positive ? TrendingUp : TrendingDown

  return (
    <span
      className={`numeric inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
        positive ? 'bg-mint/15 text-mint' : 'bg-rose/15 text-rose'
      }`}
    >
      <Icon size={12} strokeWidth={2.4} />
      {formatPercent(value)}
    </span>
  )
}
