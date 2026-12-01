import type { Project } from '../types'

export const bookingProject: Project = {
  number: 6,
  slug: 'booking',
  title: 'Double bookings from a phone notebook',
  client: 'Fernleaf Dental',
  status: 'concept',
  problem: {
    who: 'The receptionist, two dentists and a hygienist, and patients who arrive to find their time given away.',
    moment:
      'Monday morning, when two patients turn up for the same chair because both bookings were pencilled into the notebook, and a no-show leaves an hour empty.',
    cost: 'Wasted chair hours, patients sent home, and no deposit to cover the visits nobody came to.',
  },
  fix: 'A day book with one column per chair from 8:00 to 17:00, so a slot can only be booked once, a deposit on every booking, and a waitlist that fills a cancelled slot in one click.',
  brand: 'booking',
  accent: '#6fbf8e',
  load: () => import('./module').then((m) => m.default),
}
