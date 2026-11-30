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
  fix: 'An inventory system that tracks every batch with its expiry, updates stock the moment a delivery is received, and warns before a batch expires or runs low.',
  brand: 'inventory',
  accent: '#45c9a0',
  load: () => import('./module').then((m) => m.default),
}
