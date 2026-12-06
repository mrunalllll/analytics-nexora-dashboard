import { AlertCircle, CreditCard, FileDown, RotateCcw, TrendingUp, UserPlus } from 'lucide-react'
import { activityFeed } from '../../data/activity'
import { timeAgo } from '../../utils/format'
import GlassCard, { CardHeader } from '../ui/GlassCard'

const activityStyles = {
  payment: { icon: CreditCard, tone: 'bg-mint/15 text-mint' },
  signup: { icon: UserPlus, tone: 'bg-iris/15 text-iris' },
  upgrade: { icon: TrendingUp, tone: 'bg-iris/15 text-iris' },
  failed: { icon: AlertCircle, tone: 'bg-rose/15 text-rose' },
  export: { icon: FileDown, tone: 'bg-ink/10 text-mute' },
  refund: { icon: RotateCcw, tone: 'bg-apricot/15 text-apricot' },
}

export default function ActivityFeed() {
  return (
    <GlassCard className="p-6">
      <CardHeader title="Recent activity" description="What happened in your workspace today" />

      <ol className="relative mt-6 space-y-5">
        <span aria-hidden="true" className="absolute bottom-2 left-[17px] top-2 w-px bg-line/10" />
        {activityFeed.map((item) => {
          const { icon: Icon, tone } = activityStyles[item.type]
          return (
            <li key={item.id} className="relative flex gap-3.5">
              <span className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full ${tone}`}>
                <Icon size={16} />
              </span>
              <div className="min-w-0 pt-0.5">
                <p className="text-sm font-medium leading-snug">{item.title}</p>
                <p className="mt-0.5 text-xs text-mute">{item.detail}</p>
                <p className="mt-1 text-xs text-mute/80">{timeAgo(item.minutesAgo)}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </GlassCard>
  )
}
