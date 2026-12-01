import type { Project } from '../types'

export const leaveProject: Project = {
  number: 7,
  slug: 'leave',
  title: 'Half the team away in a deadline week',
  client: 'Quarry Studio',
  status: 'concept',
  problem: {
    who: 'An architecture studio of nine people in two project teams, and the director who approves their leave.',
    moment:
      'The week of a planning submission, when the director realises three of the five people on that project booked the same week off.',
    cost: 'Missed deadlines, leave cancelled at the last minute, and a director keeping every request in their head.',
  },
  fix: 'An approver’s desk that shows each leave request against team coverage and project deadlines, so the director decides with the whole picture and the reason goes back to the person who asked.',
  brand: 'leave',
  accent: '#8fd3ad',
  load: () => import('./module').then((m) => m.default),
}
