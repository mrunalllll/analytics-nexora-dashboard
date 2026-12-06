import { formatMonth, formatShortDate, percentChange } from './format'
import { daysBetween, fromKey, getPreviousRange, toKey } from './dates'

export function sliceDays(metrics, start, end) {
  const startKey = toKey(start)
  const endKey = toKey(end)
  return metrics.filter((day) => day.key >= startKey && day.key <= endKey)
}

const sum = (days, field) => days.reduce((total, day) => total + day[field], 0)
const average = (days, field) => (days.length ? sum(days, field) / days.length : 0)

export function summarize(days) {
  const lastDay = days[days.length - 1]
  return {
    revenue: sum(days, 'revenue'),
    orders: sum(days, 'orders'),
    newUsers: sum(days, 'newUsers'),
    activeUsers: average(days, 'activeUsers'),
    totalUsers: lastDay ? lastDay.totalUsers : 0,
  }
}

function pickGranularity(dayCount) {
  if (dayCount <= 45) return 'day'
  if (dayCount <= 200) return 'week'
  return 'month'
}

function bucketCount(dayCount, granularity) {
  if (granularity === 'day') return dayCount
  if (granularity === 'week') return Math.ceil(dayCount / 7)
  return Math.max(1, Math.round(dayCount / 30))
}

function bucketLabel(firstDay, granularity) {
  return granularity === 'month' ? formatMonth(firstDay.date) : formatShortDate(firstDay.date)
}

export function toSeries(days, granularity = pickGranularity(days.length)) {
  const count = bucketCount(days.length, granularity)

  return Array.from({ length: count }, (_, index) => {
    const from = Math.floor((index * days.length) / count)
    const to = Math.floor(((index + 1) * days.length) / count)
    const group = days.slice(from, to)

    return {
      label: bucketLabel(group[0], granularity),
      revenue: sum(group, 'revenue'),
      orders: sum(group, 'orders'),
      newUsers: sum(group, 'newUsers'),
      activeUsers: Math.round(average(group, 'activeUsers')),
    }
  })
}

export function buildReport(metrics, range) {
  const current = sliceDays(metrics, range.start, range.end)
  const previousRange = getPreviousRange(range)
  const previous = sliceDays(metrics, previousRange.start, previousRange.end)
  const hasFullComparison = previous.length === daysBetween(range.start, range.end)

  const totals = summarize(current)
  const previousTotals = summarize(previous)
  const compare = (field) => (hasFullComparison ? percentChange(totals[field], previousTotals[field]) : null)

  const granularity = pickGranularity(current.length)

  return {
    days: current,
    totals,
    previousTotals,
    changes: {
      revenue: compare('revenue'),
      orders: compare('orders'),
      newUsers: compare('newUsers'),
      activeUsers: compare('activeUsers'),
    },
    series: toSeries(current, granularity),
    previousSeries: hasFullComparison ? toSeries(previous, granularity) : [],
    granularity,
    dayCount: current.length,
  }
}

export const firstAvailableDate = (metrics) => fromKey(metrics[0].key)
