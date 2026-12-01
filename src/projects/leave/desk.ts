import { DEMO_TODAY } from '../demoDate'
import {
  ALLOWANCE,
  DEADLINES,
  type Deadline,
  HOLIDAYS,
  type Leave,
  type LeaveRequest,
  PEOPLE,
  type Person,
  TEAMS,
  type TeamId,
} from './data'

const YEAR = DEMO_TODAY.getFullYear()
const DAY = 86_400_000
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WDN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const pad = (n: number) => String(n).padStart(2, '0')

/** "MM-DD" to a UTC date in the demo year. */
export const toDate = (key: string): Date => {
  const [m = 1, d = 1] = key.split('-').map(Number)
  return new Date(Date.UTC(YEAR, m - 1, d))
}
export const toKey = (dt: Date) => `${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`
export const addDays = (dt: Date, n: number) => new Date(dt.getTime() + n * DAY)
export const monday = (dt: Date) => addDays(dt, -((dt.getUTCDay() + 6) % 7))

export const TODAY = toDate(`${pad(DEMO_TODAY.getMonth() + 1)}-${pad(DEMO_TODAY.getDate())}`)
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
].concat(['September', 'October', 'November', 'December'])
/** "Monday 15 June". */
export const TODAY_LABEL = `${DAY_NAMES[DEMO_TODAY.getDay()]} ${DEMO_TODAY.getDate()} ${
  MONTH_NAMES[DEMO_TODAY.getMonth()]
}`

const isWorkDay = (dt: Date) => {
  const w = dt.getUTCDay()
  return w > 0 && w < 6 && !HOLIDAYS.has(toKey(dt))
}
export const workDays = (start: string, end: string) => {
  let n = 0
  for (let d = toDate(start); d <= toDate(end); d = addDays(d, 1)) if (isWorkDay(d)) n++
  return n
}
export const monthName = (dt: Date) => MON[dt.getUTCMonth()] ?? ''
export const dayMonth = (dt: Date) => `${dt.getUTCDate()} ${monthName(dt)}`
export const weekday = (dt: Date) => WDN[dt.getUTCDay()] ?? ''
export const longDate = (dt: Date) => `${weekday(dt)} ${dayMonth(dt)}`

