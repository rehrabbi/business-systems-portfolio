import { daysFromToday } from '../demoDate'

/** The three cafes, by the short code printed on the rota. */
export type CafeCode = 'HS' | 'ML' | 'QS'

export const CAFES: Record<CafeCode, string> = {
  HS: 'Harbor St',
  ML: 'Mill Lane',
  QS: 'Quayside',
}

/** A note pinned to a shift by the person who worked it, asking for a time to change. */
export interface CorrectionNote {
  text: string
  fix: { field: 'in' | 'out'; time: string }
  /** Tilted the other way, as notes are stuck on by hand. */
  tilt?: 'right'
  /** Sits lower and further in, for the last column on the sheet. */
  edge?: boolean
  /** What the manager decided, once they have. */
  decided?: string
}

/** Times are 24-hour "H:MM" text, as written on the rota. */
export interface Shift {
  cafe: CafeCode
  planStart: string
  planEnd: string
  clockIn: string
  clockOut: string | null
  note?: CorrectionNote
}

export interface RotaRow {
  name: string
  /** Monday to Sunday; null is a day off. */
  days: (Shift | null)[]
}

const s = (
  cafe: CafeCode,
  planStart: string,
  planEnd: string,
  clockIn: string,
  clockOut: string | null,
  note?: CorrectionNote,
): Shift => ({ cafe, planStart, planEnd, clockIn, clockOut, ...(note ? { note } : {}) })

/** Last week's rota for all three cafes, with what really happened. */
export const ROTA: RotaRow[] = [
  {
    name: 'Priya Nair',
    days: [
      s('HS', '6:30', '15:30', '6:27', '15:31'),
      s('HS', '6:30', '15:30', '6:29', '15:30'),
      s('HS', '6:30', '15:30', '6:31', '15:34'),
      s('HS', '6:30', '15:30', '6:26', '14:50'),
      s('HS', '6:30', '15:30', '6:28', '15:32'),
      null,
      null,
    ],
  },
  {
    name: 'Theo Brandt',
    days: [
      null,
      s('ML', '7:00', '16:00', '6:58', '16:01'),
      s('ML', '7:00', '16:00', '6:57', '16:05'),
      s('ML', '7:00', '16:00', '6:59', '16:00'),
      s('ML', '7:00', '16:00', '6:59', '16:02'),
      s('ML', '7:00', '16:00', '7:35', '16:00', {
        text: 'Tablet was off. In 6:55, selfie in chat. Theo',
        fix: { field: 'in', time: '6:55' },
      }),
      null,
    ],
  },
  {
    name: 'Mara Okafor',
    days: [
      s('QS', '7:00', '16:00', '7:06', '16:00'),
      null,
      s('QS', '7:00', '16:00', '6:58', '16:01'),
      s('QS', '7:00', '16:00', '6:55', '17:15', {
        text: 'Late delivery, stayed to unpack it. Mara',
        fix: { field: 'out', time: '17:15' },
        tilt: 'right',
      }),
      null,
      s('QS', '7:00', '16:00', '6:59', '16:02'),
      s('QS', '7:00', '16:00', '7:02', '16:00'),
    ],
  },
  {
    name: 'Sol Reyes',
    days: [
      s('ML', '11:00', '20:00', '10:58', '20:02'),
      s('ML', '11:00', '20:00', '11:04', '20:00'),
      s('ML', '11:00', '20:00', '11:00', '18:55'),
      null,
      s('ML', '11:00', '20:00', '10:59', '20:01'),
      s('HS', '14:00', '20:00', '13:58', '20:03'),
      null,
    ],
  },
  {
    name: 'Ines Duarte',
    days: [
      null,
      null,
      s('QS', '8:00', '17:00', '7:57', '17:00'),
      s('QS', '8:00', '17:00', '8:01', '17:02'),
      s('QS', '8:00', '17:00', '7:58', '18:20'),
      s('QS', '8:00', '17:00', '8:00', '17:01'),
      s('QS', '8:00', '17:00', '8:12', '17:00'),
    ],
  },
  {
    name: 'Jonah Pike',
    days: [
      s('HS', '11:00', '20:00', '10:59', '20:01'),
      null,
      s('QS', '11:00', '20:00', '10:54', '19:58'),
      s('HS', '11:00', '20:00', '11:00', '20:00'),
      null,
      s('HS', '11:00', '20:00', '10:58', '21:38'),
      s('HS', '11:00', '20:00', '10:57', null, {
        text: 'Forgot to clock out. Left 20:05. Jonah',
        fix: { field: 'out', time: '20:05' },
        edge: true,
      }),
    ],
  },
]

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export interface RotaDay {
  /** "Mon" */
  short: string
  /** "8 Jun" */
  date: string
  /** "Monday 8 June" */
  long: string
  /** "Mon 8 June" */
  medium: string
}

