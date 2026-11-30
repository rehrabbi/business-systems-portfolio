import type { Project } from '../types'

export const attendanceProject: Project = {
  number: 2,
  slug: 'attendance',
  title: 'Payroll fights over attendance',
  client: 'Harbor & Hearth Cafes',
  status: 'real',
  problem: {
    who: 'The cafe manager who runs payroll, and the staff who get paid short or argue over late minutes.',
    moment:
      'Payday, when clock-ins are scattered across selfies in a group chat and a paper logbook full of crossed-out times.',
    cost: 'An afternoon of payroll every two weeks, pay disputes that sour the team, and missing clock-outs nobody can prove.',
  },
  fix: 'An attendance system where staff clock in on one screen, lateness is worked out against each shift, and a missing clock-out is corrected and approved instead of guessed.',
  brand: 'attendance',
  accent: '#d9774f',
  load: () => import('./module').then((m) => m.default),
}
