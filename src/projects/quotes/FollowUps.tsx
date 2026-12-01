import { useId } from 'react'
import { dayHeading, type Quote, quoteNumber, shortDate, WEEK_DAYS } from './data'

interface Group {
  key: string
  name: string
  date: string
  tone: 'late' | 'today' | ''
  items: Quote[]
}

function groups(quotes: Quote[]): Group[] {
  const withFollowUp = quotes.filter((q) => q.followUp)
  const late = withFollowUp.filter((q) => (q.followUp?.day ?? 0) < 0)
  const out: Group[] = [{ key: 'late', name: 'Overdue', date: '', tone: 'late', items: late }]
  for (const day of WEEK_DAYS) {
    const heading = dayHeading(day)
    out.push({
      key: `day-${day}`,
      name: day === 0 ? 'Today' : heading.name,
      date: day === 0 ? shortDate(0) : heading.date,
      tone: day === 0 ? 'today' : '',
      items: withFollowUp.filter((q) => q.followUp?.day === day),
    })
  }
  return out.filter((g) => g.items.length > 0)
}

/** This week's follow-ups as a timeline, overdue first; ticking one marks it done in the book. */
export function FollowUps({
  quotes,
  done,
  onToggle,
}: {
  quotes: Quote[]
  done: ReadonlySet<number>
  onToggle: (no: number) => void
}) {
  const id = useId()
  const all = quotes.filter((q) => q.followUp)
  const open = all.filter((q) => !done.has(q.no))
  const late = open.filter((q) => (q.followUp?.day ?? 0) < 0).length
  const first = shortDate(0).split(' ')
  const last = shortDate(4).split(' ')

  return (
    <aside className="qb-side" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>Follow-ups this week</h2>
      <p>
        {first[0]} {first[1]} to {last[0]} {last[1]} June.{' '}
        <b className="qb-side-fig">{open.length} to do</b>,{' '}
        {late ? <b className="qb-side-fig qb-side-late">{late} overdue</b> : 'nothing overdue'}.
      </p>
      <div className="qb-line">
        {groups(quotes).map((g) => (
          <div key={g.key} className="qb-group">
            <h3 className={`qb-day ${g.tone ? `qb-day-${g.tone}` : ''}`}>
              {g.name} {g.date ? <span className="qb-day-date">{g.date}</span> : null}
            </h3>
            <ul aria-label={g.date ? `${g.name}, ${g.date}` : g.name}>
              {g.items.map((q) => {
                const fu = q.followUp
                if (!fu) return null
                const isDone = done.has(q.no)
                return (
                  <li key={q.no}>
                    <label
                      className={`qb-fu ${fu.day < 0 ? 'qb-fu-late' : ''} ${isDone ? 'qb-fu-done' : ''}`}
                    >
                      <span className="qb-box">
                        <input type="checkbox" checked={isDone} onChange={() => onToggle(q.no)} />
                        <span className="qb-tick" aria-hidden="true" />
                      </span>
                      <b className="qb-fu-what">
                        {fu.action} {q.customer}
                      </b>
                      <small className="qb-fu-note">
                        {quoteNumber(q.no)}, {fu.note}
                      </small>
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  )
}
