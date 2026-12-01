import { DEMO_TODAY } from '../demoDate'

/** Minutes after midnight, so every time on the page is one number to compare. */
export type Minutes = number

export const toMinutes = (time: string): Minutes => {
  const [h = '0', m = '0'] = time.split(':')
  return Number(h) * 60 + Number(m)
}

export const clock = (n: Minutes) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`

/** The day book runs 8:00 to 17:00; one hour is 80 px tall. */
export const DAY_START: Minutes = 8 * 60
export const DAY_END: Minutes = 17 * 60
export const PX_PER_MIN = 80 / 60

/** Reception's clock in the demo. */
export const NOW: Minutes = toMinutes('10:58')

export const DAY_LABEL = DEMO_TODAY.toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export type ChairId = 'osei' | 'lund' | 'noor'

export interface Chair {
  id: ChairId
  initials: string
  name: string
  /** How the waitlist and log name them. */
  short: string
  role: 'Dentist' | 'Hygienist'
}

export const CHAIRS: Chair[] = [
  { id: 'osei', initials: 'AO', name: 'Dr Amara Osei', short: 'Dr Osei', role: 'Dentist' },
  { id: 'lund', initials: 'FL', name: 'Dr Felix Lund', short: 'Dr Lund', role: 'Dentist' },
  { id: 'noor', initials: 'NH', name: 'Noor Haddad', short: 'Noor Haddad', role: 'Hygienist' },
]

/**
 * What a block in a chair's column is. A visit is shown as done, in the chair or coming up from
 * the clock; `pending` is a booking whose patient rang to cancel; `freed` is a cancelled visit now
 * free; `open` is time nobody booked.
 */
export type BlockKind = 'visit' | 'noshow' | 'pending' | 'freed' | 'open' | 'lunch' | 'hold'

export interface Block {
  id: string
  chair: ChairId
  start: Minutes
  end: Minutes
  patient: string
  what: string
  kind: BlockKind
  /** When a freed visit was cancelled. */
  cancelledAt?: string
}

/** The deposit taken with every booking, kept on a no-show and carried over on a cancellation. */
export const DEPOSIT = 20

type Row = [ChairId, string, string, string, string, BlockKind?]

const DAY_ROWS: Row[] = [
  ['osei', '8:00', '8:30', 'Hana Petrov', 'Check-up'],
  ['osei', '8:30', '9:30', 'Marcus Webb', 'Root canal, second visit'],
  ['osei', '9:30', '10:00', 'Sienna Clarke', 'Filling'],
  ['osei', '10:00', '11:00', 'Daniel Achebe', 'Crown preparation'],
  ['osei', '11:00', '11:30', 'Ivy Laurent', 'Check-up'],
  ['osei', '11:30', '12:30', 'Omar Faris', 'Wisdom tooth out'],
  ['osei', '12:30', '13:30', '', 'Lunch', 'lunch'],
  ['osei', '13:30', '14:30', 'Beatriz Lowe', 'Crown fit', 'freed'],
  ['osei', '14:30', '15:00', 'Paulo Reyes', 'Check-up'],
  ['osei', '15:00', '16:00', 'Agnes Whitlock', 'Bridge fit'],
  ['osei', '16:00', '16:30', 'Jun Park', 'Filling'],
  ['osei', '16:30', '17:00', '', 'Open', 'open'],
  ['lund', '8:00', '8:30', '', 'Kept for emergencies', 'hold'],
  ['lund', '8:30', '9:00', 'Rosa Delgado', 'Check-up'],
  ['lund', '9:00', '9:30', 'Callum Reid', 'No-show, $20 kept', 'noshow'],
  ['lund', '9:30', '10:30', 'Mei Tanaka', 'Whitening'],
  ['lund', '10:30', '11:00', 'Henrik Lam', 'Stitches out'],
  ['lund', '11:00', '11:30', 'Abena Owusu', 'Check-up'],
  ['lund', '11:30', '12:00', 'Tobias Ekholm', 'Filling'],
  ['lund', '12:00', '13:00', '', 'Lunch', 'lunch'],
  ['lund', '13:00', '14:00', 'Lucas Ferreira', 'Root canal, first visit'],
  ['lund', '14:00', '14:30', 'Joel Varga', 'Filling'],
  ['lund', '14:30', '15:30', 'Nadia Rahman', 'Crown preparation'],
  ['lund', '15:30', '16:00', 'Elliot Shaw', 'Check-up'],
  ['lund', '16:00', '17:00', 'Farah Siddiqui', 'Tooth out'],
  ['noor', '8:00', '8:45', 'Wendell Brooks', 'Check-up and clean'],
  ['noor', '8:45', '9:30', 'Clara Novak', 'Check-up and clean'],
  ['noor', '9:30', '10:15', 'Arjun Mehta', 'Deep clean'],
  ['noor', '10:15', '11:00', 'Sofia Lindqvist', 'Check-up and clean'],
  ['noor', '11:00', '11:45', 'Yusuf Kaplan', 'Check-up and clean'],
  ['noor', '11:45', '12:30', 'Lily Ashford', 'Child clean, age 9'],
  ['noor', '12:30', '13:15', '', 'Lunch', 'lunch'],
  ['noor', '13:15', '14:00', 'Rhea Gallagher', 'Check-up and clean'],
  ['noor', '14:00', '14:45', 'Bernard Quist', 'Deep clean'],
  ['noor', '14:45', '15:30', 'Ingrid Solberg', 'Check-up and clean'],
  ['noor', '15:30', '16:15', 'Patrick Doyle', 'Rang to cancel', 'pending'],
  ['noor', '16:15', '17:00', 'Zara Bello', 'Check-up and clean'],
]

/** The day as it stood when reception opened the page; a fresh copy every time. */
export function seedDay(): Block[] {
  return DAY_ROWS.map(([chair, start, end, patient, what, kind = 'visit']) => ({
    id: `${chair}-${start}`,
    chair,
    start: toMinutes(start),
    end: toMinutes(end),
    patient,
    what,
    kind,
    ...(kind === 'freed' ? { cancelledAt: '10:32' } : {}),
  }))
}

export interface WaitingPatient {
  id: string
  name: string
  what: string
  /** Length of the visit in minutes. */
  length: number
  /** A named chair, or either dentist. */
  who: ChairId | 'dentist'
  whoText: string
  /** The window they can come in today, or null when today is no good. */
  window: [Minutes, Minutes] | null
  windowText: string
  phone: string
  since: string
}

export const WAITLIST: WaitingPatient[] = [
  {
    id: 'tb',
    name: 'Tomasz Brennan',
    what: 'Crown fit',
    length: 60,
    who: 'osei',
    whoText: 'Dr Osei only',
    window: [toMinutes('12:00'), toMinutes('17:00')],
    windowText: 'Any afternoon',
    phone: '555 0163',
    since: 'On the list since 2 Jun',
  },
  {
    id: 'lm',
    name: 'Leila Marsh',
    what: 'Filling',
    length: 30,
    who: 'dentist',
    whoText: 'either dentist',
    window: [toMinutes('12:00'), toMinutes('16:00')],
    windowText: 'Afternoons until 16:00',
    phone: '555 0128',
    since: 'On the list since 9 Jun',
  },
  {
    id: 'ra',
    name: 'Ravi Anand',
    what: 'Check-up and clean',
    length: 45,
    who: 'noor',
    whoText: 'Noor Haddad',
    window: [toMinutes('15:00'), toMinutes('17:00')],
    windowText: 'After 15:00',
    phone: '555 0191',
    since: 'On the list since 11 Jun',
  },
  {
    id: 'gh',
    name: 'Greta Holm',
    what: 'Check-up',
    length: 30,
    who: 'dentist',
    whoText: 'either dentist',
    window: null,
    windowText: 'Tuesdays and Wednesdays only',
    phone: '555 0175',
    since: 'On the list since 12 Jun',
  },
  {
    id: 'km',
    name: 'Kofi Mensah',
    what: 'Whitening review',
    length: 30,
    who: 'lund',
    whoText: 'Dr Lund',
    window: null,
    windowText: 'Fridays after 14:00 only',
    phone: '555 0110',
    since: 'On the list since 12 Jun',
  },
]

export const EARLIER_TODAY: string[] = [
  '9:30 Callum Reid did not come. $20 kept; next time he pays $50.',
  '10:32 Beatriz Lowe cancelled by phone.',
]
