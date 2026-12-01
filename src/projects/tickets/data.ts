import { daysFromToday } from '../demoDate'

/** The queue's demo clock: 10:42:00 on the demo's Monday, fixed so the screen never goes stale. */
export const NOW_SECONDS = 10 * 3600 + 42 * 60

/** Each first reply is due 2 hours after the message; a ring is those 2 hours in 5-minute ticks. */
export const RING_TICKS = 24
export const TICK_SECONDS = 300

export type AgentKey = 'RD' | 'SO' | 'AL' | 'MT'

export interface Agent {
  key: AgentKey
  name: string
  /** Name as it reads in "Who has what". */
  short: string
  colour: string
}

export const AGENTS: Record<AgentKey, Agent> = {
  RD: { key: 'RD', name: 'Rosa Delgado', short: 'Rosa (you)', colour: '#111318' },
  SO: { key: 'SO', name: 'Sam Okoro', short: 'Sam Okoro', colour: '#8c4b3d' },
  AL: { key: 'AL', name: 'Ade Lindqvist', short: 'Ade Lindqvist', colour: '#3d5a80' },
  MT: { key: 'MT', name: 'Mei Tanaka', short: 'Mei Tanaka', colour: '#7a4b8c' },
}

/** The agent at the desk in the demo. */
export const ME: AgentKey = 'RD'

export interface Ticket {
  id: string
  subject: string
  /** Topic and channel, as "billing, by email". */
  kind: string
  customer: string
  area: string
  /** Reply deadline as minutes after midnight. */
  dueMinutes: number
  owner: AgentKey | null
}

const at = (h: number, m: number) => h * 60 + m

/** The nine tickets shown in the queue, earliest reply deadline first. */
export const TICKETS: Ticket[] = [
  {
    id: 'LP-20388',
    subject: 'Charged twice for May',
    kind: 'billing, by email',
    customer: 'Kwame Asante',
    area: 'Northgate',
    dueMinutes: at(10, 31),
    owner: null,
  },
  {
    id: 'LP-20394',
    subject: 'Router lights orange, no internet',
    kind: 'line, by phone message',
    customer: 'Lucía Ferrer',
    area: 'Elm Park',
    dueMinutes: at(10, 49),
    owner: 'AL',
  },
  {
    id: 'LP-20391',
    subject: 'Internet cuts out every evening',
    kind: 'line, by email',
    customer: 'Marisol Vance',
    area: 'Riverside',
    dueMinutes: at(10, 51),
    owner: 'RD',
  },
  {
    id: 'LP-20397',
    subject: 'Paying for 300, getting about 90',
    kind: 'speed, by chat',
    customer: 'Teodor Kask',
    area: 'Riverside',
    dueMinutes: at(10, 58),
    owner: null,
  },
  {
    id: 'LP-20402',
    subject: 'Moving on 1 July, keep my line',
    kind: 'move, by email',
    customer: 'Amaka Eze',
    area: 'Northgate',
    dueMinutes: at(11, 10),
    owner: 'MT',
  },
  {
    id: 'LP-20405',
    subject: 'Email will not work on new phone',
    kind: 'setup, by email',
    customer: 'Jun Watanabe',
    area: 'Old Mill',
    dueMinutes: at(11, 31),
    owner: null,
  },
  {
    id: 'LP-20409',
    subject: 'Wi-Fi weak in the back room',
    kind: 'wi-fi, by chat',
    customer: 'Nadia Petrova',
    area: 'Southbank',
    dueMinutes: at(12, 5),
    owner: 'SO',
  },
  {
    id: 'LP-20412',
    subject: 'Bill went up with no notice',
    kind: 'billing, by email',
    customer: 'Oskar Lind',
    area: 'Harrow Fields',
    dueMinutes: at(12, 16),
    owner: null,
  },
  {
    id: 'LP-20415',
    subject: 'Technician missed Saturday visit',
    kind: 'visit, by phone message',
    customer: 'Fatima Rahal',
    area: 'Harrow Fields',
    dueMinutes: at(12, 24),
    owner: null,
  },
]

/** The eleven tickets below the fold, due between 12:31 and 12:40: four free, seven taken. */
export const HIDDEN = { total: 11, free: 4, from: '12:31', to: '12:40' }

/**
 * Tickets each person holds in the queue of 20 at 10:42: the 11 taken ones. Rosa's other two
 * tickets in Mine already have a first reply, so they are no longer in the queue.
 */
export const START_COUNTS: Record<AgentKey, number> = { RD: 1, SO: 3, AL: 3, MT: 4 }
export const QUEUE_TOTAL = 20

export interface MineCard {
  id: string
  subject: string
  customer: string
  note: string
  tone: 'plain' | 'warn'
  clash?: string
}

/** Rosa's three tickets before she takes anything. */
export const START_MINE: MineCard[] = [
  {
    id: 'LP-20391',
    subject: 'Internet cuts out every evening',
    customer: 'Marisol Vance',
    note: 'Reply by 10:51',
    tone: 'warn',
    clash: 'Sam Okoro has it open as well',
  },
  {
    id: 'LP-20379',
    subject: 'Landline crackles since the storm',
    customer: 'Hamid Qureshi',
    note: 'Waiting on him',
    tone: 'plain',
  },
  {
    id: 'LP-20383',
    subject: 'Refund for the April outage',
    customer: 'Greta Sorensen',
    note: 'Credit pending',
    tone: 'plain',
  },
]

export interface LogEntry {
  id: string
  time: string
  text: string
}

export const START_LOG: LogEntry[] = [
  { id: 'log-1040', time: '10:40', text: 'Sam Okoro opened LP-20391. You were told.' },
  { id: 'log-1002', time: '10:02', text: 'You replied to LP-20383 and kept it.' },
  { id: 'log-0940', time: '9:40', text: 'You replied to LP-20379 and kept it.' },
]

/** The Kestrel Hill cluster held back from the queue. */
export const HELD = {
  count: 37,
  area: 'Kestrel Hill',
  detail:
    '37 tickets in 49 minutes, all from homes on street cabinet KH-04 and all saying the internet is down. Held at 10:38 so one update can answer them all.',
}

/** Yesterday, for the old inbox's unread message. */
export const YESTERDAY = daysFromToday(-1)
