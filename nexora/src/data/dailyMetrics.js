import { addDays, startOfDay, toKey } from '../utils/dates'
import { createRandom } from './random'

const SAMPLE_SEED = 117
const HISTORY_DAYS = 730
const STARTING_USERS = 11800
const weekdayWeight = [0.74, 1.06, 1.12, 1.1, 1.07, 0.97, 0.8]

function pickCampaignDays(random) {
  const days = new Set()
  for (let campaign = 0; campaign < 14; campaign += 1) {
    const start = Math.floor(random() * (HISTORY_DAYS - 4))
    for (let offset = 0; offset < 3; offset += 1) days.add(start + offset)
  }
  // A recent campaign keeps the default 30-day view on a healthy trend.
  for (let offset = 0; offset < 4; offset += 1) days.add(HISTORY_DAYS - 15 + offset)
  return days
}

export function buildDailyMetrics(today = startOfDay(new Date()), seed = SAMPLE_SEED) {
  const random = createRandom(seed)
  const campaignDays = pickCampaignDays(random)
  const firstDay = addDays(today, -(HISTORY_DAYS - 1))
  let totalUsers = STARTING_USERS

  return Array.from({ length: HISTORY_DAYS }, (_, index) => {
    const date = addDays(firstDay, index)
    const progress = index / HISTORY_DAYS
    const weekday = weekdayWeight[date.getDay()]
    const campaignBoost = campaignDays.has(index) ? 1.3 : 1
    const noise = () => 0.92 + random() * 0.16

    const orders = Math.round(46 * (1 + progress * 0.9) * weekday * campaignBoost * noise())
    const averageOrderValue = (74 + progress * 22) * noise()
    const newUsers = Math.round(58 * (1 + progress * 0.6) * weekday * campaignBoost * noise())
    totalUsers += newUsers
    const activeUsers = Math.round(totalUsers * (0.115 + Math.sin(index / 9) * 0.012) * (0.9 + weekday * 0.1) * noise())

    return {
      key: toKey(date),
      date,
      revenue: Math.round(orders * averageOrderValue),
      orders,
      newUsers,
      activeUsers,
      totalUsers,
    }
  })
}

export const dailyMetrics = buildDailyMetrics()
