import type { Project } from '../types'

export const ordersProject: Project = {
  number: 3,
  slug: 'orders',
  title: 'Orders lost across three inboxes',
  client: 'Kiln & Clay',
  status: 'real',
  problem: {
    who: 'A two-person pottery shop selling through a chat app, a photo app and a market page, and the customers waiting on them.',
    moment:
      'Every evening, scrolling three inboxes to find who ordered what, and discovering the last vase was promised to two people.',
    cost: 'Missed orders, refunds for items already sold, and hours a week spent answering "where is my order?"',
  },
  fix: 'One inbox for all three channels: each message fills an order slip, and making the order takes the pieces off the stock every channel sells from.',
  brand: 'orders',
  accent: '#5b8def',
  load: () => import('./module').then((m) => m.default),
}
