/**
 * The "today" every demo works from, so expiry dates, deadlines and late minutes never go stale
 * in screenshots or tests.
 */
export const DEMO_TODAY = new Date('2026-06-15T09:00:00')

/** A date a number of days from the demo's today. */
export function daysFromToday(days: number): Date {
  const d = new Date(DEMO_TODAY)
  d.setDate(d.getDate() + days)
  return d
}
