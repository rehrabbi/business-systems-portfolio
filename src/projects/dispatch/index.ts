import type { Project } from '../types'

export const dispatchProject: Project = {
  number: 9,
  slug: 'dispatch',
  title: '“Where is my parcel” all day long',
  client: 'Swiftbox Couriers',
  status: 'concept',
  problem: {
    who: 'Six riders running city deliveries, and the dispatcher answering the phone.',
    moment:
      'Every afternoon, when the group chat is the only record of who has which parcel and customers call to ask when it will arrive.',
    cost: 'Riders interrupted on the road, deliveries missed, and a phone line busy all afternoon.',
  },
  fix: 'A rider app that shows the next stop large, records proof at the door, and keeps the rest of the run in order with times.',
  brand: 'dispatch',
  accent: '#ffd400',
  load: () => import('./module').then((m) => m.default),
}
