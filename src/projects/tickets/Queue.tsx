import { useId, useState } from 'react'
import { type AgentKey, HELD, HIDDEN, TICKETS } from './data'
import { type Filter, GROUPS, secondsLeft, urgency } from './deadlines'
import { ClusterIcon } from './icons'
import { QueueRow } from './QueueRow'

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Everyone' },
  { key: 'free', label: 'Nobody yet' },
  { key: 'taken', label: 'Taken' },
]

function footNote(filter: Filter): string {
  const range = `due between ${HIDDEN.from} and ${HIDDEN.to}`
  const lead =
    filter === 'all'
      ? `${HIDDEN.total} more tickets, ${range}.`
      : filter === 'free'
        ? `${HIDDEN.free} more tickets nobody has yet, ${range}.`
        : `${HIDDEN.total - HIDDEN.free} more taken tickets, ${range}.`
  return `${lead} Each ring is the 2 hours in five-minute ticks; the number is minutes left.`
}

export function Queue({
  owners,
  counts,
  justTaken,
  onTake,
}: {
  owners: Record<string, AgentKey | null>
  counts: Record<Filter, number>
  justTaken: ReadonlySet<string>
  onTake: (id: string) => void
}) {
  const id = useId()
  const [filter, setFilter] = useState<Filter>('all')
  const [heldOpen, setHeldOpen] = useState(false)

  const shown = TICKETS.filter((t) => {
    const owner = owners[t.id] ?? null
    if (filter === 'free') return owner === null
    if (filter === 'taken') return owner !== null
    return true
  })

  return (
    <section className="lq-queue" aria-labelledby={`${id}-h`}>
      <div className="lq-head">
        <div>
          <h1 id={`${id}-h`}>Shared queue</h1>
          <p>Sorted by reply deadline. Each first reply is due 2 hours after the message.</p>
        </div>
        <fieldset className="lq-filters">
          <legend className="lq-sr">Show tickets for</legend>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={filter === f.key ? 'on' : undefined}
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
              <b>{counts[f.key]}</b>
            </button>
          ))}
        </fieldset>
      </div>

      <div className="lq-held">
        <ClusterIcon />
        <span>
          <b>
            {HELD.count} {HELD.area} tickets are held as a possible outage,
          </b>{' '}
          so they are not in this list.
        </span>
        <button
          type="button"
          className="lq-link"
          aria-expanded={heldOpen}
          aria-controls={`${id}-held`}
          onClick={() => setHeldOpen((o) => !o)}
        >
          Open outage board
        </button>
        {heldOpen && (
          <p className="lq-held-pop" id={`${id}-held`}>
            {HELD.detail}
          </p>
        )}
      </div>

      <div className="lq-list">
        <div className="lq-cols" aria-hidden="true">
          <span>Time left</span>
          <span>Ticket</span>
          <span>Customer</span>
          <span>Reply by</span>
          <span>Owner</span>
        </div>
        {GROUPS.map((g) => {
          const rows = shown.filter((t) => urgency(secondsLeft(t)) === g.key)
          if (rows.length === 0) return null
          return (
            <div className="lq-sect" key={g.key}>
              <h2 className={`lq-group ${g.key}`} id={`${id}-${g.key}`}>
                {g.label}
              </h2>
              <ul aria-labelledby={`${id}-${g.key}`}>
                {rows.map((t) => (
                  <QueueRow
                    key={t.id}
                    ticket={t}
                    owner={owners[t.id] ?? null}
                    justTaken={justTaken.has(t.id)}
                    onTake={onTake}
                  />
                ))}
              </ul>
            </div>
          )
        })}
        {shown.length === 0 && <p className="lq-empty">Nothing here right now.</p>}
      </div>

      <p className="lq-foot">{footNote(filter)}</p>
    </section>
  )
}
