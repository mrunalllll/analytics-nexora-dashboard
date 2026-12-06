import { addDays, startOfDay } from '../utils/dates'
import { createRandom } from './random'

const customers = [
  ['Priya Raman', 'Lumen Labs'],
  ['Daniel Okoye', 'Harbor & Pine'],
  ['Sofia Lindqvist', 'Northwind Studio'],
  ['Marcus Bell', 'Brightside Health'],
  ['Hana Watanabe', 'Kintsugi Goods'],
  ['Lucas Ferreira', 'Orbit Freight'],
  ['Amelia Hart', 'Fernwood Coffee'],
  ['Tomás Herrera', 'Altamira Travel'],
  ['Zainab Malik', 'Cedar & Co'],
  ['Oliver Grant', 'Paperkite'],
  ['Elena Petrova', 'Quill Analytics'],
  ['Noah Whitfield', 'Stackhouse'],
  ['Mei Lin Zhou', 'Tidepool Games'],
  ['Rafael Duarte', 'Vela Mobility'],
  ['Chloe Martin', 'Opal Skincare'],
  ['Kwame Boateng', 'Savanna Foods'],
  ['Isla McKenzie', 'Bramble Books'],
  ['Arjun Nair', 'Meridian Pay'],
]

const products = [
  { name: 'Pro plan, annual', amount: 1188 },
  { name: 'Team plan, 10 seats', amount: 790 },
  { name: 'Starter plan, monthly', amount: 29 },
  { name: 'Enterprise onboarding', amount: 4800 },
  { name: 'Advanced exports add-on', amount: 149 },
  { name: 'Pro plan, monthly', amount: 119 },
  { name: 'Priority support', amount: 349 },
]

const methods = ['Visa 4242', 'Mastercard 8814', 'Amex 1009', 'Visa 7731', 'Bank transfer']

function pickStatus(roll) {
  if (roll < 0.74) return 'completed'
  if (roll < 0.87) return 'pending'
  if (roll < 0.95) return 'failed'
  return 'refunded'
}

export function buildTransactions(today = startOfDay(new Date())) {
  const random = createRandom(7741)
  const pick = (list) => list[Math.floor(random() * list.length)]

  const daysAgo = Array.from({ length: 120 }, () => Math.floor(random() ** 2 * 365)).sort((a, b) => a - b)

  return daysAgo.map((offset, index) => {
    const [name, company] = pick(customers)
    const product = pick(products)
    const occurredAt = addDays(today, -offset)
    occurredAt.setHours(8 + Math.floor(random() * 11), Math.floor(random() * 60))

    return {
      id: `NX-${48210 - index * 7}`,
      customer: name,
      company,
      email: `${name.split(' ')[0].toLowerCase()}@${company.toLowerCase().replace(/[^a-z]/g, '')}.com`,
      product: product.name,
      amount: product.amount,
      method: pick(methods),
      status: pickStatus(random()),
      occurredAt,
    }
  })
}

export const transactions = buildTransactions().sort((a, b) => b.occurredAt - a.occurredAt)
