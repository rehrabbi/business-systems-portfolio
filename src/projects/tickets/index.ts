import type { Project } from '../types'

export const ticketsProject: Project = {
  number: 11,
  slug: 'tickets',
  title: 'Complaints answered twice or never',
  client: 'Loop Internet',
  status: 'concept',
  problem: {
    who: 'A small support team sharing one inbox, and customers waiting for a reply.',
    moment:
      'A busy morning, when two agents answer the same customer and another complaint sits unread past its deadline.',
    cost: 'Customers given two different answers, others ignored, and no one able to say who owns a ticket.',
  },
  fix: 'A shared queue sorted by reply deadline, where taking a ticket locks it to you so no one else can reply.',
  brand: 'tickets',
  accent: '#f2a541',
  load: () => import('./module').then((m) => m.default),
}
