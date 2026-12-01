import type { CSSProperties } from 'react'
import { type Department, headingOver, used } from './data'
import { amount, whole } from './format'

/** The track runs to 130% of each department's own budget, so the budget line sits at 77%. */
export const TRACK_MAX = 1.3
export const atShare = (share: number) => (share / TRACK_MAX) * 100

const AXIS = [0, 25, 50, 75, 100, 125]

/** Percent marks above the rows, lined up with every row's track. */
export function Axis() {
  return (
    <div className="pu-axis" aria-hidden="true">
      {AXIS.map((p) => (
        <span
          key={p}
          className={p === 100 ? 'b' : undefined}
          style={{ left: `${atShare(p / 100)}%` }}
        >
          {p === 100 ? 'Budget' : `${p}%`}
        </span>
      ))}
    </div>
  )
}

function Status({ d }: { d: Department }) {
  const left = d.budget - used(d)
  if (left < 0) return <span className="pu-warn">Over by {whole(-left)} if approved</span>
  if (headingOver(d))
    return <span className="pu-warn">Heading over by {whole(d.forecast - d.budget)}</span>
  return <span className="pu-free">{whole(left)} free</span>
}

/**
 * One department: spent, ordered and waiting stacked against the budget line, the two term marks
 * showing the pace, and a teal forecast mark for 31 August.
 */
export function DepartmentRow({
  d,
  index,
  selected,
  onSelect,
}: {
  d: Department
  index: number
  selected: boolean
  onSelect: () => void
}) {
  const total = used(d)
  const at = (v: number) => `${atShare(v / d.budget)}%`
  return (
    <button
      type="button"
      className={selected ? 'pu-row sel' : 'pu-row'}
      aria-pressed={selected}
      onClick={onSelect}
      style={{ '--i': index } as CSSProperties}
    >
      <span className="pu-lab">
        <b>{d.name}</b> <span>{d.head}</span> <span>{whole(d.budget)} budget</span>
      </span>
      <span className="pu-plot">
        <span className="pu-nums">
          <span>
            Spent <b>{whole(d.spent)}</b>
          </span>{' '}
          <span>
            Ordered <b>{whole(d.ordered)}</b>
          </span>{' '}
          <span>
            Waiting <b>{d.waiting ? amount(d.waiting) : 'none'}</b>
          </span>{' '}
          <Status d={d} />
        </span>
        <span className="pu-track" aria-hidden="true">
          <span className="pu-stack" style={{ width: at(total) }}>
            <i className="sp" style={{ width: `${(d.spent / total) * 100}%` }} />
            <i className="co" style={{ width: `${(d.ordered / total) * 100}%` }} />
            <i className="pe" style={{ width: `${(d.waiting / total) * 100}%` }} />
          </span>
          <span
            className="pu-fline"
            style={{ left: at(total), width: `calc(${at(d.forecast)} - ${at(total)})` }}
          />
          <span className="pu-budget" style={{ left: `${atShare(1)}%` }} />
          <span className="pu-fore" style={{ left: at(d.forecast) }} />
        </span>
        <span className="pu-under">
          <span className="pu-tick" style={{ left: at(d.terms[0]) }} aria-hidden="true">
            T1
          </span>
          <span className="pu-tick" style={{ left: at(d.terms[1]) }} aria-hidden="true">
            T2
          </span>
          <span className="pu-ftxt" style={{ left: at(d.forecast) }}>
            <span className="pu-sr">Forecast for 31 August </span>
            {whole(d.forecast)}
          </span>
        </span>
      </span>
    </button>
  )
}
