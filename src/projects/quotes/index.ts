import type { Project } from '../types'

export const quotesProject: Project = {
  number: 8,
  slug: 'quotes',
  title: 'Quotes retyped with the wrong prices',
  client: 'Ironclad Roofing',
  status: 'concept',
  problem: {
    who: 'The office that sends roofing quotes, and the customers waiting to hear back.',
    moment:
      'Typing a quote into a word processor from last year’s template, copying an old price, reusing a quote number, and forgetting to follow up.',
    cost: 'Jobs won at a loss, customers confused by two quotes with the same number, and work lost because nobody called back.',
  },
  fix: 'A quote book that numbers every quote, tracks whether the customer opened it, and lists who to follow up with this week.',
  brand: 'quotes',
  accent: '#8fb3d9',
  load: () => import('./module').then((m) => m.default),
}
