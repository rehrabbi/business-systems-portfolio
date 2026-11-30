import { Clock } from '@phosphor-icons/react/dist/csr/Clock'
import { Plus } from '@phosphor-icons/react/dist/csr/Plus'
import { type FormEvent, useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import {
  CORRECTIONS,
  type Correction,
  clockText,
  durationText,
  hm,
  lateBy,
  type Person,
  parseTime,
  TEAM,
} from './data'

export function Brand() {
  return (
    <span className="hh-brand">
      <span className="hh-mark" aria-hidden="true">
        <span />
      </span>
      Harbor &amp; Hearth
    </span>
  )
}

/** A wall clock whose minute hand sweeps to the new time (signature motion). */
export function WallClock({ minutes }: { minutes: number }) {
  const reduce = usePrefersReducedMotion()
  // Keep turning forward: a sweep from :59 to :00 continues past 360 degrees.
  const minuteTurn = minutes * 6
  const hourTurn = (minutes / 60) * 30
  return (
    <div className="hh-clock" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => i * 30).map((deg) => (
        <span key={deg} className="hh-tick" style={{ transform: `rotate(${deg}deg)` }} />
      ))}
      <span
        className="hh-hand hh-hand-hour"
        style={{ transform: `rotate(${hourTurn}deg)` }}
        data-sweep={reduce ? 'off' : 'on'}
      />
      <span
        className="hh-hand hh-hand-minute"
        data-testid="clock-hand"
        data-sweep={reduce ? 'off' : 'on'}
        style={{ transform: `rotate(${minuteTurn}deg)` }}
      />
      <span className="hh-pin" />
    </div>
  )
}

function statusOf(p: Person, now: number): { text: string; tone: string } {
  if (p.clockIn === null) {
    return now > p.shiftStart
      ? { text: 'Not in yet, shift started', tone: 'hh-st-warn' }
      : { text: `Starts ${clockText(p.shiftStart)}`, tone: 'hh-st-quiet' }
  }
  const late = lateBy(p)
  return late > 0
    ? { text: `${late} m late`, tone: 'hh-st-late' }
    : { text: 'On time', tone: 'hh-st-ok' }
}

export function TeamBoard({ team, now }: { team: Person[]; now: number }) {
  return (
    <ul className="hh-board" aria-label="Today's team">
      {team.map((p) => {
        const st = statusOf(p, now)
        return (
          <li key={p.name} className="hh-person" aria-label={`${p.name}, ${st.text}`}>
            <span className="hh-initials" aria-hidden="true">
              {p.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </span>
            <span className="hh-who">
              <strong>{p.name}</strong>
              <span>
                {p.role}, {clockText(p.shiftStart)} to {clockText(p.shiftEnd)}
              </span>
            </span>
            <span className={`hh-status ${st.tone}`}>{st.text}</span>
          </li>
        )
      })}
    </ul>
  )
}

function CorrectionRow({ c, onChange }: { c: Correction; onChange: (next: Correction) => void }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const send = (e: FormEvent) => {
    e.preventDefault()
    const out = parseTime(text)
    if (out === null || out <= c.clockIn) {
      setError('Enter a 24-hour time after the clock in, like 15:30.')
      return
    }
    setError('')
    onChange({ ...c, clockOut: out, state: 'waiting' })
  }
  return (
    <li className="hh-fix" aria-label={`${c.name}, ${c.day}`}>
      <div className="hh-fix-head">
        <strong>{c.name}</strong>
        <span>
          {c.day}, in at {clockText(c.clockIn)}
        </span>
      </div>
      {c.state === 'missing' ? (
        <form onSubmit={send} className="hh-fix-form" noValidate>
          <span className="hh-status hh-st-late">Missing clock out</span>
          <label className="hh-field">
            <span>Clock out time</span>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="15:30"
              inputMode="numeric"
              aria-invalid={error ? true : undefined}
            />
          </label>
          {error ? <p className="hh-error">{error}</p> : null}
          <button type="submit" className="hh-button hh-button-quiet">
            Send for approval
          </button>
        </form>
      ) : c.state === 'waiting' ? (
        <div className="hh-fix-form">
          <span className="hh-status hh-st-quiet">Waiting for the manager</span>
          <span className="hh-fix-note">Out at {clockText(c.clockOut ?? 0)}</span>
          <button
            type="button"
            className="hh-button"
            onClick={() => onChange({ ...c, state: 'approved' })}
          >
            Approve
          </button>
        </div>
      ) : (
        <span className="hh-status hh-st-ok">
          Approved: {durationText((c.clockOut ?? c.clockIn) - c.clockIn)} worked
        </span>
      )}
    </li>
  )
}

export function AttendanceApp({
  startAt = hm(7),
  team: initialTeam = TEAM,
}: {
  startAt?: number
  team?: Person[]
}) {
  const [now, setNow] = useState(startAt)
  const [team, setTeam] = useState(initialTeam)
  const [corrections, setCorrections] = useState(CORRECTIONS)
  const waiting = team.filter((p) => p.clockIn === null)
  const [who, setWho] = useState(waiting[0]?.name ?? '')
  const [done, setDone] = useState('')

  const clockIn = () => {
    const person = team.find((p) => p.name === who)
    if (!person || person.clockIn !== null) return
    setTeam((all) => all.map((p) => (p.name === who ? { ...p, clockIn: now } : p)))
    const late = Math.max(0, now - person.shiftStart)
    setDone(`${who} clocked in at ${clockText(now)}${late > 0 ? `, ${late} m late` : ', on time'}`)
    const next = team.find((p) => p.clockIn === null && p.name !== who)
    setWho(next?.name ?? '')
  }

  return (
    <div className="hh-app">
      <header className="hh-top">
        <Brand />
        <span className="hh-place">Pier Street, morning shift</span>
      </header>
      <div className="hh-body">
        <section className="hh-ticket" aria-label="Clock in">
          <p className="hh-ticket-cut" aria-hidden="true" />
          <WallClock minutes={now} />
          <p className="hh-now">
            <Clock size={16} weight="bold" aria-hidden="true" />
            <span data-testid="demo-clock">{clockText(now)}</span>
            <button
              type="button"
              className="hh-step"
              aria-label="Move the clock forward 1 minute"
              onClick={() => setNow((n) => n + 1)}
            >
              <Plus size={14} weight="bold" aria-hidden="true" />1 min
            </button>
            <button
              type="button"
              className="hh-step"
              aria-label="Move the clock forward 15 minutes"
              onClick={() => setNow((n) => n + 15)}
            >
              <Plus size={14} weight="bold" aria-hidden="true" />
              15
            </button>
          </p>
          <label className="hh-field">
            <span>Who is clocking in</span>
            <select value={who} onChange={(e) => setWho(e.target.value)}>
              {waiting.length === 0 ? <option value="">Everyone is in</option> : null}
              {waiting.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="hh-button hh-button-big"
            onClick={clockIn}
            disabled={!who}
          >
            Clock in
          </button>
          <p role="status" className="hh-done">
            {done}
          </p>
        </section>
        <div className="hh-side">
          <section aria-label="Today" className="hh-panel">
            <h3 className="hh-h3">Today</h3>
            <TeamBoard team={team} now={now} />
          </section>
          <section aria-label="Corrections" className="hh-panel">
            <h3 className="hh-h3">Corrections</h3>
            <ul className="hh-fixes">
              {corrections.map((c) => (
                <CorrectionRow
                  key={c.name + c.day}
                  c={c}
                  onChange={(next) =>
                    setCorrections((all) =>
                      all.map((x) => (x.name === c.name && x.day === c.day ? next : x)),
                    )
                  }
                />
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
