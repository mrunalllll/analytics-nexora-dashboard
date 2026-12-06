export default function ChartTooltip({ active, payload, label, formatValue }) {
  if (!active || !payload?.length) return null

  return (
    <div
      className="glass min-w-[10rem] rounded-xl px-3.5 py-3 text-sm"
      style={{ backgroundColor: 'rgb(var(--canvas) / 0.9)' }}
    >
      {label && <p className="mb-2 font-medium">{label}</p>}
      <ul className="space-y-1.5">
        {payload.map((entry) => (
          <li key={entry.dataKey} className="flex items-center justify-between gap-5">
            <span className="flex items-center gap-2 text-mute">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color ?? entry.payload?.fill }} />
              {entry.name}
              {entry.dataKey === 'previous' && entry.payload.previousLabel && (
                <span className="text-xs opacity-70">({entry.payload.previousLabel})</span>
              )}
            </span>
            <span className="numeric font-semibold">{formatValue(entry.value, entry.dataKey)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
