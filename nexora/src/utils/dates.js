const DAY = 24 * 60 * 60 * 1000

export const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

export const toKey = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export const fromKey = (key) => {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export const addDays = (date, amount) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount)

export const daysBetween = (start, end) => Math.round((startOfDay(end) - startOfDay(start)) / DAY) + 1

export const rangePresets = [
  { id: '7d', label: 'Last 7 days', days: 7 },
  { id: '30d', label: 'Last 30 days', days: 30 },
  { id: '90d', label: 'Last 90 days', days: 90 },
  { id: '12m', label: 'Last 12 months', days: 365 },
]

export function createPresetRange(presetId, today = startOfDay(new Date())) {
  const preset = rangePresets.find((item) => item.id === presetId) ?? rangePresets[1]
  return {
    preset: preset.id,
    label: preset.label,
    start: addDays(today, -(preset.days - 1)),
    end: today,
  }
}

export function createCustomRange(start, end) {
  return { preset: 'custom', label: 'Custom range', start, end }
}

export function getPreviousRange(range) {
  const length = daysBetween(range.start, range.end)
  return {
    start: addDays(range.start, -length),
    end: addDays(range.start, -1),
  }
}
