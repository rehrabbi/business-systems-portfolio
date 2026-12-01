import type { CSSProperties } from 'react'
import {
  type CorrectionNote,
  DAYS,
  dayTotals,
  dur,
  POST,
  PRE,
  type RotaRow,
  rowTotals,
  type Shift,
  shiftInfo,
  WEEK_LABEL,
  waitingNote,
} from './data'

export type Pick = { row: number; day: number }

/** A note on its way off the sheet after the manager has decided. */
export type Leaving = Pick & { note: CorrectionNote }

export const keyOf = (p: Pick) => `${p.row}-${p.day}`

function Note({
  note,
  leaving,
  onGone,
}: {
  note: CorrectionNote
  leaving?: boolean
  onGone?: () => void
}) {
  const cls = [
    'hh-note',
    note.tilt === 'right' ? 'hh-note-r' : '',
    note.edge ? 'hh-note-edge' : '',
    leaving ? 'hh-note-gone' : '',
  ]
  return (
    <span
      className={cls.filter(Boolean).join(' ')}
      aria-hidden="true"
      onAnimationEnd={leaving ? onGone : undefined}
    >
      {note.text}
    </span>
  )
}

function ShiftButton({
  shift,
  name,
  day,
  selected,
  order,
  draw,
  redrawn,
  onPick,
}: {
  shift: Shift
  name: string
  day: number
  selected: boolean
  order: number
  draw: boolean
  redrawn: boolean
  onPick: () => void
}) {
  const x = shiftInfo(shift)
  const span = x.plan + PRE + POST
  const pct = (t: number) => ((t - x.start + PRE) / span) * 100
  const end = x.out ?? x.end
  const waiting = waitingNote(shift)
  const label = `${name}, ${DAYS[day]?.long ?? ''}${waiting ? ', correction request' : ''}`
  const lineStyle = {
    '--i': order,
    left: `${pct(x.in)}%`,
    width: `${pct(end) - pct(x.in)}%`,
    ...(redrawn ? { animationDelay: '140ms' } : {}),
  } as CSSProperties

  return (
    <button
      type="button"
      className={`hh-shift${selected ? ' hh-sel' : ''}`}
      aria-pressed={selected}
      onClick={onPick}
    >
      <span className="sr-only">{label}: </span>
      <span className="hh-plan">
        <b>{shift.cafe}</b>
        {shift.planStart} to {shift.planEnd}
      </span>
      <span className="hh-bar" aria-hidden="true">
        <i
          className="hh-pl"
          style={{ left: `${pct(x.start)}%`, width: `${pct(x.end) - pct(x.start)}%` }}
        />
        <i
          key={`${shift.clockIn}-${shift.clockOut ?? 'open'}`}
          className={`hh-ac${x.out === null ? ' hh-open' : ''}`}
          data-draw={draw ? 'on' : 'off'}
          style={lineStyle}
        />
      </span>
      <span className="hh-act">
        {x.lateIn ? <b>{shift.clockIn}</b> : shift.clockIn} to{' '}
        {x.out === null ? (
          <b>no out</b>
        ) : x.earlyOut || x.over ? (
          <b>{shift.clockOut}</b>
        ) : (
          shift.clockOut
        )}
      </span>
    </button>
  )
}

export function RotaGrid({
  rota,
  selected,
  leaving,
  redrawn,
  draw,
  onPick,
  onGone,
}: {
  rota: RotaRow[]
  selected: Pick
  leaving: Leaving | null
  redrawn: ReadonlySet<string>
  draw: boolean
  onPick: (p: Pick) => void
  onGone: () => void
}) {
  let order = 0
  return (
    <table className="hh-grid" aria-label={`Rota, ${WEEK_LABEL}`}>
      <thead className="hh-rows">
        <tr className="hh-row">
          <th scope="col" className="hh-dh">
            <span className="hh-sr">Person</span>
          </th>
          {DAYS.map((d) => (
            <th scope="col" className="hh-dh" key={d.long}>
              {d.short} <span>{d.date}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="hh-rows">
        {rota.map((r, ri) => {
          const t = rowTotals(r)
          return (
            <tr className="hh-row" key={r.name}>
              <th scope="row" className="hh-who">
                <b>{r.name}</b>
                <span>
                  {t.shifts} shifts, {dur(t.planned)} planned
                </span>
                <em>
                  {dur(t.clocked)} clocked{t.open ? `, ${t.open} open` : ''}
                </em>
              </th>
              {r.days.map((shift, d) => {
                const day = DAYS[d]?.long ?? String(d)
                if (!shift) {
                  return (
                    <td className="hh-cell hh-off" key={day}>
                      Off
                    </td>
                  )
                }
                const pick = { row: ri, day: d }
                const note = waitingNote(shift)
                const going = leaving && keyOf(leaving) === keyOf(pick) ? leaving.note : null
                return (
                  <td className="hh-cell" key={day}>
                    <ShiftButton
                      shift={shift}
                      name={r.name}
                      day={d}
                      selected={keyOf(selected) === keyOf(pick)}
                      order={order++}
                      draw={draw}
                      redrawn={redrawn.has(keyOf(pick))}
                      onPick={() => onPick(pick)}
                    />
                    {note ? <Note note={note} /> : null}
                    {going ? <Note note={going} leaving onGone={onGone} /> : null}
                  </td>
                )
              })}
            </tr>
          )
        })}
      </tbody>
      <tfoot className="hh-rows">
        <tr className="hh-row">
          <th scope="row" className="hh-sum">
            <b>Day total</b>
          </th>
          {DAYS.map((d, i) => {
            const t = dayTotals(rota, i)
            return (
              <td className="hh-sum" key={d.long} data-testid={`day-total-${i}`}>
                <b>{dur(t.clocked)}</b>
                {t.open ? `, ${t.open} open` : ` of ${dur(t.planned)}`}
              </td>
            )
          })}
        </tr>
      </tfoot>
    </table>
  )
}
