import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import { DAYS, decide, ROTA, type RotaRow, waitingNote } from './data'
import { keyOf, type Leaving, type Pick, RotaGrid } from './RotaGrid'
import { ShiftDetail } from './ShiftDetail'
import { TopBar } from './TopBar'

/** Theo's Saturday, with his sticky note, is open when the wall first loads. */
const FIRST: Pick = { row: 1, day: 5 }

/**
 * The rota wall: last week's printed rota made live. A pale block is the planned shift, the blue
 * line is clock-in to clock-out, and sticky notes are correction requests waiting for a decision.
 * `still` draws every line at once (for the before-and-after view and slides).
 */
export function RotaWall({ still = false }: { still?: boolean }) {
  const reduce = usePrefersReducedMotion()
  const [rota, setRota] = useState<RotaRow[]>(ROTA)
  const [selected, setSelected] = useState<Pick>(FIRST)
  const [leaving, setLeaving] = useState<Leaving | null>(null)
  const [redrawn, setRedrawn] = useState<ReadonlySet<string>>(() => new Set())
  const heading = useRef<HTMLHeadingElement>(null)
  const draw = !still && !reduce

  // A note that never reports the end of its animation is cleared anyway.
  useEffect(() => {
    if (!leaving) return
    const t = setTimeout(() => setLeaving(null), 700)
    return () => clearTimeout(t)
  }, [leaving])

  const row = rota[selected.row]
  const shift = row?.days[selected.day]
  const day = DAYS[selected.day]
  const shifts = rota.flatMap((r) => r.days.filter(Boolean)).length
  const waiting = rota.flatMap((r) => r.days.filter((x) => waitingNote(x))).length

  const onDecide = (accept: boolean) => {
    if (!shift) return
    const note = waitingNote(shift)
    if (!note) return
    const at = selected
    setRota((all) =>
      all.map((r, ri) =>
        ri !== at.row
          ? r
          : { ...r, days: r.days.map((x, d) => (d === at.day && x ? decide(x, accept) : x)) },
      ),
    )
    setLeaving(draw ? { ...at, note } : null)
    if (accept) setRedrawn((done) => new Set(done).add(keyOf(at)))
    heading.current?.focus()
  }

  return (
    <div className="hh-wall">
      <TopBar />
      <div className="hh-paper">
        <i className="hh-pin" style={{ left: 18 }} />
        <i className="hh-pin" style={{ right: 18 }} />
        <div className="hh-head">
          <h2>
            Last week, all three cafés
            <small>
              Harbor St, Mill Lane and Quayside. {shifts} shifts, {waiting} correction{' '}
              {waiting === 1 ? 'request' : 'requests'} waiting.
            </small>
          </h2>
          <ul className="hh-key" aria-label="Key">
            <li>
              <i className="hh-k-plan" />
              Planned shift
            </li>
            <li>
              <i className="hh-k-act" />
              Clocked in to out
            </li>
            <li>
              <i className="hh-k-note" />
              Correction request
            </li>
          </ul>
        </div>
        <RotaGrid
          rota={rota}
          selected={selected}
          leaving={leaving}
          redrawn={redrawn}
          draw={draw}
          onPick={setSelected}
          onGone={() => setLeaving(null)}
        />
      </div>
      {row && shift && day ? (
        <ShiftDetail
          name={row.name}
          day={day}
          shift={shift}
          headingRef={heading}
          onDecide={onDecide}
        />
      ) : null}
    </div>
  )
}
