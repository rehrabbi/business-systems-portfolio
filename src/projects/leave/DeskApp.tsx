import { useEffect, useId, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import { type Bump, DecidedLog, TeamCoverage } from './Coverage'
import {
  DIRECTOR,
  FIRST_DECISION_MINUTE,
  INITIAL_LOG,
  LEAVE,
  type Leave,
  type LeaveRequest,
  type LogEntry,
  REQUESTS,
  TEAM_ORDER,
} from './data'
import {
  coverageModel,
  coverageSpan,
  findRecord,
  personById,
  span,
  TODAY_LABEL,
  weeksOf,
} from './desk'
import { type Decision, Peeks, RequestSheet } from './RequestSheet'

interface Ghost {
  key: number
  request: LeaveRequest
  leaves: Leave[]
  position: number
  reason: string
  decision: Decision
}

function Mark() {
  return (
    <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">
      <rect x="0" y="12" width="12" height="10" fill="currentColor" />
      <rect x="14" y="12" width="12" height="10" fill="currentColor" opacity="0.45" />
      <rect x="6" y="0" width="14" height="10" fill="currentColor" />
    </svg>
  )
}

/**
 * The approver's desk: a stack of leave request sheets, oldest on top. Approve or decline the top
 * one and it slides off; team coverage and today's log change with it.
 */
export function DeskApp() {
  const reduce = usePrefersReducedMotion()
  const [leaves, setLeaves] = useState<Leave[]>(() => LEAVE.map((l) => ({ ...l })))
  const [index, setIndex] = useState(0)
  const [reasons, setReasons] = useState<Record<string, string>>(() =>
    Object.fromEntries(REQUESTS.map((r) => [r.id, r.reason])),
  )
  const [needReason, setNeedReason] = useState<string | null>(null)
  const [log, setLog] = useState<LogEntry[]>(INITIAL_LOG)
  const [ghost, setGhost] = useState<Ghost | null>(null)
  const [bump, setBump] = useState<Bump | null>(null)
  const sheetRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const decided = useRef(0)
  const [fresh, setFresh] = useState<string | null>(null)
  const coverId = useId()

  const current = REQUESTS[index]
  const left = REQUESTS.length - index
  const currentTeam = current ? personById(current.person).team : null
  const highlight = new Set(current ? weeksOf(current) : [])

  // After a decision, put focus on the next sheet (or the heading once the desk is clear).
  useEffect(() => {
    if (index === 0) return
    const target = sheetRef.current ?? headingRef.current
    target?.focus({ preventScroll: true })
  }, [index])

  // The departing sheet is only decoration; drop it if its animation never reports back.
  useEffect(() => {
    if (!ghost) return
    const t = window.setTimeout(() => setGhost(null), 800)
    return () => window.clearTimeout(t)
  }, [ghost])

  const decide = (decision: Decision) => {
    if (!current) return
    const reason = reasons[current.id] ?? ''
    if (decision === 'no' && !reason.trim()) {
      setNeedReason(current.id)
      sheetRef.current?.querySelector('textarea')?.focus()
      return
    }
    const rec = findRecord(current, leaves)
    const next =
      decision === 'ok'
        ? leaves.map((l) => (l === rec ? { ...l, state: 'ok' as const } : l))
        : leaves.filter((l) => l !== rec)
    const n = decided.current
    decided.current = n + 1
    const entry: LogEntry = {
      id: `d${n + 1}`,
      time: `10:${String(FIRST_DECISION_MINUTE + n * 3).padStart(2, '0')}`,
      approved: decision === 'ok',
      name: personById(current.person).name,
      dates: span(current.start, current.end),
    }
    if (!reduce) {
      setGhost({
        key: n + 1,
        request: current,
        leaves,
        position: index + 1,
        reason,
        decision,
      })
    }
    setLeaves(next)
    setLog((l) => [entry, ...l])
    setFresh(entry.id)
    setBump({ team: personById(current.person).team, weeks: new Set(weeksOf(current)), n: n + 1 })
    setNeedReason(null)
    setIndex(index + 1)
  }

  return (
    <div className="lv-desk">
      <header className="lv-top">
        <span className="lv-mark">
          <Mark />
          Quarry Studio
        </span>
        <nav className="lv-nav" aria-label="Sections">
          <span className="lv-on">
            Requests <em>{left}</em>
          </span>
          <span>Year wall</span>
          <span>People</span>
        </nav>
        <div className="lv-who">
          <span>{TODAY_LABEL}</span>
          <b>{DIRECTOR.name}</b>
          <i aria-hidden="true">{DIRECTOR.initials}</i>
        </div>
      </header>

      <div className="lv-body">
        <section className="lv-main" aria-label="Requests">
          <header>
            <h2 ref={headingRef} tabIndex={-1}>
              {left
                ? `${left} request${left === 1 ? '' : 's'} to decide`
                : 'Nothing left to decide'}
            </h2>
            <p className="lv-lede">
              Oldest first. Approve or decline the top sheet; the reason goes to the person who
              asked.
            </p>
          </header>
          <div className="lv-stack">
            <Peeks requests={REQUESTS.slice(index + 1, index + 4)} />
            {current ? (
              <RequestSheet
                key={current.id}
                sheetRef={sheetRef}
                className={index > 0 && !reduce ? 'lv-rise' : ''}
                request={current}
                leaves={leaves}
                position={index + 1}
                total={REQUESTS.length}
                reason={reasons[current.id] ?? ''}
                needReason={needReason === current.id}
                onReason={(value) => {
                  setReasons((r) => ({ ...r, [current.id]: value }))
                  if (value.trim()) setNeedReason(null)
                }}
                onDecide={decide}
              />
            ) : (
              <div className="lv-empty">
                <b>All decided</b>
                The next request will land here. Everyone who asked has had an answer.
              </div>
            )}
            {ghost ? (
              <div
                key={ghost.key}
                className="lv-ghost"
                aria-hidden="true"
                inert
                onAnimationEnd={() => setGhost(null)}
              >
                <RequestSheet
                  className={ghost.decision === 'ok' ? 'lv-out-ok' : 'lv-out-no'}
                  request={ghost.request}
                  leaves={ghost.leaves}
                  position={ghost.position}
                  total={REQUESTS.length}
                  reason={ghost.reason}
                />
              </div>
            ) : null}
          </div>
        </section>

        <aside className="lv-side" aria-labelledby={coverId}>
          <header>
            <h2 id={coverId}>Team coverage</h2>
            <p className="lv-side-lede">
              {coverageSpan()}. Each square is a person: filled is in, hollow is away, hatched is
              asked and not decided. The number is who is in for sure.
            </p>
          </header>
          {TEAM_ORDER.map((t) => (
            <TeamCoverage
              key={t}
              model={coverageModel(t, leaves)}
              highlight={currentTeam === t ? highlight : new Set()}
              bump={bump}
            />
          ))}
          <p className="lv-rule">
            <b>Studio rule:</b> at most one person away from a team in the week of its deadline.
          </p>
          <DecidedLog entries={log} fresh={fresh} />
        </aside>
      </div>
    </div>
  )
}