/** Last week, Monday to Sunday, counted back from the demo's today (Monday 15 June). */
export const DAYS: RotaDay[] = Array.from({ length: 7 }, (_, i) => {
  const d = daysFromToday(i - 7)
  const weekday = WEEKDAYS[d.getDay()] ?? ''
  const month = MONTHS[d.getMonth()] ?? ''
  return {
    short: weekday.slice(0, 3),
    date: `${d.getDate()} ${month.slice(0, 3)}`,
    long: `${weekday} ${d.getDate()} ${month}`,
    medium: `${weekday.slice(0, 3)} ${d.getDate()} ${month}`,
  }
})

/** "8 to 14 June" */
export const WEEK_LABEL = (() => {
  const first = daysFromToday(-7)
  const last = daysFromToday(-1)
  return `${first.getDate()} to ${last.getDate()} ${MONTHS[last.getMonth()] ?? ''}`
})()

/** Minutes either side of the planned block that each cell's bar shows. */
export const PRE = 60
export const POST = 105
/** Minutes off plan before a time is marked. */
export const TOLERANCE = 10

export const toMin = (t: string) => {
  const [h = 0, m = 0] = t.split(':').map(Number)
  return h * 60 + m
}

/** "8 h 25", "9 h" */
export function dur(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const r = minutes % 60
  return r ? `${h} h ${String(r).padStart(2, '0')}` : `${h} h`
}

/** An unpaid hour's break on any shift longer than six hours. */
export const breakFor = (total: number) => (total > 360 ? 60 : 0)

export interface ShiftInfo {
  start: number
  end: number
  in: number
  out: number | null
  plan: number
  total: number | null
  brk: number | null
  lateIn: number
  earlyOut: number
  over: number
}

export function shiftInfo(x: Shift): ShiftInfo {
  const start = toMin(x.planStart)
  const end = toMin(x.planEnd)
  const inAt = toMin(x.clockIn)
  const out = x.clockOut === null ? null : toMin(x.clockOut)
  const total = out === null ? null : out - inAt
  return {
    start,
    end,
    in: inAt,
    out,
    plan: end - start,
    total,
    brk: total === null ? null : breakFor(total),
    lateIn: inAt - start > TOLERANCE ? inAt - start : 0,
    earlyOut: out !== null && end - out > TOLERANCE ? end - out : 0,
    over: out !== null && out - end > TOLERANCE ? out - end : 0,
  }
}

/** How the shift went against its plan, in a few words. */
export function againstPlan(x: Shift): string {
  const i = shiftInfo(x)
  if (i.out === null) return 'No clock-out recorded'
  const parts = [
    i.lateIn ? `${i.lateIn} min late` : '',
    i.earlyOut ? `left ${dur(i.earlyOut)} early` : '',
    i.over ? `${dur(i.over)} over plan` : '',
  ].filter(Boolean)
  return parts.join(', ') || 'On plan'
}

export const waitingNote = (x: Shift | null): CorrectionNote | null =>
  x?.note && !x.note.decided ? x.note : null

/** Apply or decline a correction note, returning the new shift. */
export function decide(x: Shift, accept: boolean): Shift {
  const note = x.note
  if (!note) return x
  const decided = accept
    ? `Correction accepted, ${note.fix.field} at ${note.fix.time}`
    : 'Request declined, record kept'
  const times = accept
    ? note.fix.field === 'in'
      ? { clockIn: note.fix.time }
      : { clockOut: note.fix.time }
    : {}
  return { ...x, ...times, note: { ...note, decided } }
}

export interface RowTotals {
  shifts: number
  planned: number
  clocked: number
  open: number
}

export function rowTotals(r: RotaRow): RowTotals {
  const t: RowTotals = { shifts: 0, planned: 0, clocked: 0, open: 0 }
  for (const x of r.days) {
    if (!x) continue
    const i = shiftInfo(x)
    t.shifts += 1
    t.planned += i.plan
    if (i.total === null) t.open += 1
    else t.clocked += i.total
  }
  return t
}

export function dayTotals(
  rota: RotaRow[],
  day: number,
): { planned: number; clocked: number; open: number } {
  const t = { planned: 0, clocked: 0, open: 0 }
  for (const r of rota) {
    const x = r.days[day]
    if (!x) continue
    const i = shiftInfo(x)
    t.planned += i.plan
    if (i.total === null) t.open += 1
    else t.clocked += i.total
  }
  return t
}
