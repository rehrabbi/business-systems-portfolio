import { DEMO_TODAY } from '../demoDate'

export type QuoteStatus = 'draft' | 'sent' | 'viewed' | 'accepted' | 'expired'

export interface FollowUp {
  /** What to do: Call, Send, Email, Book start, Re-quote. */
  action: string
  /** Days from the demo's today; negative is overdue. */
  day: number
  /** The line under it in this week's follow-ups. */
  note: string
}

export interface Quote {
  /** The book's own sequence; shown as Q-2026-0147. */
  no: number
  customer: string
  job: string
  /** Value before tax, or null while it is still a blank draft. */
  value: number | null
  status: QuoteStatus
  statusNote: string
  /** How often the customer opened the link; null until it is sent. */
  views: number | null
  viewNote: string
  followUp: FollowUp | null
  /** Shown under "None" when there is nothing to chase. */
  noFollowUp?: string
  /** A quote with options shows its lowest. */
  valueNote?: string
  /** Opened by the customer moments ago: its status ticks over from Sent to Viewed. */
  justViewed?: boolean
}

export const YEAR = 2026
export const OFFICE = 'Joy Tanaka'

export const STATUSES: { key: QuoteStatus; label: string }[] = [
  { key: 'draft', label: 'Draft' },
  { key: 'sent', label: 'Sent' },
  { key: 'viewed', label: 'Viewed' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'expired', label: 'Expired' },
]

export const STATUS_LABEL: Record<QuoteStatus, string> = {
  draft: 'Draft',
  sent: 'Sent',
  viewed: 'Viewed',
  accepted: 'Accepted',
  expired: 'Expired',
}

export const QUOTES: Quote[] = [
  {
    no: 152,
    customer: 'Tobias Wren',
    job: 'Gutter and fascia, 9 Fenwick Close',
    value: 4180,
    status: 'draft',
    statusNote: 'Started today',
    views: null,
    viewNote: '',
    followUp: { action: 'Send', day: 1, note: 'draft to check' },
  },
  {
    no: 151,
    customer: 'Esme Okonkwo',
    job: 'Re-point ridge caps, 31 Alder Rise',
    value: 1960,
    status: 'draft',
    statusNote: 'Started 12 Jun',
    views: null,
    viewNote: '',
    followUp: { action: 'Send', day: 0, note: 'draft to check' },
  },
  {
    no: 150,
    customer: 'Hugo Lindqvist',
    job: 'Re-roof in concrete tile, 5 Quarry Lane',
    value: 31420,
    status: 'sent',
    statusNote: 'Fri 12 Jun',
    views: 0,
    viewNote: 'Not opened',
    followUp: { action: 'Call', day: 2, note: 'not opened yet' },
  },
  {
    no: 149,
    customer: 'Priscilla Achebe',
    job: 'Storm damage repair, 140 Weir Road',
    value: 6850,
    status: 'viewed',
    statusNote: 'Sent Tue 9 Jun',
    views: 4,
    viewNote: 'Last Sun 14 Jun',
    followUp: { action: 'Call', day: 0, note: 'opened 4 times' },
  },
  {
    no: 148,
    customer: 'Gareth Holm',
    job: 'Skylight and flashing, 18 Copse Way',
    value: 3240,
    status: 'sent',
    statusNote: 'Fri 5 Jun',
    views: 0,
    viewNote: 'Not opened',
    followUp: { action: 'Call', day: -3, note: 'never opened' },
  },
  {
    no: 147,
    customer: 'Marion Kessler',
    job: 'Full re-roof, 3 options, 22 Larch Avenue',
    value: 23346.94,
    valueNote: 'lowest of 3',
    status: 'viewed',
    statusNote: 'Sent today 8:05',
    views: 1,
    viewNote: 'Today 9:12',
    followUp: { action: 'Call', day: 3, note: 'opened today 9:12' },
    justViewed: true,
  },
  {
    no: 146,
    customer: 'Nadia Ferreira',
    job: 'Re-roof in corrugated steel, 7 Birch Hollow',
    value: 24960,
    status: 'accepted',
    statusNote: 'Thu 11 Jun',
    views: 3,
    viewNote: 'Last Thu 11 Jun',
    followUp: { action: 'Book start', day: 1, note: 'deposit paid' },
  },
  {
    no: 145,
    customer: 'Owen Castellanos',
    job: 'Three roof vents, 62 Mill Row',
    value: 1140,
    status: 'viewed',
    statusNote: 'Sent Wed 3 Jun',
    views: 2,
    viewNote: 'Last Mon 8 Jun',
    followUp: { action: 'Call', day: -5, note: 'opened twice' },
  },
  {
    no: 144,
    customer: 'Bernadette Lowe',
    job: 'Re-roof in slate, 3 Heron Court',
    value: 58300,
    status: 'expired',
    statusNote: 'Sun 14 Jun',
    views: 6,
    viewNote: 'Last Sat 13 Jun',
    followUp: { action: 'Re-quote', day: 4, note: 'expired Sunday' },
  },
  {
    no: 143,
    customer: 'Imran Qadir',
    job: 'Valley iron replacement, 25 Oakfield Drive',
    value: 2780,
    status: 'accepted',
    statusNote: 'Thu 4 Jun',
    views: 1,
    viewNote: 'Tue 2 Jun',
    followUp: null,
    noFollowUp: 'Starts Mon 22 Jun',
  },
  {
    no: 142,
    customer: 'Lucia Brennan',
    job: 'Gutter guard, 11 Spring Gardens',
    value: 1690,
    status: 'sent',
    statusNote: 'Tue 2 Jun',
    views: 0,
    viewNote: 'Not opened',
    followUp: { action: 'Email', day: 1, note: 'second reminder' },
  },
]

