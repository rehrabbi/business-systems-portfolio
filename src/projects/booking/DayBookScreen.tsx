import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import { ChairColumns } from './ChairColumns'
import { clock, DEPOSIT, seedDay, WAITLIST, type WaitingPatient } from './data'
import { bookInto, chairById, daySummary, freeSlot, type LogEntry, stamp } from './dayBook'
import { TopBar } from './TopBar'
import { Waitlist } from './Waitlist'

/** A booked card on its way from the waitlist to its block, measured before the change. */
interface Flight {
  blockId: string
  from: DOMRect
}

/**
 * Reception's day book for today: three chairs against the clock and the waitlist beside them.
 * Freeing a slot opens it to the waitlist; booking a waitlist patient slides their card across
 * into the slot.
 */
export function DayBookScreen() {
  const [day, setDay] = useState(seedDay)
  const [waiting, setWaiting] = useState<WaitingPatient[]>(() => WAITLIST.map((w) => ({ ...w })))
  const [log, setLog] = useState<LogEntry[]>([])
  const [freshId, setFreshId] = useState<string | null>(null)
  const reduce = usePrefersReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const waitHeading = useRef<HTMLHeadingElement>(null)
  const flight = useRef<Flight | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // The booked block starts where the waitlist card was and glides into its place.
  useLayoutEffect(() => {
    const f = flight.current
    flight.current = null
    const frame = root.current
    if (!f || !frame) return
    const el = frame.querySelector<HTMLElement>(`[data-block="${f.blockId}"]`)
    if (!el || !frame.offsetWidth) return
    const scale = frame.getBoundingClientRect().width / frame.offsetWidth || 1
    const to = el.getBoundingClientRect()
    el.style.transition = 'none'
    el.style.transform = `translate(${(f.from.left - to.left) / scale}px, ${(f.from.top - to.top) / scale}px)`
    el.classList.add('bk-moving')
    void el.offsetWidth
    el.style.transition = ''
    requestAnimationFrame(() => {
      el.style.transform = ''
    })
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => el.classList.remove('bk-moving'), 900)
  })

  const addLog = (text: string) =>
    setLog((l) => [...l, { id: `log-${l.length}`, time: stamp(l), text }])

  const onFree = (id: string) => {
    const b = day.find((x) => x.id === id)
    if (!b) return
    setDay(freeSlot(day, id))
    setFreshId(null)
    addLog(
      `Freed ${clock(b.start)} with ${chairById(b.chair).name}. ${b.patient}'s $${DEPOSIT} deposit moves to their next visit.`,
    )
    waitHeading.current?.focus()
  }

  const onBook = (w: WaitingPatient, card: HTMLElement | null) => {
    const result = bookInto(day, w)
    if (!result) return
    const { booked } = result
    if (!reduce && card) flight.current = { blockId: booked.id, from: card.getBoundingClientRect() }
    setDay(result.day)
    setWaiting((list) => list.filter((x) => x.id !== w.id))
    setFreshId(booked.id)
    addLog(
      `${w.name} booked into ${clock(booked.start)} with ${chairById(booked.chair).short}. Text sent to ${w.phone}.`,
    )
    waitHeading.current?.focus()
  }

  const onReset = () => {
    setDay(seedDay())
    setWaiting(WAITLIST.map((w) => ({ ...w })))
    setLog([])
    setFreshId(null)
    waitHeading.current?.focus()
  }

  const totals = daySummary(day)
  return (
    <div className="bk-app" ref={root}>
      <TopBar booked={totals.booked} noShows={totals.noShows} free={totals.free} />
      <div className="bk-body">
        <h2 className="bk-sr">Chairs today</h2>
        <ChairColumns day={day} waiting={waiting} freshId={freshId} onFree={onFree} />
        <Waitlist
          day={day}
          waiting={waiting}
          log={log}
          onBook={onBook}
          onReset={onReset}
          headingRef={waitHeading}
        />
      </div>
    </div>
  )
}
