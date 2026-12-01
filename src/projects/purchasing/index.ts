import type { Project } from '../types'

export const purchasingProject: Project = {
  number: 10,
  slug: 'purchasing',
  title: 'Purchase requests lost in email; budgets overspent',
  client: 'Halden School',
  status: 'concept',
  problem: {
    who: 'Heads of department who order supplies, and the bursar who has to keep five budgets on track.',
    moment:
      'Late in the summer term, when requests sit in email threads and the bursar finds a department already over budget.',
    cost: 'Orders delayed for weeks, budgets overspent, and money found missing at year end.',
  },
  fix: 'A budget year view with each department’s spending, orders and waiting requests against its budget, and a forecast for where it will finish.',
  brand: 'purchasing',
  accent: '#3fb8b0',
  load: () => import('./module').then((m) => m.default),
}
