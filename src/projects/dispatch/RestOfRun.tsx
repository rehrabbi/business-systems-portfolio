import { useId } from 'react'
import { DISPATCH, DONE_BEFORE, HUB, kind, type Stop } from './data'
import { CheckIcon, HubIcon } from './icons'

function Row({ stop }: { stop: Stop }) {
  return (
    <>
      <time>{stop.t}</time>
      <div>
        <b>{stop.addr}</b>
        <span>
          {stop.ret ? (
            <>
              <strong>Collect</strong>, {stop.who}
            </>
          ) : (
            `${stop.who}, ${kind(stop.what)}`
          )}
        </span>
      </div>
      <em>
        <span className="sb-sr">Stop </span>
        {stop.n}
      </em>
    </>
  )
}

const rowClass = (stop: Stop, current: boolean, extra = '') =>
  ['sb-row', current ? 'cur' : '', stop.ret ? 'ret' : '', extra].filter(Boolean).join(' ')

/** Phone three: what is left of the run, in order with times, ending back at the hub. */
export function RestOfRun({
  run,
  cur,
  leaving,
}: {
  run: Stop[]
  cur: number
  leaving: { key: number; index: number } | null
}) {
  const titleId = useId()
  const left = run.length - cur
  const gone = leaving ? run[leaving.index] : undefined
  return (
    <section className="sb-pad" aria-labelledby={titleId}>
      <h3 className="sb-title" id={titleId}>
        Rest of the run
      </h3>
      <p className="sb-sub">
        {left
          ? `${left} stop${left === 1 ? '' : 's'} left, back at the hub about ${HUB.t}`
          : 'Run finished, head back to the hub'}
      </p>
      <div className="sb-list">
        <div className="sb-donebar">
          <b>
            <CheckIcon />
            <span>{DONE_BEFORE + cur} delivered</span>
          </b>
          <span>Show</span>
        </div>
        <ol aria-label="Stops left">
          {leaving && gone ? (
            <li
              key={`gone-${leaving.key}`}
              className={rowClass(gone, true, 'leave')}
              aria-hidden="true"
            >
              <Row stop={gone} />
            </li>
          ) : null}
          {run.slice(cur).map((s, i) => (
            <li key={s.id} className={rowClass(s, i === 0)}>
              <Row stop={s} />
            </li>
          ))}
          <li className="sb-row hubrow">
            <time>{HUB.t}</time>
            <div>
              <b>Back at the hub</b>
              <span>
                {HUB.addr}, {HUB.next}
              </span>
            </div>
            <em>
              <HubIcon />
            </em>
          </li>
        </ol>
      </div>
      <div className="sb-hub">
        <span>
          <b>Dispatch</b>, {DISPATCH.who}
        </span>
        <span>Ring {DISPATCH.phone}</span>
      </div>
    </section>
  )
}
