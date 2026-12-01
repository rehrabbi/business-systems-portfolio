import type { Project } from '../types'

export const inventoryProject: Project = {
  number: 1,
  slug: 'inventory',
  title: 'Stock that never matched the spreadsheet',
  client: 'Vialine Pharmacy',
  status: 'real',
  problem: {
    who: 'The pharmacist and the two staff who count stock, and every customer turned away for an item the sheet said was there.',
    moment:
      'Counting day, when Monday and Thursday counts disagree, nobody knows which is right, and an expired box gets sold because it was never flagged.',
    cost: 'Hours of recounting every week, sales lost to phantom stock, and expired medicine reaching a customer.',
  },
  fix: 'An expiry runway that places every batch on the calendar where it expires, so the stock to sell first is always on the left.',
  brand: 'inventory',
  accent: '#e0603e',
  load: () => import('./module').then((m) => m.default),
}
