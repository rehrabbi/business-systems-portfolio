import { AGENTS, type AgentKey, ME, type Ticket } from './data'
import { clockTime, leftLabel, secondsLeft, urgency } from './deadlines'
import { LockIcon } from './icons'
import { Ring } from './Ring'

export function QueueRow({
  ticket,
  owner,
  justTaken,
  onTake,
}: {
  ticket: Ticket
  owner: AgentKey | null
  justTaken: boolean
  onTake: (id: string) => void
}) {
  const left = secondsLeft(ticket)
  const state = urgency(left)
  const mine = owner === ME
  return (
    <li className={mine ? 'lq-row mine' : 'lq-row'}>
      <Ring left={left} />
      <div className="lq-t">
        <b>{ticket.subject}</b>
        <span>
          {ticket.id}, {ticket.kind}
        </span>
      </div>
      <div className="lq-c">
        <b>{ticket.customer}</b>
        <span>{ticket.area}</span>
      </div>
      <div className="lq-due">
        <b>{clockTime(ticket.dueMinutes)}</b>
        <span className={state === 'calm' ? undefined : state}>{leftLabel(left)}</span>
      </div>
      <div className="lq-o">
        {owner ? (
          <div className={mine && justTaken ? 'lq-owner you' : 'lq-owner'}>
            <i style={{ background: AGENTS[owner].colour }}>{owner}</i>
            <b>{AGENTS[owner].name}</b>
            <LockIcon />
          </div>
        ) : (
          <button
            type="button"
            className="lq-take"
            aria-label={`Take it, ${ticket.id}`}
            onClick={() => onTake(ticket.id)}
          >
            Take it
          </button>
        )}
      </div>
    </li>
  )
}
