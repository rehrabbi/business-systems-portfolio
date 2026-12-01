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
  fix: 'A live rota wall that sets every planned shift against the real clock-in and clock-out, so late starts and missing clock-outs show at a glance and staff corrections are approved in one click.',
  brand: 'attendance',
  accent: '#f4b42a',
  load: () => import('./module').then((m) => m.default),
}
