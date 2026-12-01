import { assetsProject } from './assets'
import { attendanceProject } from './attendance'
import { bookingProject } from './booking'
import { dispatchProject } from './dispatch'
import { fixtureProject } from './fixture'
import { inventoryProject } from './inventory'
import { leaveProject } from './leave'
import { ordersProject } from './orders'
import { partnerPricesProject } from './partner-prices'
import { purchasingProject } from './purchasing'
import { quotesProject } from './quotes'
import { rsvpProject } from './rsvp'
import { ticketsProject } from './tickets'
import type { Project } from './types'

/** Projects are added here as their folders land (one per project, see docs/plans). */
const live: Project[] = [
  inventoryProject,
  attendanceProject,
  ordersProject,
  rsvpProject,
  partnerPricesProject,
  bookingProject,
  leaveProject,
  quotesProject,
  dispatchProject,
  purchasingProject,
  ticketsProject,
  assetsProject,
]

/** The stand-in project is only listed in tests and in the browser tests' build. */
const withFixture = import.meta.env.MODE === 'test' || import.meta.env.VITE_FIXTURE === '1'

export const projects: Project[] = [...live, ...(withFixture ? [fixtureProject] : [])].sort(
  (a, b) => a.number - b.number,
)

export function projectBySlug(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function labelFor(project: Project): string {
  return project.status === 'real'
    ? 'Based on a system built for a real company'
    : 'Concept project'
}
