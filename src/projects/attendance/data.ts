/** Times are minutes after midnight on the demo day. */
export interface Person {
  name: string
  role: string
  shiftStart: number
  shiftEnd: number
  clockIn: number | null
}

export interface Correction {
  name: string
  day: string
  clockIn: number
  clockOut: number | null
  state: 'missing' | 'waiting' | 'approved'
}

export const hm = (h: number, m = 0) => h * 60 + m

export const TEAM: Person[] = [
  {
    name: 'Priya Raman',
    role: 'Baker',
    shiftStart: hm(5),
    shiftEnd: hm(13, 30),
    clockIn: hm(5, 12),
  },
  {
    name: 'Theo Lindqvist',
    role: 'Shift lead',
    shiftStart: hm(6, 30),
    shiftEnd: hm(15),
    clockIn: hm(6, 24),
  },
  { name: 'Mara Okafor', role: 'Barista', shiftStart: hm(7), shiftEnd: hm(15, 30), clockIn: null },
  { name: 'Sol Ferreira', role: 'Barista', shiftStart: hm(7), shiftEnd: hm(15, 30), clockIn: null },
  {
    name: 'Ines Duarte',
    role: 'Front of house',
    shiftStart: hm(8),
    shiftEnd: hm(16, 30),
    clockIn: null,
  },
]

export const CORRECTIONS: Correction[] = [
  { name: 'Jonah Pike', day: 'Yesterday', clockIn: hm(7), clockOut: null, state: 'missing' },
]

/** "7:09 AM" */
export function clockText(minutes: number): string {
  const h24 = Math.floor(minutes / 60) % 24
  const m = minutes % 60
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${String(m).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`
}

/** "8 h 30 m" */
export function durationText(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h} h` : `${h} h ${m} m`
}

export function lateBy(p: Person): number {
  return p.clockIn === null ? 0 : Math.max(0, p.clockIn - p.shiftStart)
}

/** "15:30" to minutes, or null when it is not a 24-hour time. */
export function parseTime(text: string): number | null {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(text.trim())
  return match ? hm(Number(match[1]), Number(match[2])) : null
}
