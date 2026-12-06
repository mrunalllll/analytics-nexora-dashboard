import { motion } from 'framer-motion'
import { useId } from 'react'

export default function Segmented({ options, value, onChange, label }) {
  const groupId = useId()

  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-xl bg-ink/[0.05] p-1">
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              active ? 'text-ink' : 'text-mute hover:text-ink'
            }`}
          >
            {active && (
              <motion.span
                layoutId={groupId}
                transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                className="absolute inset-0 rounded-lg bg-ink/10 shadow-sm"
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
