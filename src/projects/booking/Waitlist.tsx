import type { Ref } from 'react'
import { type Block, clock, EARLIER_TODAY, type WaitingPatient } from './data'
import { chairById, firstFit, type LogEntry, waitlistOrder } from './dayBook'

function WaitCard({
  w,
  day,
  onBook,
}: {
  w: WaitingPatient
  day: Block[]
  onBook: (w: WaitingPatient, card: HTMLElement | null) => void
}) {
  const fit = firstFit(w, day)
  const head = (
    <div className="nm">
      <b>{w.name}</b>
      <span className="ph">{w.phone}</span>
    </div>
  )
  if (!w.window) {
    return (
      <li className="bk-wl no-today" data-wait={w.id}>
        {head}
        <span className="no">{`${w.what}. ${w.windowText}.`}</span>
      </li>
    )
  }
  return (
    <li className={`bk-wl${fit ? ' fits' : ''}`} data-wait={w.id}>
      {head}
      <span className="ln">{`${w.what}, ${w.length} min, ${w.whoText}`}</span>
      <span className="ln">{`${w.windowText}. ${fit ? w.since : 'Nothing free yet that fits.'}`}</span>
      {fit && (
        <button
          type="button"
          className="bk-put"
          onClick={(e) => onBook(w, e.currentTarget.closest('li'))}
        >
          {`Book into ${clock(fit.start)} with ${chairById(fit.chair).short}`}
          <span className="bk-sr">{` for ${w.name}`}</span>
        </button>
      )}
    </li>
  )
}

/** Everyone waiting for a sooner visit, those who fit a free slot first, and today's log. */
export function Waitlist({
  day,
  waiting,
  log,
  onBook,
  onReset,
  headingRef,
}: {
  day: Block[]
  waiting: WaitingPatient[]
  log: LogEntry[]
  onBook: (w: WaitingPatient, card: HTMLElement | null) => void
  onReset: () => void
  headingRef: Ref<HTMLHeadingElement>
}) {
  return (
    <aside className="bk-wait" aria-labelledby="bk-wait-h">
      <h2 id="bk-wait-h" ref={headingRef} tabIndex={-1}>
        Waitlist <span>{`${waiting.length} waiting`}</span>
      </h2>
      <p className="bk-wait-lede">Anyone who fits a free slot comes first.</p>
      <ul className="bk-wl-list">
        {waitlistOrder(waiting, day).map((w) => (
          <WaitCard key={w.id} w={w} day={day} onBook={onBook} />
        ))}
      </ul>
      <div className="bk-log" aria-live="polite">
        {log.length ? (
          <>
            {log.map((l) => (
              <p key={l.id}>
                <b>{l.time}</b> <span>{l.text}</span>
              </p>
            ))}
            <button type="button" className="bk-reset" onClick={onReset}>
              Reset the day
            </button>
          </>
        ) : (
          <>
            <p>
              <b>Earlier today</b>
            </p>
            {EARLIER_TODAY.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </>
        )}
      </div>
    </aside>
  )
}
