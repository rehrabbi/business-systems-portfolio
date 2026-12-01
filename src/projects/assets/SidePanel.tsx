import { useId } from 'react'
import { daysLate, type LogEntry, OVERDUE, type Slot, shortDay } from './data'

export function SidePanel({
  dueToday,
  returned,
  onCheckIn,
  remindersSent,
  onRemind,
  log,
}: {
  dueToday: Slot[]
  returned: string[]
  onCheckIn: (code: string) => void
  remindersSent: boolean
  onRemind: () => void
  log: LogEntry[]
}) {
  const id = useId()
  return (
    <aside className="afl-side">
      <section aria-labelledby={`${id}-today`}>
        <h2 id={`${id}-today`}>
          Due back today <span className="afl-count">{dueToday.length - returned.length}</span>
        </h2>
        {dueToday.map((s) => (
          <div key={s.code} className="afl-item">
            <b>
              {s.name} <code>{s.tag}</code>
            </b>
            <span className="afl-sub">{`${s.holder}, slot ${s.code}`}</span>
            {returned.includes(s.code) ? (
              <em className="afl-act done">{`Back in ${s.code}`}</em>
            ) : (
              <button
                type="button"
                className="afl-btn afl-act"
                aria-label={`Check in ${s.name} ${s.tag}`}
                onClick={() => onCheckIn(s.code)}
              >
                Check in
              </button>
            )}
          </div>
        ))}
      </section>

      <section aria-labelledby={`${id}-late`}>
        <h2 id={`${id}-late`}>
          Overdue <span className="afl-count">{OVERDUE.length}</span>
        </h2>
        {OVERDUE.map((o) => (
          <div key={o.tag} className="afl-item overdue">
            <b>
              {o.name} <code>{o.tag}</code>
            </b>
            <span className="afl-sub">{`${o.holder}, due ${shortDay(o.due)}`}</span>
            <span className="afl-sub afl-why">
              {o.leaves === undefined
                ? daysLate(o.due)
                : `${daysLate(o.due)}, leaves ${shortDay(o.leaves)}`}
            </span>
          </div>
        ))}
        {remindersSent ? (
          <p className="afl-sent" role="status">
            {`${OVERDUE.length} reminders sent`}
          </p>
        ) : (
          <button type="button" className="afl-btn ghost" onClick={onRemind}>
            {`Send ${OVERDUE.length} reminders`}
          </button>
        )}
      </section>

      <section aria-labelledby={`${id}-log`}>
        <h2 id={`${id}-log`}>Today at the cage</h2>
        <ul className="afl-log" aria-label="Today at the cage">
          {log.map((e) => (
            <li key={e.id} className={e.time === 'Now' ? 'new' : undefined}>
              <time>{e.time}</time>
              <span>{e.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}
