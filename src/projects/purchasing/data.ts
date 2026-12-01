import { DEMO_TODAY } from '../demoDate'

/** One department's year: real money spent, orders placed but unpaid, and requests not approved. */
export interface Department {
  name: string
  head: string
  budget: number
  spent: number
  ordered: number
  waiting: number
  /** Where spending is expected to finish on 31 August. */
  forecast: number
  /** Spent by the end of term 1 and term 2. */
  terms: [number, number]
  /** Spent so far at the end of each month from September, the last value being today. */
  monthly: number[]
  why: string
}

export interface WaitingRequest {
  ref: string
  department: string
  what: string
  by: string
  amount: number
}

export const YEAR_LABEL = 'Budget year 2025 to 2026'
export const YEAR_START = new Date('2025-09-01T00:00:00')
export const WEEKS_IN_YEAR = 52
export const TERM_NOW = 3

export const BURSAR = 'Helen Marsh'

export const DEPARTMENTS: Department[] = [
  {
    name: 'Arts',
    head: 'Jun Ito',
    budget: 11000,
    spent: 9870,
    ordered: 1150,
    waiting: 420,
    forecast: 12300,
    terms: [4900, 7600],
    monthly: [1800, 2900, 4100, 4900, 5900, 6800, 7600, 8300, 9200, 9870],
    why: 'Arts spent fastest in every term. The paint request passes the line now, and exhibition framing would take it to $12,300.',
  },
  {
    name: 'Science',
    head: 'Tomas Adeyemi',
    budget: 18000,
    spent: 12460,
    ordered: 3940,
    waiting: 1257.74,
    forecast: 18900,
    terms: [6100, 9800],
    monthly: [2100, 3650, 5200, 6100, 7400, 8650, 9800, 10500, 11700, 12460],
    why: 'The circuit kits fit, with $342.26 to spare. July lab consumables, usually about $1,240, would take Science $900 over.',
  },
  {
    name: 'PE',
    head: 'Sam Okonkwo',
    budget: 12500,
    spent: 7980,
    ordered: 2200,
    waiting: 0,
    forecast: 11600,
    terms: [4200, 6100],
    monthly: [2400, 3100, 3700, 4200, 4900, 5500, 6100, 6800, 7400, 7980],
    why: 'A heavy September for new kit, then a steady pace. The sports day order is already counted. Forecast $900 under.',
  },
  {
    name: 'English',
    head: 'Clara Novak',
    budget: 9500,
    spent: 5210,
    ordered: 640,
    waiting: 380,
    forecast: 7900,
    terms: [2500, 3900],
    monthly: [900, 1500, 2100, 2500, 3100, 3500, 3900, 4300, 4800, 5210],
    why: "Slow, even spending. After next year's set texts are ordered in July it should still end $1,600 under.",
  },
  {
    name: 'Maths',
    head: 'Leila Haddad',
    budget: 8000,
    spent: 3150,
    ordered: 450,
    waiting: 260,
    forecast: 5400,
    terms: [1500, 2500],
    monthly: [600, 950, 1300, 1500, 1900, 2200, 2500, 2700, 2950, 3150],
    why: 'Less than half the budget used. About $2,600 should be left in August, enough to cover the Arts overspend.',
  },
]

export const WAITING: WaitingRequest[] = [
  {
    ref: 'PR-2026-0318',
    department: 'Science',
    what: 'circuit kits',
    by: 'Ruth Kimani',
    amount: 1257.74,
  },
  {
    ref: 'PR-2026-0321',
    department: 'Arts',
    what: 'acrylic paint',
    by: 'Bea Lindgren',
    amount: 420,
  },
  {
    ref: 'PR-2026-0322',
    department: 'English',
    what: 'class novels',
    by: 'Owen Price',
    amount: 380,
  },
  {
    ref: 'PR-2026-0324',
    department: 'Maths',
    what: 'geometry sets',
    by: 'Ana Moreau',
    amount: 260,
  },
]

/** The department opened on load: the one with the biggest request waiting. */
export const FIRST_SELECTED = 'Science'

export const used = (d: Department) => d.spent + d.ordered + d.waiting
export const headingOver = (d: Department) => d.forecast > d.budget

export function totals(rows: Department[]) {
  const sum = (pick: (d: Department) => number) => rows.reduce((n, d) => n + pick(d), 0)
  return {
    budget: sum((d) => d.budget),
    spent: sum((d) => d.spent),
    ordered: sum((d) => d.ordered),
    waiting: sum((d) => d.waiting),
    over: rows.filter(headingOver).length,
  }
}

/** "Monday 15 June, week 42 of 52" worked out from the demo's today. */
export function todayLine(today: Date = DEMO_TODAY) {
  const day = today.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  const days = Math.floor((today.getTime() - YEAR_START.getTime()) / 86_400_000)
  const week = Math.floor(days / 7) + 1
  return `${day}, week ${week} of ${WEEKS_IN_YEAR}, term ${TERM_NOW}.`
}
