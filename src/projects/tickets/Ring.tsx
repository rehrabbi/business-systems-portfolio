import { type CSSProperties, useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import { RING_TICKS } from './data'
import { litTicks, ringNumber, urgency } from './deadlines'

const TICKS = Array.from({ length: RING_TICKS }, (_, i) => i)

/**
 * The 2 hours before a reply is due, as 24 five-minute ticks with the minutes left in the middle.
 * On first show every tick is lit, then they go out one at a time, last first, down to the time
 * left. With reduced motion the ring is drawn at its final state straight away.
 */
export function Ring({ left }: { left: number }) {
  const reduce = usePrefersReducedMotion()
  const [settled, setSettled] = useState(false)
  const lit = litTicks(left)

  useEffect(() => {
    if (reduce || typeof requestAnimationFrame !== 'function') {
      setSettled(true)
      return
    }
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setSettled(true))
    })
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [reduce])

  const showFinal = settled || reduce
  return (
    <div className={`lq-ring ${urgency(left)}`} aria-hidden="true">
      <svg viewBox="0 0 52 52" width="52" height="52" aria-hidden="true">
        {TICKS.map((i) => (
          <line
            key={i}
            x1="26"
            y1="2.5"
            x2="26"
            y2="8"
            transform={`rotate(${i * 15} 26 26)`}
            className={showFinal && i >= lit ? 'off' : undefined}
            style={
              reduce ? undefined : ({ transitionDelay: `${(23 - i) * 28}ms` } as CSSProperties)
            }
          />
        ))}
      </svg>
      <b className="lq-ring-n">{ringNumber(left)}</b>
    </div>
  )
}
