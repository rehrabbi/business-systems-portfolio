import type { Ref } from 'react'
import { DONE_BEFORE, distance, HUB, RIDER, type Stop, TOTAL_STOPS } from './data'
import { InfoIcon, MiniMap, NavIcon, PhoneIcon, TurnIcon } from './icons'

/** The card for one stop, or the "back to the hub" card once the run is finished. */
function StopCard({
  stop,
  className,
  goRef,
  headRef,
  onDone,
}: {
  stop: Stop | undefined
  className: string
  goRef?: Ref<HTMLButtonElement>
  headRef?: Ref<HTMLHeadingElement>
  onDone?: () => void
}) {
  if (!stop) {
    return (
      <div className={className}>
        <div className="sb-next">
          <span>Run finished</span>
          <b>
            {TOTAL_STOPS} of {TOTAL_STOPS}
          </b>
        </div>
        <h3 className="sb-addr" ref={headRef} tabIndex={-1}>
          Back to the hub
        </h3>
        <p className="sb-extra">{HUB.addr}</p>
        <div className="sb-who">
          <b>All {TOTAL_STOPS} stops done</b>
          <span>Proof sent to dispatch for every stop</span>
        </div>
        <div className="sb-acts">
          <button type="button" className="sb-btn">
            <PhoneIcon />
            Call hub
          </button>
          <button type="button" className="sb-btn dark">
            <NavIcon />
            Navigate
          </button>
        </div>
      </div>
    )
  }
  return (
    <div className={className}>
      <div className="sb-next">
        <span>Next stop {stop.n}</span>
        <b>
          {distance(stop.far)}, arrive {stop.t}
        </b>
      </div>
      <h3 className="sb-addr" ref={headRef} tabIndex={-1}>
        {stop.addr}
      </h3>
      <p className="sb-extra">{stop.extra}</p>
      <div className="sb-who">
        <b>{stop.who}</b>
        <span>
          {stop.id}, {stop.what.toLowerCase()}
        </span>
      </div>
      <div className="sb-note">
        <InfoIcon />
        <span>{stop.note}</span>
      </div>
      <div className="sb-dir">
        <p>
          <TurnIcon />
          {stop.go}
        </p>
        <div>
          <MiniMap />
        </div>
      </div>
      <div className="sb-acts">
        <button type="button" className="sb-btn">
          <PhoneIcon />
          Call
        </button>
        <button type="button" className="sb-btn dark">
          <NavIcon />
          Navigate
        </button>
      </div>
      <button type="button" className="sb-btn go" ref={goRef} onClick={onDone}>
        {stop.ret ? 'Mark collected' : 'Mark delivered'}
      </button>
    </div>
  )
}

/** Phone one: the run's progress and the one stop that matters now. */
export function NextStop({
  run,
  cur,
  leaving,
  animate,
  onDone,
  goRef,
  headRef,
}: {
  run: Stop[]
  cur: number
  /** The stop that was just finished, sliding away over the new one. */
  leaving: { key: number; index: number } | null
  /** False on first draw, so the opening card does not scale in. */
  animate: boolean
  onDone: () => void
  goRef: Ref<HTMLButtonElement>
  headRef: Ref<HTMLHeadingElement>
}) {
  const done = DONE_BEFORE + cur
  const gone = leaving ? run[leaving.index] : undefined
  return (
    <section className="sb-pad" aria-label="Next stop">
      <div className="sb-run">
        <span>
          <b>{RIDER.name}</b>, run {RIDER.run}
        </span>
        <span>
          {done} of {TOTAL_STOPS} delivered
        </span>
      </div>
      <div className="sb-segs" aria-hidden="true">
        {Array.from({ length: TOTAL_STOPS }, (_, i) => i + 1).map((n) => (
          <i key={n} className={n <= done ? 'done' : n === done + 1 ? 'cur' : undefined} />
        ))}
      </div>
      <div className="sb-wrap">
        <StopCard
          key={`stop-${cur}`}
          stop={run[cur]}
          className={animate ? 'sb-card in' : 'sb-card'}
          goRef={goRef}
          headRef={headRef}
          onDone={onDone}
        />
        {leaving && gone ? (
          <div className="sb-ghost" key={`ghost-${leaving.key}`} aria-hidden="true" inert>
            <StopCard stop={gone} className="sb-card" />
          </div>
        ) : null}
      </div>
    </section>
  )
}
