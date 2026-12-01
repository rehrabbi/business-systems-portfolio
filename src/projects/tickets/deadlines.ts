import { NOW_SECONDS, RING_TICKS, TICK_SECONDS, type Ticket } from './data'

export type Urgency = 'over' | 'warn' | 'calm'

/** "10:42" style clock time, 12-hour without AM or PM, from minutes after midnight. */
export function clockTime(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const shown = h > 12 ? h - 12 : h
  return `${shown}:${String(minutes % 60).padStart(2, '0')}`
}

/** The header clock, with seconds. */
export function clockWithSeconds(seconds: number): string {
  return `${clockTime(Math.floor(seconds / 60))}:${String(seconds % 60).padStart(2, '0')}`
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Seconds until the reply is due at the demo clock; negative once it has passed. */
export function secondsLeft(t: Ticket): number {
  return t.dueMinutes * 60 - NOW_SECONDS
}

export function urgency(left: number): Urgency {
  if (left < 0) return 'over'
  if (left < 1800) return 'warn'
  return 'calm'
}

/** How many of the 24 five-minute ticks are still lit. */
export function litTicks(left: number): number {
  return left <= 0 ? 0 : Math.min(RING_TICKS, Math.ceil(left / TICK_SECONDS))
}

/** The number in the middle of the ring: minutes left, or "+minutes" past the deadline. */
export function ringNumber(left: number): string {
  const mins = Math.ceil(Math.abs(left) / 60)
  return left < 0 ? `+${mins}` : `${mins}`
}

/** The line under the reply-by time. */
export function leftLabel(left: number): string {
  if (left < 0) return `${mmss(-left)} over`
  if (left < 1800) return `${mmss(left)} left`
  const mins = Math.ceil(left / 60)
  if (mins < 60) return `${mins} min left`
  return `${Math.floor(mins / 60)} h ${mins % 60} min left`
}

export interface Group {
  key: Urgency
  label: string
}

export const GROUPS: Group[] = [
  { key: 'over', label: 'Past the deadline' },
  { key: 'warn', label: 'Due in the next 30 minutes' },
  { key: 'calm', label: 'Due later' },
]

export type Filter = 'all' | 'free' | 'taken'
