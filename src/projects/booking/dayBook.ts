import {
  type Block,
  CHAIRS,
  type Chair,
  type ChairId,
  clock,
  NOW,
  type WaitingPatient,
} from './data'

/** A line in the waitlist's log of what reception did today. */
export interface LogEntry {
  id: string
  time: string
  text: string
}

export const isBooked = (b: Block) =>
  b.kind === 'visit' || b.kind === 'noshow' || b.kind === 'pending'

export const isFree = (b: Block) => b.kind === 'freed' || b.kind === 'open'

export const chairById = (id: ChairId): Chair => {
  const chair = CHAIRS.find((c) => c.id === id)
  if (!chair) throw new Error(`Unknown chair ${id}`)
  return chair
}

/** Whether a waiting patient can take a free slot: their clinician, their hours, still ahead. */
export function fits(patient: WaitingPatient, slot: Block): boolean {
  const { window, who, length } = patient
  if (!window || !isFree(slot)) return false
  const chairOk = who === slot.chair || (who === 'dentist' && slot.chair !== 'noor')
  return (
    chairOk &&
    length <= slot.end - slot.start &&
    slot.start >= window[0] &&
    slot.start + length <= window[1] &&
    slot.start >= NOW
  )
}

/** The earliest free slot that fits the patient, if any. */
export function firstFit(patient: WaitingPatient, day: Block[]): Block | undefined {
  return day
    .filter(isFree)
    .sort((a, b) => a.start - b.start)
    .find((slot) => fits(patient, slot))
}

/** Patients who fit a free slot first, then those who could come today, then the rest. */
export function waitlistOrder(waiting: WaitingPatient[], day: Block[]): WaitingPatient[] {
  const rank = (w: WaitingPatient) => (firstFit(w, day) ? 0 : w.window ? 1 : 2)
  return [...waiting].sort((a, b) => rank(a) - rank(b))
}

export const freeMinutes = (blocks: Block[]) =>
  blocks.filter(isFree).reduce((total, b) => total + b.end - b.start, 0)

/** "1 h 30 min", "1 h" or "45 min". */
export function hoursLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const rest = minutes % 60
  return rest ? `${Math.floor(minutes / 60)} h ${rest} min` : `${Math.floor(minutes / 60)} h`
}

export function chairSummary(chair: Chair, day: Block[]): string {
  const mine = day.filter((b) => b.chair === chair.id)
  const booked = mine.filter(isBooked).length
  const free = freeMinutes(mine)
  return `${chair.role}, ${booked} booked, ${free ? `${free} min free` : 'full'}`
}

export function daySummary(day: Block[]) {
  return {
    booked: day.filter(isBooked).length,
    noShows: day.filter((b) => b.kind === 'noshow').length,
    free: hoursLabel(freeMinutes(day)),
  }
}

/** Reception's clock moves on a minute with every change made in the demo. */
export const stamp = (log: LogEntry[]) => clock(NOW + 1 + log.length)

/** The patient who rang to cancel gives up their slot, which is then free for the waitlist. */
export function freeSlot(day: Block[], id: string): Block[] {
  return day.map((b) =>
    b.id === id && b.kind === 'pending' ? { ...b, kind: 'freed', cancelledAt: '10:35' } : b,
  )
}

/**
 * Books a waiting patient into their first free slot. A shorter visit takes the start of the slot
 * and leaves the rest open.
 */
export function bookInto(
  day: Block[],
  patient: WaitingPatient,
): { day: Block[]; booked: Block } | null {
  const slot = firstFit(patient, day)
  if (!slot) return null
  const booked: Block = {
    id: `wl-${patient.id}`,
    chair: slot.chair,
    start: slot.start,
    end: slot.start + patient.length,
    patient: patient.name,
    what: patient.what,
    kind: 'visit',
  }
  const next = day.flatMap((b) => {
    if (b.id !== slot.id) return [b]
    if (b.end - b.start > patient.length) {
      const rest: Block = {
        id: b.id,
        chair: b.chair,
        start: booked.end,
        end: b.end,
        patient: '',
        what: 'Open',
        kind: 'open',
      }
      return [booked, rest]
    }
    return [booked]
  })
  return { day: next, booked }
}
