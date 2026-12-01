import { useId } from 'react'
import type { LogEntry } from './data'
import { type CoverageModel, dayMonth, toDate, type WeekState } from './desk'

const WEEK_WORDS: Record<WeekState, string> = {
  in: 'In',
  away: 'Away',
  wait: 'Asked, not decided',
}

/** A change to show: the weeks of one team that a decision just moved. */
export interface Bump {
  team: string
  weeks: ReadonlySet<number>
  /** Counts up with each decision, so the same weeks can bump again. */
  n: number
}

/** One team's fifteen weeks: a square per person per week and the number who are in for sure. */
export function TeamCoverage({
  model,
  highlight,
  bump,
}: {
  model: CoverageModel
  highlight: ReadonlySet<number>
  bump: Bump | null
}) {
  const id = useId()
  const hi = (i: number, base = '') => [base, highlight.has(i) ? 'lv-hi' : ''].filter(Boolean)
  const cls = (i: number, base = '') => hi(i, base).join(' ') || undefined

  return (
    <section className="lv-team" aria-labelledby={`${id}-h`}>
      <h3 id={`${id}-h`}>
        {model.name}
        <span className="lv-team-size">{model.size} people</span>
      </h3>
      <table className="lv-wg" aria-label={`${model.name}, week by week`}>
        <thead>
          <tr>
            <td />
            {model.weeks.map((w, i) => (
              <th key={w.label} scope="col" className={cls(i, 'lv-mo')}>
                <span aria-hidden="true">{w.month}</span>
                <span className="lv-sr">{w.label}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {model.rows.map((row) => (
            <tr key={row.person.id}>
              <th scope="row" className="lv-ini">
                <span aria-hidden="true">{row.person.id}</span>
                <span className="lv-sr">{row.person.name}</span>
              </th>
              {model.weeks.map((w, i) => {
                const st = row.states[i] ?? 'in'
                return (
                  <td key={w.label} className={cls(i)}>
                    <i className={`lv-sq lv-sq-${st}`} aria-hidden="true" />
                    <span className="lv-sr">{WEEK_WORDS[st]}</span>
                  </td>
                )
              })}
            </tr>
          ))}
          <tr>
            <th scope="row" className="lv-ini">
              In
            </th>
            {model.weeks.map((w, i) => {
              const bumped = bump !== null && bump.team === model.team && bump.weeks.has(i)
              return (
                <td
                  key={bumped ? `${w.label}-${bump?.n}` : w.label}
                  className={cls(
                    i,
                    ['lv-ct', w.risk ? 'lv-risky' : '', bumped ? 'lv-bump' : '']
                      .filter(Boolean)
                      .join(' '),
                  )}
                >
                  {w.inCount}
                </td>
              )
            })}
          </tr>
        </tbody>
      </table>
      {/* The week dates again under the numbers, for the eye; the table headers name them. */}
      <div className="lv-wg lv-wg-dates" aria-hidden="true">
        <span />
        {model.weeks.map((w, i) => (
          <span key={w.label} className={cls(i, `lv-wd${w.deadline ? ' lv-dl' : ''}`)}>
            {w.date}
          </span>
        ))}
      </div>
      <p className="lv-dls">
        Deadlines:{' '}
        {model.deadlines.map((d, i) => (
          <span key={d.date}>
            {i > 0 ? ', ' : ''}
            <b>{d.label}</b> {dayMonth(toDate(d.date))}
          </span>
        ))}
      </p>
    </section>
  )
}

/** The decisions made today, newest first. */
export function DecidedLog({ entries, fresh }: { entries: LogEntry[]; fresh: string | null }) {
  const id = useId()
  return (
    <section className="lv-log" aria-labelledby={id}>
      <h2 id={id}>Decided today</h2>
      <ul aria-label="Decided today" aria-live="polite">
        {entries.map((e) => (
          <li key={e.id} className={e.id === fresh ? 'lv-new' : undefined}>
            {e.time}{' '}
            <b className={e.approved ? 'lv-y' : 'lv-n'}>{e.approved ? 'Approved' : 'Declined'}</b>{' '}
            {e.name}, {e.dates}
          </li>
        ))}
      </ul>
    </section>
  )
}
