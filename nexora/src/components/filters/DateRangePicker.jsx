import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Check, ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { dailyMetrics } from '../../data/dailyMetrics'
import { useClickOutside } from '../../hooks/useClickOutside'
import { createCustomRange, createPresetRange, fromKey, rangePresets, startOfDay, toKey } from '../../utils/dates'
import { formatLongDate, formatShortDate } from '../../utils/format'

const earliestKey = dailyMetrics[0].key
const latestKey = toKey(startOfDay(new Date()))

export default function DateRangePicker() {
  const { range, setRange } = useApp()
  const [open, setOpen] = useState(false)
  const [customStart, setCustomStart] = useState(toKey(range.start))
  const [customEnd, setCustomEnd] = useState(toKey(range.end))
  const containerRef = useRef(null)

  useClickOutside(containerRef, () => setOpen(false), open)

  const customIsValid = customStart && customEnd && customStart <= customEnd

  const choosePreset = (presetId) => {
    setRange(createPresetRange(presetId))
    setOpen(false)
  }

  const applyCustomRange = () => {
    setRange(createCustomRange(fromKey(customStart), fromKey(customEnd)))
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="glass flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm transition hover:bg-ink/5"
      >
        <CalendarDays size={16} className="text-iris" />
        <span className="font-medium">{range.label}</span>
        <span className="numeric hidden text-mute md:inline">
          {formatShortDate(range.start)} – {formatLongDate(range.end)}
        </span>
        <ChevronDown size={15} className={`text-mute transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Choose a date range"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            style={{ backgroundColor: 'rgb(var(--canvas) / 0.92)' }}
            className="glass absolute right-0 z-30 mt-2 w-72 origin-top-right rounded-2xl p-2"
          >
            <ul>
              {rangePresets.map((preset) => (
                <li key={preset.id}>
                  <button
                    type="button"
                    onClick={() => choosePreset(preset.id)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition hover:bg-ink/[0.06]"
                  >
                    {preset.label}
                    {range.preset === preset.id && <Check size={16} className="text-iris" />}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-2 border-t border-line/10 p-3">
              <p className="text-sm font-medium">Custom range</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <label className="text-xs text-mute">
                  From
                  <input
                    type="date"
                    value={customStart}
                    min={earliestKey}
                    max={latestKey}
                    onChange={(event) => setCustomStart(event.target.value)}
                    className="field mt-1 px-2.5 py-2"
                  />
                </label>
                <label className="text-xs text-mute">
                  To
                  <input
                    type="date"
                    value={customEnd}
                    min={earliestKey}
                    max={latestKey}
                    onChange={(event) => setCustomEnd(event.target.value)}
                    className="field mt-1 px-2.5 py-2"
                  />
                </label>
              </div>
              {!customIsValid && <p className="mt-2 text-xs text-rose">Pick a start date that comes before the end date.</p>}
              <button
                type="button"
                disabled={!customIsValid}
                onClick={applyCustomRange}
                className="mt-3 w-full rounded-xl bg-iris px-3 py-2.5 text-sm font-semibold text-canvas transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Apply range
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
