import { motion } from 'framer-motion'
import AnimatedNumber from '../ui/AnimatedNumber'
import DeltaBadge from '../ui/DeltaBadge'
import GlassCard from '../ui/GlassCard'
import Sparkline from '../charts/Sparkline'

export default function StatCard({ id, label, icon: Icon, value, format, change, caption, series, dataKey, color, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard className="flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5 text-sm font-medium text-mute">
            <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ backgroundColor: `${color}22`, color }}>
              <Icon size={16} />
            </span>
            {label}
          </span>
          <DeltaBadge value={change} />
        </div>

        <p className="mt-5 font-display text-[2rem] font-semibold leading-none tracking-tight">
          <AnimatedNumber value={value} format={format} />
        </p>
        <p className="mb-3 mt-2 text-xs text-mute">{caption}</p>

        <div className="mt-auto">
          <Sparkline id={id} data={series} dataKey={dataKey} color={color} />
        </div>
      </GlassCard>
    </motion.div>
  )
}
