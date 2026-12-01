import type { Project } from '../types'

export const partnerPricesProject: Project = {
  number: 5,
  slug: 'partner-prices',
  title: "Resellers quoting last month's prices",
  client: 'Brightwell Supply',
  status: 'real',
  problem: {
    who: 'Resellers on Bronze, Silver and Gold terms, and the Brightwell staff who answer their pricing calls.',
    moment:
      'A reseller quotes a customer from a PDF price list saved months ago, and the order arrives at a price that no longer exists.',
    cost: 'Orders repriced after the fact, margins lost on both sides, and a phone line busy with "is this still the price?"',
  },
  fix: 'A live price sheet for each reseller, at their tier, that changes the moment a price does and marks every price that moved this month.',
  brand: 'partner-prices',
  accent: '#ffd60a',
  load: () => import('./module').then((m) => m.default),
}
