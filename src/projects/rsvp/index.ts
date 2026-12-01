import type { Project } from '../types'

export const rsvpProject: Project = {
  number: 4,
  slug: 'rsvp',
  title: 'The caterer got the wrong headcount',
  client: 'Lantern Events',
  status: 'real',
  problem: {
    who: 'The couple, the event planner and the caterer, and every guest whose plus-one or meal choice went missing.',
    moment:
      'The week before the wedding, merging a form export with a hand-counted list and sending the caterer a number nobody fully trusts.',
    cost: 'Meals paid for and thrown away, guests without a seat or the meal they asked for, and days of chasing replies.',
  },
  fix: 'One reply card for every guest: attending, plus-one name and a meal for each person, so the guest list, the seating and the caterer numbers all come from the same replies.',
  brand: 'rsvp',
  accent: '#e0b04f',
  load: () => import('./module').then((m) => m.default),
}
