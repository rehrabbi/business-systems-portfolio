import { DEMO_TODAY } from '../demoDate'

export type MealId = 'fish' | 'beef' | 'vegetarian'

export interface Meal {
  id: MealId
  label: string
  dish: string
}

export const MEALS: Meal[] = [
  { id: 'fish', label: 'Fish', dish: 'Sea bream' },
  { id: 'beef', label: 'Beef', dish: 'Braised short rib' },
  { id: 'vegetarian', label: 'Vegetarian', dish: 'Wild mushroom' },
]

export const WEDDING = {
  title: "Ana and Leo's wedding",
  couple: ['Ana Ferreira', 'Leo Hartmann'] as const,
  shortCouple: 'Ana and Leo',
  monogram: 'A&L',
  date: 'Saturday 27 June 2026',
  times: ['Ceremony at 4 pm, dinner at 6:30,', 'dancing until midnight'] as const,
  venue: 'Hollow Oak Barn',
  address: ['Wickham Lane, Ashby Fold', 'Shuttle from the Ashby Inn at 3:15 pm'] as const,
  returnAddress: 'care of Lantern Events, 14 Kiln Yard, Ashby Fold',
  replyBy: new Date('2026-06-19T23:59:00'),
}

/** The guest the card was sent to, and what the card says when it arrives. */
export interface ReplySeed {
  host: string
  hostFull: string
  attending: boolean
  guest: string
  hostMeal: MealId
  guestMeal: MealId
  note: string
  sentAt: string
}

export const SEED: ReplySeed = {
  host: 'Mira',
  hostFull: 'Mira Castellanos',
  attending: true,
  guest: 'Daniel Osei',
  hostMeal: 'fish',
  guestMeal: 'vegetarian',
  note: 'Daniel has a nut allergy.',
  sentAt: 'Monday 15 June at 10:42 am',
}

const DAY_MS = 24 * 60 * 60 * 1000

/** "Friday 19 June" */
export function dayMonth(d: Date): string {
  const weekday = d.toLocaleDateString('en-GB', { weekday: 'long' })
  const month = d.toLocaleDateString('en-GB', { month: 'long' })
  return `${weekday} ${d.getDate()} ${month}`
}

/** Whole days from the demo's today to the reply deadline. */
export function daysToReply(today: Date = DEMO_TODAY): number {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const end = new Date(
    WEDDING.replyBy.getFullYear(),
    WEDDING.replyBy.getMonth(),
    WEDDING.replyBy.getDate(),
  )
  return Math.round((end.getTime() - start.getTime()) / DAY_MS)
}

export function firstName(full: string): string {
  return full.trim().split(/\s+/)[0] ?? ''
}

export interface ReplyState {
  attending: boolean
  guest: string
  hostMeal: MealId
  guestMeal: MealId
  note: string
}

export function peopleCount(r: ReplyState): number {
  if (!r.attending) return 0
  return r.guest.trim() ? 2 : 1
}

export function sendLabel(r: ReplyState): string {
  if (!r.attending) return 'Send my reply'
  const n = peopleCount(r)
  return `Send reply for ${n} ${n === 1 ? 'person' : 'people'}`
}

/** The plain summary shown once the reply is sealed, split so the count can be bold. */
export function summaryParts(r: ReplyState, host = SEED.host) {
  const note = r.note.trim()
  const couple = WEDDING.shortCouple
  if (!r.attending) {
    return {
      before: `${couple} know you can't come, and no meal will be ordered for you.`,
      count: '',
      after: note ? ' Your note will reach them.' : '',
    }
  }
  const guest = r.guest.trim()
  const people = guest
    ? `${host}, ${r.hostMeal}, and ${guest}, ${r.guestMeal}.`
    : `${host}, ${r.hostMeal}.`
  return {
    before: `${couple} now have `,
    count: guest ? '2 places' : '1 place',
    after: ` for you: ${people}${note ? ` Your note has gone to the caterer: "${note}"` : ''}`,
  }
}
