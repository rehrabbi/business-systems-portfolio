import { DEMO_TODAY, daysFromToday } from '../demoDate'

/** The outline drawn in a slot: one per kind of item. */
export type Drawing =
  | 'laptop'
  | 'tablet'
  | 'case'
  | 'probe'
  | 'meter'
  | 'auger'
  | 'pump'
  | 'cooler'
  | 'gps'
  | 'camera'
  | 'drone'

/**
 * in: in its slot. back: in its slot and just returned (marked with a white tag).
 * out: someone has it. today: someone has it and it is due back today. late: overdue.
 */
export type SlotState = 'in' | 'back' | 'out' | 'today' | 'late'

export interface Slot {
  /** Slot code painted on the shelf label, for example A5. */
  code: string
  /** Asset tag stuck on the item, for example TB-01. */
  tag: string
  name: string
  drawing: Drawing
  state: SlotState
  /** Who has it, when it is out. */
  holder?: string
  /** When it is due back, in days from today (negative when late). */
  due?: number
  /** The white tag on a returned item, for example "Back 9:12". */
  backNote?: string
}

export interface Shelf {
  letter: string
  title: string
  slots: Slot[]
}

export interface LogEntry {
  id: string
  time: string
  text: string
}

export interface OverdueLine {
  tag: string
  name: string
  holder: string
  due: number
  /** The holder's last day, when they are leaving the lab. */
  leaves?: number
}

const out = (
  code: string,
  tag: string,
  name: string,
  drawing: Drawing,
  holder: string,
  due: number,
): Slot => ({
  code,
  tag,
  name,
  drawing,
  holder,
  due,
  state: due < 0 ? 'late' : due === 0 ? 'today' : 'out',
})

const inSlot = (code: string, tag: string, name: string, drawing: Drawing): Slot => ({
  code,
  tag,
  name,
  drawing,
  state: 'in',
})

/** The cage as it stands at 9:12 on Monday 15 June. A fresh copy on every call. */
export function initialShelves(): Shelf[] {
  return [
    {
      letter: 'A',
      title: 'Laptops and tablets',
      slots: [
        inSlot('A1', 'LT-01', 'Rugged laptop', 'laptop'),
        out('A2', 'LT-02', 'Rugged laptop', 'laptop', 'Kwame Asante', 2),
        out('A3', 'LT-03', 'Rugged laptop', 'laptop', 'Lena Hartmann', 11),
        inSlot('A4', 'LT-04', 'Rugged laptop', 'laptop'),
        out('A5', 'TB-01', 'Field tablet', 'tablet', 'Isla Moreau', 0),
        inSlot('A6', 'TB-02', 'Field tablet', 'tablet'),
        out('A7', 'TB-03', 'Field tablet', 'tablet', 'Tomasz Wierzba', -5),
      ],
    },
    {
      letter: 'B',
      title: 'Water sampling',
      slots: [
        inSlot('B1', 'WK-01', 'Water kit', 'case'),
        out('B2', 'WK-02', 'Water kit', 'case', 'Lena Hartmann', -3),
        inSlot('B3', 'WK-03', 'Water kit', 'case'),
        out('B4', 'MP-01', 'Water probe', 'probe', 'Lena Hartmann', 11),
        inSlot('B5', 'MP-02', 'Water probe', 'probe'),
        out('B6', 'FM-01', 'Flow meter', 'meter', 'Noa Lindqvist', 3),
        inSlot('B7', 'TM-01', 'Turbidity meter', 'meter'),
      ],
    },
    {
      letter: 'C',
      title: 'Soil and air',
      slots: [
        inSlot('C1', 'SK-01', 'Soil core kit', 'case'),
        out('C2', 'SK-02', 'Soil core kit', 'case', 'Kwame Asante', 4),
        inSlot('C3', 'AU-01', 'Soil auger', 'auger'),
        out('C4', 'AU-02', 'Soil auger', 'auger', 'Mateo Rivas', -7),
        inSlot('C5', 'AP-01', 'Air pump kit', 'pump'),
        out('C6', 'AP-02', 'Air pump kit', 'pump', 'Hana Sato', 0),
        inSlot('C7', 'CL-01', 'Sample cooler', 'cooler'),
      ],
    },
    {
      letter: 'D',
      title: 'Navigation and survey',
      slots: [
        inSlot('D1', 'GP-01', 'GPS receiver', 'gps'),
        { ...inSlot('D2', 'GP-02', 'GPS receiver', 'gps'), state: 'back', backNote: 'Back 9:12' },
        out('D3', 'GP-03', 'GPS receiver', 'gps', 'Lena Hartmann', 11),
        out('D4', 'BD-01', 'Bat detector', 'meter', 'Noa Lindqvist', 9),
        inSlot('D5', 'SL-01', 'Sound meter', 'meter'),
        inSlot('D6', 'CM-01', 'Field camera', 'camera'),
        inSlot('D7', 'DR-01', 'Survey drone', 'drone'),
      ],
    },
  ]
}

export const OVERDUE: OverdueLine[] = [
  { tag: 'AU-02', name: 'Soil auger', holder: 'Mateo Rivas', due: -7 },
  { tag: 'TB-03', name: 'Field tablet', holder: 'Tomasz Wierzba', due: -5 },
  { tag: 'WK-02', name: 'Water kit', holder: 'Lena Hartmann', due: -3, leaves: 11 },
]

export function initialLog(): LogEntry[] {
  return [
    { id: 'gp-02', time: '9:12', text: 'GPS receiver GP-02 back from Hana Sato' },
    { id: 'sk-02', time: '8:47', text: 'Soil core kit SK-02 out to Kwame Asante' },
    { id: 'lt-04', time: '8:30', text: 'Rugged laptop LT-04 back from Isla Moreau' },
  ]
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const LONG_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const LONG_MONTHS = [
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

/** "Wed 17 Jun" for a day a number of days from today. */
export function shortDay(days: number): string {
  const d = daysFromToday(days)
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`
}

/** "Monday 15 June". */
export const TODAY_LONG = `${LONG_DAYS[DEMO_TODAY.getDay()]} ${DEMO_TODAY.getDate()} ${
  LONG_MONTHS[DEMO_TODAY.getMonth()]
}`

export const daysLate = (due: number) => `${-due} day${due === -1 ? '' : 's'} late`

/** The line under the holder's name on an empty slot. */
export function dueNote(due: number): string {
  if (due < 0) return daysLate(due)
  if (due === 0) return 'Due back today'
  return `Due ${shortDay(due)}`
}

export const isIn = (s: Slot) => s.state === 'in' || s.state === 'back'

/** What a screen reader hears for a slot: code, item, then where it is. */
export function slotLabel(s: Slot): string {
  const item = `${s.code}, ${s.name} ${s.tag}`
  if (s.state === 'in') return `${item}, in its slot`
  if (s.state === 'back') return `${item}, ${(s.backNote ?? 'Back').toLowerCase()}`
  const due = s.due ?? 0
  if (s.state === 'late') return `${item}, overdue with ${s.holder}, ${daysLate(due)}`
  const when = due === 0 ? 'due back today' : `due ${shortDay(due)}`
  return `${item}, out with ${s.holder}, ${when}`
}

export function summary(shelves: Shelf[]): string {
  const all = shelves.flatMap((s) => s.slots)
  const inN = all.filter(isIn).length
  const outSlots = all.filter((s) => !isIn(s))
  const people = new Set(outSlots.map((s) => s.holder)).size
  const late = all.filter((s) => s.state === 'late').length
  return `${all.length} slots. ${inN} in, ${outSlots.length} out with ${people} people, ${late} overdue.`
}
