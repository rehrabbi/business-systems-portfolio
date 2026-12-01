import type { ReactNode } from 'react'
import {
  type Block,
  CHAIRS,
  clock,
  DAY_END,
  DAY_START,
  NOW,
  PX_PER_MIN,
  type WaitingPatient,
} from './data'
import { chairSummary, fits } from './dayBook'

const HOURS: number[] = Array.from(
  { length: (DAY_END - DAY_START) / 60 },
  (_, i) => DAY_START / 60 + i,
)

function Check() {
  return (
    <svg className="ck" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="#7d9384" strokeWidth="1.4" />
      <path
        d="M5 8.2l2 2 4-4.4"
        stroke="#4f6157"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const Sr = ({ children }: { children: string }) => <span className="bk-sr">{children}</span>

function freedLine(b: Block, waiting: WaitingPatient[]) {
  const n = waiting.filter((w) => fits(w, b)).length
  const who =
    b.patient && b.end - b.start >= 60 ? `${b.patient} cancelled at ${b.cancelledAt}. ` : ''
  const fitText = n
    ? `${n} on the waitlist fit${n === 1 ? 's' : ''}.`
    : 'Nobody on the waitlist fits.'
  return `${who}${fitText}`
}

/** One block in a chair's column, drawn where it sits against the clock. */
function DayBlock({
  b,
  waiting,
  fresh,
  onFree,
}: {
  b: Block
  waiting: WaitingPatient[]
  fresh: boolean
  onFree: (id: string) => void
}) {
  const length = b.end - b.start
  const times = `${clock(b.start)} to ${clock(b.end)}`
  const short = length <= 30
  const style = {
    top: `${(b.start - DAY_START) * PX_PER_MIN + 1}px`,
    height: `${length * PX_PER_MIN - 2}px`,
  }
  const li = (cls: string, children: ReactNode) => (
    <li className={`bk-blk ${cls}`} style={style} data-block={b.id}>
      {children}
    </li>
  )

  switch (b.kind) {
    case 'lunch':
      return li('lunch short', <span className="tr">Lunch</span>)
    case 'hold':
      return li(
        'hold short',
        <>
          <span className="tr">Kept for emergencies</span>
          <span className="tm">{times}</span>
        </>,
      )
    case 'open':
      return li(
        'open short',
        <>
          <span className="tr">{`Open, ${length} min`}</span>
          <span className="tm">{times}</span>
        </>,
      )
    case 'freed':
      return li(
        'freed',
        <>
          <b>{`Free ${times}`}</b>
          <span className="tr">{freedLine(b, waiting)}</span>
        </>,
      )
    case 'pending':
      return li(
        'pending',
        <>
          <span className="who">
            <b>{b.patient}</b>
            <span className="tr">{b.what}</span>
          </span>
          <button type="button" className="bk-free" onClick={() => onFree(b.id)}>
            Free this slot<Sr>{` for ${b.patient}`}</Sr>
          </button>
        </>,
      )
    case 'noshow':
      return li(
        'noshow short',
        <>
          <b>{b.patient}</b>
          <span className="tr">{b.what}</span>
          <span className="tm">{clock(b.start)}</span>
        </>,
      )
    default:
      break
  }

  const status = b.end <= NOW ? 'done' : b.start <= NOW ? 'chair' : ''
  const cls = [status, short ? 'short' : '', fresh ? 'fresh' : ''].filter(Boolean).join(' ')
  if (short) {
    return li(
      cls,
      <>
        {status === 'done' && <Check />}
        {status === 'done' && <Sr>Done, </Sr>}
        {status === 'chair' && <Sr>In the chair, </Sr>}
        <b>{b.patient}</b>
        <span className="tr">{b.what}</span>
        {status === 'done' ? <Sr>{`, ${times}`}</Sr> : <span className="tm">{times}</span>}
      </>,
    )
  }
  return li(
    cls,
    <>
      {status === 'done' && <Sr>Done, </Sr>}
      <b>{b.patient}</b>
      {status === 'chair' ? (
        <span className="tag">In the chair</span>
      ) : (
        <span className="tm">{times}</span>
      )}
      <span className="tr">{b.what}</span>
      {status === 'chair' && <span className="tm">{times}</span>}
    </>,
  )
}

/** The three chairs side by side, 8:00 to 17:00, with the line for the time now. */
export function ChairColumns({
  day,
  waiting,
  freshId,
  onFree,
}: {
  day: Block[]
  waiting: WaitingPatient[]
  freshId: string | null
  onFree: (id: string) => void
}) {
  return (
    <div className="bk-book">
      <div className="bk-heads">
        <div />
        {CHAIRS.map((c) => (
          <div className="bk-head" key={c.id}>
            <i aria-hidden="true">{c.initials}</i>
            <h3>{c.name}</h3>
            <span>{chairSummary(c, day)}</span>
          </div>
        ))}
      </div>
      <div className="bk-grid">
        <div className="bk-gut" aria-hidden="true">
          {HOURS.map((h) => (
            <span
              key={h}
              style={{ top: h * 60 === DAY_START ? 12 : (h * 60 - DAY_START) * PX_PER_MIN }}
            >
              {`${h}:00`}
            </span>
          ))}
        </div>
        {CHAIRS.map((c) => (
          <ul className="bk-col" key={c.id} aria-label={`${c.name}, today`}>
            {day
              .filter((b) => b.chair === c.id)
              .map((b) => (
                <DayBlock
                  key={b.id}
                  b={b}
                  waiting={waiting}
                  fresh={b.id === freshId}
                  onFree={onFree}
                />
              ))}
          </ul>
        ))}
        <p className="bk-now" style={{ top: (NOW - DAY_START) * PX_PER_MIN }}>
          <span className="bk-now-t">
            <Sr>Time now</Sr> {clock(NOW)}
          </span>
        </p>
      </div>
    </div>
  )
}
