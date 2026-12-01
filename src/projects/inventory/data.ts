import { DEMO_TODAY } from '../demoDate'

export interface Batch {
  code: string
  units: number
  /** Expiry date as YYYY-MM-DD. */
  expires: string
}

export interface ProductRow {
  name: string
  /** Short name used in the footer. */
  short: string
  note: string
  /** Below its reorder level. */
  low?: boolean
  batches: Batch[]
}

export const PRODUCTS: ProductRow[] = [
  {
    name: 'Paracetamol 500 mg',
    short: 'Paracetamol',
    note: '448 packs in 2 batches',
    batches: [
      { code: 'PCM-2311', units: 148, expires: '2026-06-27' },
      { code: 'PCM-2404', units: 300, expires: '2027-04-30' },
    ],
  },
  {
    name: 'Oral rehydration salts',
    short: 'Oral rehydration salts',
    note: '40 sachets',
    batches: [{ code: 'ORS-2312', units: 40, expires: '2026-07-11' }],
  },
  {
    name: 'Cetirizine 10 mg',
    short: 'Cetirizine',
    note: '64 packs',
    batches: [{ code: 'CTZ-2402', units: 64, expires: '2026-12-18' }],
  },
  {
    name: 'Vitamin C 500 mg',
    short: 'Vitamin C',
    note: '210 tubs',
    batches: [{ code: 'VTC-2401', units: 210, expires: '2027-01-22' }],
  },
  {
    name: 'Salbutamol inhaler',
    short: 'Salbutamol',
    note: '9 left, reorder at 15',
    low: true,
    batches: [{ code: 'SNS-2403', units: 9, expires: '2027-02-10' }],
  },
  {
    name: 'Amoxicillin 500 mg',
    short: 'Amoxicillin',
    note: '12 left, reorder at 20',
    low: true,
    batches: [{ code: 'AMX-2405', units: 12, expires: '2027-03-05' }],
  },
]

/** Days the runway shows, from today at the left edge. */
export const SPAN_DAYS = 400
/** Batches expiring within this many days are sold first. */
export const SELL_FIRST_DAYS = 30
/** Batches expiring within this many days are coming up soon. */
export const SOON_DAYS = 90
/** Each jump moves the runway on this many days, up to MAX_OFFSET. */
export const JUMP_DAYS = 30
export const MAX_OFFSET = 300

const DAY_MS = 86_400_000
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** The demo's today at midnight, so day counts are whole numbers. */
const START = new Date(DEMO_TODAY.getFullYear(), DEMO_TODAY.getMonth(), DEMO_TODAY.getDate())

function parseDay(iso: string): Date {
  const [y = 0, m = 1, d = 1] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

const daysBetween = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / DAY_MS)

export const formatDay = (d: Date) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`

export type Zone = 'gone' | 'now' | 'soon' | 'later'

export const ZONE_LABEL: Record<Zone, string> = {
  gone: 'Expired',
  now: 'Sell first',
  soon: 'Next 90 days',
  later: 'Later',
}

export interface PlacedBatch extends Batch {
  daysLeft: number
  zone: Zone
  /** Distance from today, as a share of the runway's width (0 to 100). */
  left: number
  expiresLabel: string
  /** Order the batch arrives in when the runway first appears. */
  order: number
}

export interface MonthMark {
  key: string
  label: string
  left: number
}

export interface RunwayView {
  now: Date
  range: string
  todayLabel: string
  rows: { product: ProductRow; batches: PlacedBatch[] }[]
  months: MonthMark[]
  sellFirst: { batches: number; units: number }
  expired: number
}

const pct = (days: number) => (days / SPAN_DAYS) * 100

function zoneFor(daysLeft: number): Zone {
  if (daysLeft < 0) return 'gone'
  if (daysLeft <= SELL_FIRST_DAYS) return 'now'
  if (daysLeft <= SOON_DAYS) return 'soon'
  return 'later'
}

/** The runway as it looks `offset` days after the demo's today. */
export function runwayAt(offset: number): RunwayView {
  const now = addDays(START, offset)
  let order = 0
  const rows = PRODUCTS.map((product) => ({
    product,
    batches: product.batches.map((b): PlacedBatch => {
      const expiry = parseDay(b.expires)
      const daysLeft = daysBetween(now, expiry)
      return {
        ...b,
        daysLeft,
        zone: zoneFor(daysLeft),
        left: Math.max(pct(daysLeft), 0),
        expiresLabel: formatDay(expiry),
        order: order++,
      }
    }),
  }))

  const months: MonthMark[] = []
  for (let m = 1; m <= 13; m++) {
    const first = new Date(now.getFullYear(), now.getMonth() + m, 1)
    const x = daysBetween(now, first)
    if (x > SPAN_DAYS) break
    const name = MONTHS[first.getMonth()] ?? ''
    months.push({
      key: `${first.getFullYear()}-${first.getMonth()}`,
      label: first.getMonth() === 0 ? `${name} ${first.getFullYear()}` : name,
      left: pct(x),
    })
  }

  const all = rows.flatMap((r) => r.batches)
  const first = all.filter((b) => b.zone === 'now')
  return {
    now,
    range: `${formatDay(now)} to ${formatDay(addDays(now, SPAN_DAYS))}`,
    todayLabel: offset ? formatDay(now) : 'Today',
    rows,
    months,
    sellFirst: { batches: first.length, units: first.reduce((sum, b) => sum + b.units, 0) },
    expired: all.filter((b) => b.zone === 'gone').length,
  }
}

export const BATCH_COUNT = PRODUCTS.reduce((n, p) => n + p.batches.length, 0)

/** Products below reorder level, in alphabetical order, as the footer names them. */
export const LOW_PRODUCTS = PRODUCTS.filter((p) => p.low)
  .map((p) => p.short)
  .sort((a, b) => a.localeCompare(b))

/** Width of a batch pill, growing with its quantity. */
export const pillWidth = (units: number) => Math.round(70 + Math.sqrt(units) * 5)
