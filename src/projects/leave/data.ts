/**
 * Quarry Studio's leave book for the demo year. Dates are "MM-DD" keys in the demo's year, so they
 * sort and compare as plain strings.
 */
export type TeamId = 'hl' | 'es'

export interface Person {
  id: string
  name: string
  team: TeamId
  role: string
}

/** 'ok' is approved or taken; 'wait' is asked and not decided yet. */
export type LeaveState = 'ok' | 'wait'

export interface Leave {
  person: string
  start: string
  end: string
  state: LeaveState
}

export interface Deadline {
  team: TeamId
  date: string
  label: string
}

/** A request sheet on the director's stack, oldest first. */
export interface LeaveRequest {
  id: string
  person: string
  start: string
  end: string
  sent: string
  note: string
  /** The reason the director has already written, if any. */
  reason: string
}

export interface LogEntry {
  id: string
  time: string
  approved: boolean
  name: string
  dates: string
}

/** Days of leave a year. */
export const ALLOWANCE = 25

export const DIRECTOR = { name: 'Margit Holloway', initials: 'MH' }

export const TEAMS: Record<TeamId, string> = {
  hl: 'Harbour Library',
  es: 'Elm Street Housing',
}

export const TEAM_ORDER: TeamId[] = ['hl', 'es']

/** Public holidays: no work, not counted as leave. */
export const HOLIDAYS: ReadonlySet<string> = new Set([
  '01-01',
  '04-03',
  '04-06',
  '05-04',
  '05-25',
  '08-31',
  '12-25',
  '12-28',
])

export const PEOPLE: Person[] = [
  { id: 'MH', name: 'Margit Holloway', team: 'hl', role: 'Director' },
  { id: 'TR', name: 'Tomasz Reid', team: 'hl', role: 'Senior architect' },
  { id: 'AB', name: 'Aiyana Brooks', team: 'hl', role: 'Architect' },
  { id: 'KM', name: 'Kenji Moreau', team: 'hl', role: 'Architect' },
  { id: 'LF', name: 'Lucia Ferraro', team: 'hl', role: 'Technologist' },
  { id: 'RO', name: 'Rafe Okonkwo', team: 'es', role: 'Project lead' },
  { id: 'SH', name: 'Sunniva Hart', team: 'es', role: 'Architect' },
  { id: 'DR', name: 'Dev Raman', team: 'es', role: 'Architectural assistant' },
  { id: 'CO', name: 'Clementine Oduya', team: 'es', role: 'Interior designer' },
]

const ok = (person: string, start: string, end: string): Leave => ({
  person,
  start,
  end,
  state: 'ok',
})
const wait = (person: string, start: string, end: string): Leave => ({
  person,
  start,
  end,
  state: 'wait',
})

export const LEAVE: Leave[] = [
  ok('MH', '04-07', '04-10'),
  ok('MH', '08-10', '08-21'),
  ok('MH', '12-21', '12-23'),
  ok('TR', '01-02', '01-02'),
  ok('TR', '03-23', '03-27'),
  ok('TR', '12-29', '12-31'),
  ok('AB', '02-16', '02-20'),
  ok('AB', '03-23', '03-27'),
  ok('AB', '07-13', '07-17'),
  ok('AB', '10-26', '10-30'),
  ok('KM', '03-20', '03-27'),
  ok('KM', '05-29', '05-29'),
  wait('KM', '07-06', '07-17'),
  ok('LF', '05-05', '05-08'),
  ok('LF', '09-01', '09-04'),
  wait('LF', '09-24', '09-25'),
  ok('LF', '12-14', '12-18'),
  ok('RO', '02-02', '02-06'),
  ok('RO', '05-26', '05-29'),
  ok('RO', '08-03', '08-14'),
  ok('RO', '12-21', '12-24'),
  ok('SH', '04-13', '04-17'),
  ok('SH', '08-17', '08-28'),
  ok('DR', '03-09', '03-13'),
  ok('DR', '06-15', '06-19'),
  wait('DR', '08-17', '08-21'),
  ok('CO', '01-26', '01-30'),
  wait('CO', '06-29', '07-03'),
  ok('CO', '10-05', '10-09'),
]

export const DEADLINES: Deadline[] = [
  { team: 'es', date: '02-20', label: 'Stage 2 report' },
  { team: 'hl', date: '03-27', label: 'Concept design' },
  { team: 'es', date: '06-26', label: 'Design freeze' },
  { team: 'hl', date: '07-17', label: 'Planning submission' },
  { team: 'es', date: '08-21', label: 'Consent drawings' },
  { team: 'hl', date: '11-06', label: 'Tender drawings' },
  { team: 'es', date: '12-11', label: 'Construction issue' },
]

export const REQUESTS: LeaveRequest[] = [
  {
    id: 'q1',
    person: 'KM',
    start: '07-06',
    end: '07-17',
    sent: 'Sent Wed 10 Jun',
    note: 'Family visit. Flights are not booked yet, so the dates can still move.',
    reason:
      'Planning submission is Fri 17 Jul and Aiyana is away that week. Could you take 20 to 31 Jul instead?',
  },
  {
    id: 'q2',
    person: 'DR',
    start: '08-17',
    end: '08-21',
    sent: 'Sent Fri 12 Jun',
    note: 'Moving home. The new lease starts on the 17th.',
    reason:
      'Consent drawings go out Fri 21 Aug and Sunniva is away that week. Could you start on Mon 24 Aug?',
  },
  {
    id: 'q3',
    person: 'CO',
    start: '06-29',
    end: '07-03',
    sent: 'Sent today, 8:12',
    note: 'My sister is getting married that weekend.',
    reason: '',
  },
  {
    id: 'q4',
    person: 'LF',
    start: '09-24',
    end: '09-25',
    sent: 'Sent today, 9:05',
    note: 'Two days to make a long weekend.',
    reason: '',
  },
]

export const INITIAL_LOG: LogEntry[] = [
  { id: 'l0', time: '8:40', approved: true, name: 'Rafe Okonkwo', dates: '21 to 24 Dec' },
]

/** Decisions made in the demo are stamped from 10:12, three minutes apart. */
export const FIRST_DECISION_MINUTE = 12
