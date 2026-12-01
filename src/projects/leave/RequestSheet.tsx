import { type Ref, useId } from 'react'
import { type Leave, type LeaveRequest, TEAMS } from './data'
import { type DayState, personById, sheetModel, span } from './desk'

const STATE_WORDS: Record<DayState, string> = {
  in: 'In',
  away: 'Away, approved',
  req: 'This request',
  wait: 'Another request',
  hol: 'Public holiday',
}

export type Decision = 'ok' | 'no'

/** One request sheet: who, the dates, the balance, the team on those days and the decision. */
export function RequestSheet({
  request,
  leaves,
  position,
  total,
  reason,
  needReason = false,
  className = '',
  sheetRef,
  onReason,
  onDecide,
}: {
  request: LeaveRequest
  leaves: Leave[]
  position: number
  total: number
  reason: string
  needReason?: boolean
  className?: string
  sheetRef?: Ref<HTMLElement>
  onReason?: (value: string) => void
  onDecide?: (decision: Decision) => void
}) {
  const id = useId()
  const s = sheetModel(request, leaves)
  const cols = `150px repeat(${s.days.length}, minmax(0, 1fr))`
  const cell = (deadline: boolean, weekStart: boolean, extra = '') =>
    [extra, deadline ? 'lv-dlc' : '', weekStart ? 'lv-wkgap' : ''].filter(Boolean).join(' ')

  return (
    <article
      ref={sheetRef}
      tabIndex={-1}
      className={`lv-sheet ${className}`}
      aria-label={`Request from ${s.person.name}`}
    >
      <div className="lv-sh">
        <i aria-hidden="true">{s.person.id}</i>
        <b>{s.person.name}</b>
        <span>
          {s.person.role}, {s.team}
        </span>
        <small>
          {request.sent}
          <br />
          {position} of {total} on the stack
        </small>
      </div>

      <div className="lv-dates">
        <h2>{s.title}</h2>
        <p>
          <b>{s.workDays} working days.</b> {s.firstName} has {s.daysLeft} days left,{' '}
          {s.daysLeft - s.workDays} after this.
        </p>
      </div>

      <p className="lv-note">
        <b>{s.firstName}:</b> {request.note}
      </p>

      <div className="lv-cov">
        <h3 id={`${id}-cov`}>
          {s.team} on those days
          <span className="lv-key" aria-hidden="true">
            <span>
              <i className="lv-k-in" />
              In
            </span>
            <span>
              <i className="lv-k-away" />
              Away, approved
            </span>
            <span>
              <i className="lv-k-req" />
              This request
            </span>
            <span>
              <i className="lv-k-wait" />
              Another request
            </span>
          </span>
        </h3>
        <table
          className="lv-grid"
          aria-labelledby={`${id}-cov`}
          style={{ gridTemplateColumns: cols }}
        >
          <thead>
            <tr>
              <td className="lv-nm" />
              {s.days.map((d) => (
                <th key={d.key} scope="col" className={cell(d.deadline, d.weekStart, 'lv-h')}>
                  {d.weekday}
                  <b className="lv-h-date">{d.label}</b>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.rows.map((row) => (
              <tr key={row.person.id}>
                <th scope="row" className={`lv-nm${row.isRequester ? ' lv-me' : ''}`}>
                  {row.person.name}
                </th>
                {s.days.map((d, i) => {
                  const st = row.states[i] ?? 'in'
                  return (
                    <td key={d.key} className={cell(d.deadline, d.weekStart)}>
                      <i className={`lv-st-${st}`} aria-hidden="true" />
                      <span className="lv-sr">{STATE_WORDS[st]}</span>
                    </td>
                  )
                })}
              </tr>
            ))}
            <tr>
              <th scope="row" className="lv-nm lv-in">
                In
              </th>
              {s.days.map((d) => (
                <td
                  key={d.key}
                  className={cell(d.deadline, d.weekStart, `lv-in${d.risk ? ' lv-risky' : ''}`)}
                >
                  {d.inCount}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="lv-foot">
        <p className={`lv-risk${s.risk.bad ? ' lv-bad' : ''}`}>
          <span>
            {s.risk.lead ? <b className="lv-risk-lead">{s.risk.lead}</b> : null}
            {s.risk.lead ? ' ' : ''}
            {s.risk.text}
          </span>
        </p>
        <div className="lv-dec">
          <label>
            Reason, sent to {s.firstName}
            <textarea
              value={reason}
              aria-invalid={needReason || undefined}
              className={needReason ? 'lv-need' : ''}
              placeholder={
                needReason
                  ? `Write a reason for ${s.firstName} first`
                  : 'Only needed if you decline'
              }
              onChange={(e) => onReason?.(e.target.value)}
            />
          </label>
          <button type="button" className="lv-b" onClick={() => onDecide?.('no')}>
            Decline
          </button>
          <button type="button" className="lv-b lv-ok" onClick={() => onDecide?.('ok')}>
            Approve {s.workDays} days
          </button>
        </div>
      </div>
    </article>
  )
}

/** The sheets underneath, showing just their bottom edge. */
export function Peeks({ requests }: { requests: LeaveRequest[] }) {
  if (!requests.length) return null
  return (
    <ul className="lv-peeks" aria-label="Next on the stack">
      {requests.map((r, i) => {
        const p = personById(r.person)
        return (
          <li key={r.id} className="lv-peek" data-k={i + 1}>
            <span>
              <b>{p.name}</b>, {span(r.start, r.end)}
            </span>
            <span>{TEAMS[p.team]}</span>
          </li>
        )
      })}
    </ul>
  )
}
