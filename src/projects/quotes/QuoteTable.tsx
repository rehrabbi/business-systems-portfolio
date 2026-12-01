import {
  dueLabel,
  dueNote,
  OFFICE,
  type Quote,
  type QuoteStatus,
  quoteNumber,
  STATUS_LABEL,
  STATUSES,
  timesLabel,
  whole,
} from './data'
import { StatusIcon } from './icons'

export type Filter = 'all' | QuoteStatus

export function StatusTabs({
  quotes,
  filter,
  onFilter,
}: {
  quotes: Quote[]
  filter: Filter
  onFilter: (f: Filter) => void
}) {
  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: quotes.length },
    ...STATUSES.map((s) => ({
      key: s.key,
      label: s.label,
      count: quotes.filter((q) => q.status === s.key).length,
    })),
  ]
  return (
    <fieldset className="qb-tabs" aria-label="Filter by status">
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          className="qb-tab"
          aria-pressed={filter === t.key}
          onClick={() => onFilter(t.key)}
        >
          {t.label}
          <b className="qb-count">{t.count}</b>
        </button>
      ))}
    </fieldset>
  )
}

function Status({ quote }: { quote: Quote }) {
  if (quote.justViewed) {
    // Sent rolls up out of sight and Viewed takes its place; without motion it is simply Viewed.
    return (
      <span className="qb-roll">
        <i>
          <span className="qb-st" aria-hidden="true">
            <StatusIcon status="sent" />
            Sent
          </span>
          <span className="qb-st">
            <StatusIcon status="viewed" />
            Viewed
          </span>
        </i>
      </span>
    )
  }
  return (
    <span className={`qb-st ${quote.status === 'accepted' ? 'qb-acc' : ''}`}>
      <StatusIcon status={quote.status} />
      {STATUS_LABEL[quote.status]}
    </span>
  )
}

function Views({ quote }: { quote: Quote }) {
  if (quote.views === null) return <span className="qb-mute">Not sent</span>
  if (quote.justViewed) {
    return (
      <span className="qb-roll">
        <i>
          <span aria-hidden="true">{timesLabel(quote.views - 1)}</span>
          <span>{timesLabel(quote.views)}</span>
        </i>
      </span>
    )
  }
  return <>{timesLabel(quote.views)}</>
}

function Due({ quote, done }: { quote: Quote; done: boolean }) {
  const fu = quote.followUp
  if (!fu) {
    return (
      <td className="qb-due qb-done">
        None<small className="qb-sub">{quote.noFollowUp}</small>
      </td>
    )
  }
  if (done) {
    return (
      <td className="qb-due qb-done">
        <b className="qb-due-what">Done today</b>
        <small className="qb-sub">
          {fu.action}, by {OFFICE.split(' ')[0]}
        </small>
      </td>
    )
  }
  return (
    <td className={`qb-due ${fu.day < 0 ? 'qb-late' : ''}`}>
      <b className="qb-due-what">
        {fu.action}, {dueLabel(fu.day)}
      </b>
      <small className="qb-sub">{dueNote(fu.day)}</small>
    </td>
  )
}

export function QuoteTable({
  quotes,
  filter,
  done,
  fresh,
}: {
  quotes: Quote[]
  filter: Filter
  done: ReadonlySet<number>
  /** Numbers issued in this visit, so their rows can arrive gently. */
  fresh: ReadonlySet<number>
}) {
  const shown = quotes.filter((q) => filter === 'all' || q.status === filter)
  return (
    <table className="qb-tbl" aria-label="Quotes">
      <colgroup>
        <col style={{ width: 120 }} />
        <col />
        <col style={{ width: 108 }} />
        <col style={{ width: 134 }} />
        <col style={{ width: 122 }} />
        <col style={{ width: 180 }} />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">Number</th>
          <th scope="col">Customer and job</th>
          <th scope="col" className="qb-val">
            Value
          </th>
          <th scope="col">Status</th>
          <th scope="col">Viewed</th>
          <th scope="col">Next follow-up</th>
        </tr>
      </thead>
      <tbody>
        {shown.map((q) => (
          <tr
            key={q.no}
            className={`${q.justViewed ? 'qb-just' : ''} ${fresh.has(q.no) ? 'qb-fresh' : ''}`}
          >
            <td className="qb-no">{quoteNumber(q.no)}</td>
            <td className="qb-who">
              <b className="qb-name">{q.customer}</b>
              <small className="qb-sub">{q.job}</small>
            </td>
            <td className="qb-val">
              {q.value === null ? <span className="qb-mute">To price</span> : whole(q.value)}
              {q.valueNote ? <small className="qb-sub">{q.valueNote}</small> : null}
            </td>
            <td>
              <Status quote={q} />
              <small className="qb-sub">{q.statusNote}</small>
            </td>
            <td className="qb-views">
              <Views quote={q} />
              <small className="qb-sub">{q.viewNote}</small>
            </td>
            <Due quote={q} done={done.has(q.no)} />
          </tr>
        ))}
      </tbody>
    </table>
  )
}