/** "17 to 21 Aug", "29 Jun to 3 Jul" or "4 Sep". */
export const span = (start: string, end: string) => {
  const a = toDate(start)
  const b = toDate(end)
  if (start === end) return dayMonth(a)
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()} to ${dayMonth(b)}`
    : `${dayMonth(a)} to ${dayMonth(b)}`
}

export const personById = (id: string): Person => {
  const p = PEOPLE.find((x) => x.id === id)
  if (!p) throw new Error(`Unknown person ${id}`)
  return p
}
export const firstName = (id: string) => personById(id).name.split(' ')[0] ?? ''
export const teamMembers = (team: TeamId) => PEOPLE.filter((p) => p.team === team)

export const usedDays = (id: string, leaves: Leave[]) =>
  leaves
    .filter((l) => l.person === id && l.state === 'ok')
    .reduce((n, l) => n + workDays(l.start, l.end), 0)

export const findRecord = (r: LeaveRequest, leaves: Leave[]) =>
  leaves.find((l) => l.person === r.person && l.start === r.start && l.end === r.end)

export type DayState = 'in' | 'away' | 'wait' | 'req' | 'hol'
export type WeekState = 'in' | 'away' | 'wait'

/** A person's state on one day, leaving out one record (the request being decided). */
const dayState = (id: string, key: string, leaves: Leave[], skip?: Leave): DayState => {
  if (HOLIDAYS.has(key)) return 'hol'
  const on = leaves.filter((l) => l.person === id && l.start <= key && l.end >= key && l !== skip)
  if (on.some((l) => l.state === 'ok')) return 'away'
  return on.length ? 'wait' : 'in'
}

/** A person's state for the working week starting on `mon`. */
export const weekState = (id: string, mon: Date, leaves: Leave[]): WeekState => {
  const fri = addDays(mon, 4)
  const on = leaves.filter((l) => l.person === id && toDate(l.start) <= fri && toDate(l.end) >= mon)
  if (on.some((l) => l.state === 'ok')) return 'away'
  return on.length ? 'wait' : 'in'
}

const sameWeek = (a: Date, b: Date) => monday(a).getTime() === monday(b).getTime()
const overlapsWeek = (r: { start: string; end: string }, mon: Date) =>
  toDate(r.start) <= addDays(mon, 4) && toDate(r.end) >= mon

export interface SheetDay {
  key: string
  weekday: string
  label: string
  deadline: boolean
  holiday: boolean
  /** The first day of a second or later week, drawn with a small gap before it. */
  weekStart: boolean
  inCount: number
  risk: boolean
}

export interface SheetRow {
  person: Person
  isRequester: boolean
  states: DayState[]
}

export interface SheetRisk {
  bad: boolean
  /** The bold lead, only when at risk. */
  lead?: string
  text: string
}

export interface SheetModel {
  person: Person
  team: string
  firstName: string
  workDays: number
  daysLeft: number
  title: string
  days: SheetDay[]
  rows: SheetRow[]
  risk: SheetRisk
}

/** Everything one request sheet shows, worked out from the leave book as it stands. */
export function sheetModel(r: LeaveRequest, leaves: Leave[]): SheetModel {
  const person = personById(r.person)
  const members = teamMembers(person.team)
  const n = members.length
  const rec = findRecord(r, leaves)
  const wd = workDays(r.start, r.end)
  const left = ALLOWANCE - usedDays(r.person, leaves)
  const dates: Date[] = []
  const lastFri = addDays(monday(toDate(r.end)), 4)
  for (let d = monday(toDate(r.start)); d <= lastFri; d = addDays(d, 1)) {
    if (d.getUTCDay() > 0 && d.getUTCDay() < 6) dates.push(d)
  }
  const teamDeadlines = DEADLINES.filter((x) => x.team === person.team)
  const deadlineOn = (key: string) => teamDeadlines.find((x) => x.date === key)
  const state = (id: string, d: Date): DayState => {
    const k = toKey(d)
    if (HOLIDAYS.has(k)) return 'hol'
    if (id === r.person && k >= r.start && k <= r.end) return 'req'
    return dayState(id, k, leaves, rec)
  }
  /** People away in a week if this request were approved. */
  const awayInWeek = (mon: Date) =>
    members.filter((m) =>
      m.id === r.person ? overlapsWeek(r, mon) : weekState(m.id, mon, leaves) !== 'in',
    ).length

  const days: SheetDay[] = dates.map((d, i) => {
    const k = toKey(d)
    const holiday = HOLIDAYS.has(k)
    const inCount = holiday ? 0 : members.filter((m) => state(m.id, d) === 'in').length
    const risk =
      teamDeadlines.some((x) => sameWeek(toDate(x.date), d)) && awayInWeek(monday(d)) >= 2
    return {
      key: k,
      weekday: weekday(d),
      label: dayMonth(d),
      deadline: Boolean(deadlineOn(k)),
      holiday,
      weekStart: i > 0 && i % 5 === 0,
      inCount,
      risk,
    }
  })

  const rows: SheetRow[] = members.map((m) => ({
    person: m,
    isRequester: m.id === r.person,
    states: dates.map((d) => state(m.id, d)),
  }))

  const team = TEAMS[person.team]
  const inside = teamDeadlines.find((x) => dates.some((d) => toKey(d) === x.date))
  let risk: SheetRisk
  if (inside) {
    const due = toDate(inside.date)
    const away = awayInWeek(monday(due))
    risk =
      away >= 2
        ? {
            bad: true,
            lead: `${team} at risk.`,
            text: `${inside.label} is due ${longDate(due)} with ${n - away} of ${n} in that week, and the rule allows one away.`,
          }
        : {
            bad: false,
            text: `${inside.label} is due ${longDate(due)} with ${n - away} of ${n} in. Within the rule.`,
          }
  } else {
    const start = toDate(r.start)
    const near = teamDeadlines.find(
      (x) => toDate(x.date) < start && toDate(x.date) >= addDays(start, -7),
    )
    const least = Math.min(...days.filter((d) => !d.holiday).map((d) => d.inCount))
    risk = {
      bad: false,
      text: `No ${team} deadline in these dates.${
        near ? ` ${near.label} is ${longDate(toDate(near.date))}, the Friday before.` : ''
      } At least ${least} of ${n} in every day.`,
    }
  }

  return {
    person,
    team,
    firstName: firstName(r.person),
    workDays: wd,
    daysLeft: left,
    title: `${longDate(toDate(r.start))} to ${longDate(toDate(r.end))}`,
    days,
    rows,
    risk,
  }
}

/** The fifteen weeks the coverage panel shows, starting this week. */
export const WEEKS: Date[] = Array.from({ length: 15 }, (_, i) => addDays(monday(TODAY), i * 7))

/** Indexes of the coverage weeks a request touches. */
export const weeksOf = (r: { start: string; end: string }) =>
  WEEKS.flatMap((w, i) => (overlapsWeek(r, w) ? [i] : []))

export interface CoverageWeek {
  month: string
  date: string
  label: string
  deadline: boolean
  inCount: number
  risk: boolean
}

export interface CoverageModel {
  team: TeamId
  name: string
  size: number
  weeks: CoverageWeek[]
  rows: { person: Person; states: WeekState[] }[]
  deadlines: Deadline[]
}

export function coverageModel(team: TeamId, leaves: Leave[]): CoverageModel {
  const members = teamMembers(team)
  const n = members.length
  const teamDeadlines = DEADLINES.filter((d) => d.team === team)
  const last = WEEKS[WEEKS.length - 1] ?? TODAY
  let lastMonth = -1
  const weeks = WEEKS.map((w): CoverageWeek => {
    const m = w.getUTCMonth()
    const month = m !== lastMonth ? monthName(w) : ''
    lastMonth = m
    const inCount = members.filter((p) => weekState(p.id, w, leaves) === 'in').length
    const deadline = teamDeadlines.some((d) => sameWeek(toDate(d.date), w))
    return {
      month,
      date: String(w.getUTCDate()),
      label: `Week of ${dayMonth(w)}`,
      deadline,
      inCount,
      risk: deadline && n - inCount >= 2,
    }
  })
  return {
    team,
    name: TEAMS[team],
    size: n,
    weeks,
    rows: members.map((person) => ({
      person,
      states: WEEKS.map((w) => weekState(person.id, w, leaves)),
    })),
    deadlines: teamDeadlines.filter(
      (d) => toDate(d.date) >= TODAY && toDate(d.date) <= addDays(last, 4),
    ),
  }
}

export const coverageSpan = () => {
  const last = WEEKS[WEEKS.length - 1] ?? TODAY
  return `Weeks of ${dayMonth(WEEKS[0] ?? TODAY)} to ${dayMonth(last)}`
}
