import type { Ref } from 'react'
import { againstPlan, CAFES, dur, type RotaDay, type Shift, shiftInfo, waitingNote } from './data'

function decisionLabels(shift: Shift): string | null {
  const note = waitingNote(shift)
  if (!note) return null
  const { field, time } = note.fix
  if (field === 'in') return `Accept in at ${time}`
  return shift.clockOut ? `Approve out at ${time}` : `Set out to ${time}`
}

/** The strip under the sheet: one shift's exact minutes, and any correction waiting on it. */
export function ShiftDetail({
  name,
  day,
  shift,
  headingRef,
  onDecide,
}: {
  name: string
  day: RotaDay
  shift: Shift
  headingRef?: Ref<HTMLHeadingElement>
  onDecide: (accept: boolean) => void
}) {
  const x = shiftInfo(shift)
  const note = waitingNote(shift)
  const what = againstPlan(shift)
  const accept = decisionLabels(shift)
  const known = x.total !== null && x.brk !== null

  return (
    <section className="hh-detail" aria-label="Shift details">
      <h2 ref={headingRef} tabIndex={-1}>
        {name}
        <span>
          {day.medium}, {CAFES[shift.cafe]}, {shift.planStart} to {shift.planEnd}
        </span>
      </h2>
      <dl className="hh-facts" aria-live="polite">
        <div>
          <dt>Clocked</dt>
          <dd>
            {shift.clockIn} to {shift.clockOut ?? '?'}
          </dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>{known && x.total !== null ? dur(x.total) : '?'}</dd>
        </div>
        <div>
          <dt>Break</dt>
          <dd>{known ? (x.brk ? '1 h' : 'none') : '?'}</dd>
        </div>
        <div>
          <dt>Worked</dt>
          <dd>{known && x.total !== null && x.brk !== null ? dur(x.total - x.brk) : '?'}</dd>
        </div>
        {note ? (
          <div className="hh-req">
            <dt>{what}. Their note:</dt>
            <dd>
              <q>{note.text}</q>
            </dd>
          </div>
        ) : (
          <div>
            <dt>Against the plan</dt>
            <dd>{shift.note?.decided ?? what}</dd>
          </div>
        )}
      </dl>
      {accept ? (
        <div className="hh-do">
          <button type="button" className="hh-btn" onClick={() => onDecide(true)}>
            {accept}
          </button>
          <button type="button" className="hh-btn hh-ghost" onClick={() => onDecide(false)}>
            Keep the record
          </button>
        </div>
      ) : null}
    </section>
  )
}
