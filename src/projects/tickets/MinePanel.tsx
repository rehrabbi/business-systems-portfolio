import { useId } from 'react'
import type { AgentKey, LogEntry, MineCard } from './data'

export interface WhoRow {
  key: AgentKey | 'free'
  name: string
  count: number
}

function Squares({ count, pop, nobody }: { count: number; pop: boolean; nobody: boolean }) {
  const squares = Array.from({ length: count }, (_, i) => i + 1)
  return (
    <span className={nobody ? 'lq-sq nobody' : 'lq-sq'} aria-hidden="true">
      {squares.map((n) => (
        <i key={n} className={pop && n === count ? 'pop' : undefined} />
      ))}
    </span>
  )
}

/** The agent's own column: tickets locked to her, who holds how many, and the lock log. */
export function MinePanel({
  cards,
  fresh,
  who,
  popKey,
  log,
}: {
  cards: MineCard[]
  /** Card and log ids added in this visit, which slide in. */
  fresh: ReadonlySet<string>
  who: WhoRow[]
  /** Whose newest square pops in, after a take. */
  popKey: AgentKey | null
  log: LogEntry[]
}) {
  const id = useId()
  return (
    <aside className="lq-mine" aria-labelledby={`${id}-h`}>
      <div>
        <h2 id={`${id}-h`}>Mine, {cards.length}</h2>
        <p>Locked to you. Sam, Ade and Mei see your name on these and cannot reply.</p>
      </div>
      <ul className="lq-mylist" aria-label="Locked to you">
        {cards.map((c) => (
          <li key={c.id} className={fresh.has(c.id) ? 'lq-my new' : 'lq-my'}>
            <b>{c.subject}</b>
            <span>
              {c.id}, {c.customer}
            </span>
            <em className={c.tone === 'warn' ? 'warn' : undefined}>{c.note}</em>
            {c.clash && <span className="clash">{c.clash}</span>}
          </li>
        ))}
      </ul>
      <div className="lq-who">
        <h3 id={`${id}-who`}>Who has what in the queue</h3>
        <ul aria-labelledby={`${id}-who`}>
          {who.map((w) => (
            <li key={w.key}>
              <span>{w.name}</span>
              <Squares count={w.count} pop={popKey === w.key} nobody={w.key === 'free'} />
              <b className="lq-who-n">{w.count}</b>
            </li>
          ))}
        </ul>
      </div>
      <div className="lq-log">
        <h3>Lock log for your tickets</h3>
        <ul aria-label="Lock log">
          {log.map((l) => (
            <li key={l.id} className={fresh.has(l.id) ? 'new' : undefined}>
              <b className="lq-log-t">{l.time}</b>
              <span>{l.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
