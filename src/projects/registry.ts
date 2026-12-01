import { attendanceProject } from './attendance'
import { fixtureProject } from './fixture'
import { inventoryProject } from './inventory'
import { ordersProject } from './orders'
import { partnerPricesProject } from './partner-prices'
import { rsvpProject } from './rsvp'
import type { Project } from './types'

/** Projects are added here as their folders land (one per project, see docs/plans). */
const live: Project[] = [
  inventoryProject,
  attendanceProject,
  ordersProject,
  rsvpProject,
  partnerPricesProject,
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