/** A blank draft the book opens when the office starts a new quote. */
export function newQuote(no: number): Quote {
  return {
    no,
    customer: 'New customer',
    job: 'Details to add',
    value: null,
    status: 'draft',
    statusNote: 'Started today',
    views: null,
    viewNote: '',
    followUp: { action: 'Send', day: 0, note: 'new draft' },
  }
}

export const quoteNumber = (no: number) => `Q-${YEAR}-${String(no).padStart(4, '0')}`

/** The next number the book will issue: one past the highest ever issued. */
export const nextNumber = (quotes: Quote[]) => Math.max(0, ...quotes.map((q) => q.no)) + 1

export const whole = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

const WEEKDAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function dateFor(day: number): Date {
  const d = new Date(DEMO_TODAY)
  d.setDate(d.getDate() + day)
  return d
}

/** "Fri 12 Jun" */
export function shortDate(day: number): string {
  const d = dateFor(day)
  return `${WEEKDAY[d.getDay()]} ${d.getDate()} ${MONTH[d.getMonth()]}`
}

/** "Thursday" and "18 Jun" for the week's day headings. */
export function dayHeading(day: number): { name: string; date: string } {
  const d = dateFor(day)
  return { name: WEEKDAY_LONG[d.getDay()] ?? '', date: `${d.getDate()} ${MONTH[d.getMonth()]}` }
}

/** "Today" or "Wed 17 Jun", as the book writes a follow-up date. */
export const dueLabel = (day: number) => (day === 0 ? 'Today' : shortDate(day))

/** The line under a follow-up date in the book. */
export function dueNote(day: number): string {
  if (day < 0) return `${-day} day${day === -1 ? '' : 's'} overdue`
  return day === 0 ? 'Due today' : 'This week'
}

/** The days the week's follow-ups run over, Monday (today) to Friday. */
export const WEEK_DAYS = [0, 1, 2, 3, 4]

export const timesLabel = (n: number) => `${n} time${n === 1 ? '' : 's'}`
