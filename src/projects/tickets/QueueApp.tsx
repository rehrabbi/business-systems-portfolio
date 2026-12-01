import { useState } from 'react'
import {
  AGENTS,
  type AgentKey,
  HIDDEN,
  type LogEntry,
  ME,
  type MineCard,
  NOW_SECONDS,
  QUEUE_TOTAL,
  START_COUNTS,
  START_LOG,
  START_MINE,
  TICKETS,
} from './data'
import { clockTime, type Filter, secondsLeft, urgency } from './deadlines'
import { MinePanel, type WhoRow } from './MinePanel'
import { Queue } from './Queue'
import { TopBar } from './TopBar'

const START_OWNERS: Record<string, AgentKey | null> = Object.fromEntries(
  TICKETS.map((t) => [t.id, t.owner]),
)

const WHO_ORDER: AgentKey[] = ['RD', 'SO', 'AL', 'MT']

/** The shared queue for Rosa, the agent at the desk. Taking a ticket locks it to her. */
export function QueueApp() {
  const [owners, setOwners] = useState(START_OWNERS)
  const [mine, setMine] = useState<MineCard[]>(START_MINE)
  const [log, setLog] = useState<LogEntry[]>(START_LOG)
  const [fresh, setFresh] = useState<ReadonlySet<string>>(new Set())
  const [popKey, setPopKey] = useState<AgentKey | null>(null)

  const take = (id: string) => {
    const ticket = TICKETS.find((t) => t.id === id)
    if (!ticket || owners[id]) return
    const logId = `took-${id}`
    setOwners((o) => ({ ...o, [id]: ME }))
    setMine((m) => [
      {
        id,
        subject: ticket.subject,
        customer: ticket.customer,
        note: `Reply by ${clockTime(ticket.dueMinutes)}`,
        tone: urgency(secondsLeft(ticket)) === 'calm' ? 'plain' : 'warn',
      },
      ...m,
    ])
    setLog((l) => [
      {
        id: logId,
        time: clockTime(Math.floor(NOW_SECONDS / 60)),
        text: `You took ${id}. Sam, Ade and Mei now see your name on it.`,
      },
      ...l.slice(0, 2),
    ])
    setFresh((f) => new Set([...f, id, logId]))
    setPopKey(ME)
  }

  const freeShown = TICKETS.filter((t) => !owners[t.id]).length
  const taken: Record<AgentKey, number> = { ...START_COUNTS }
  for (const t of TICKETS) {
    const owner = owners[t.id]
    if (owner && owner !== t.owner) taken[owner] += 1
  }
  const free = HIDDEN.free + freeShown
  const counts: Record<Filter, number> = {
    all: QUEUE_TOTAL,
    free,
    taken: QUEUE_TOTAL - free,
  }
  const who: WhoRow[] = [
    ...WHO_ORDER.map((k) => ({ key: k, name: AGENTS[k].short, count: taken[k] })),
    { key: 'free', name: 'Nobody yet', count: free },
  ]

  return (
    <div className="lq">
      <TopBar />
      <div className="lq-body">
        <Queue owners={owners} counts={counts} justTaken={fresh} onTake={take} />
        <MinePanel cards={mine} fresh={fresh} who={who} popKey={popKey} log={log} />
      </div>
    </div>
  )
}
