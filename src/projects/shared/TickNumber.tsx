import { animate } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * A number that counts to its new value when it changes, so the eye sees what moved. Shows the
 * new value at once when reduced motion is on.
 */
export function TickNumber({
  value,
  duration = 0.7,
  className,
  testId,
  format = (n: number) => String(n),
}: {
  value: number
  duration?: number
  className?: string
  testId?: string
  format?: (n: number) => string
}) {
  const reduce = usePrefersReducedMotion()
  const [shown, setShown] = useState(value)
  const from = useRef(value)

  useEffect(() => {
    if (reduce || from.current === value) {
      from.current = value
      setShown(value)
      return
    }
    const controls = animate(from.current, value, {
      duration,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => setShown(Math.round(v)),
      onComplete: () => setShown(value),
    })
    from.current = value
    return () => controls.stop()
  }, [value, reduce, duration])

  return (
    <span className={className} data-testid={testId}>
      {format(reduce ? value : shown)}
    </span>
  )
}
