import { useReducedMotion } from 'motion/react'
import {
  type ComponentType,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  useRef,
  useState,
} from 'react'

const STEP = 5
const KEYS: Record<string, number> = {
  ArrowRight: STEP,
  ArrowUp: STEP,
  ArrowLeft: -STEP,
  ArrowDown: -STEP,
}
const clamp = (n: number) => Math.round(Math.min(100, Math.max(0, n)))

/**
 * The mess on the left, the system on the right, split by a divider that can be dragged or moved
 * with the arrow keys. On first view the divider glides in from the right once (a CSS animation of
 * the registered --split property, so the slider's value stays at 50 for screen readers); reduced
 * motion skips it.
 */
export function BeforeAfter({
  Before,
  After,
  accent,
}: {
  Before: ComponentType
  After: ComponentType
  accent: string
}) {
  const reduce = useReducedMotion()
  const [split, setSplit] = useState(50)
  const [touched, setTouched] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const move = (value: number) => {
    setTouched(true)
    setSplit(clamp(value))
  }

  const fromPointer = (e: PointerEvent) => {
    const rect = box.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    move(((e.clientX - rect.left) / rect.width) * 100)
  }

  const onKey = (e: KeyboardEvent) => {
    const delta = KEYS[e.key]
    if (delta !== undefined) {
      e.preventDefault()
      move(split + delta)
    } else if (e.key === 'Home') {
      e.preventDefault()
      move(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      move(100)
    }
  }

  return (
    <section aria-label="Before and after" className="compare">
      <div
        ref={box}
        className={`compare-box ${!reduce && !touched ? 'compare-intro' : ''}`}
        style={{ '--split': `${split}%`, '--accent': accent } as CSSProperties}
        onPointerDown={(e) => {
          dragging.current = true
          // A mouse press jumps the divider at once. A finger may be starting a page scroll, so a
          // touch only moves the divider once it drags sideways (the browser keeps vertical swipes
          // and cancels the pointer) or lifts as a tap.
          if (e.pointerType === 'mouse') {
            e.currentTarget.setPointerCapture?.(e.pointerId)
            fromPointer(e)
          }
        }}
        onPointerMove={(e) => {
          if (dragging.current) fromPointer(e)
        }}
        onPointerUp={(e) => {
          if (dragging.current && e.pointerType !== 'mouse') fromPointer(e)
          dragging.current = false
        }}
        onPointerCancel={() => {
          dragging.current = false
        }}
        onLostPointerCapture={() => {
          dragging.current = false
        }}
      >
        <div className="compare-layer compare-before" aria-hidden="true" inert>
          <Before />
        </div>
        <div className="compare-layer compare-after" aria-hidden="true" inert>
          <After />
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={split}
          aria-valuetext={`${split} percent shows the before`}
          className="compare-handle"
          onKeyDown={onKey}
        >
          <span className="compare-grip" aria-hidden="true" />
        </div>
        <span className="compare-tag compare-tag-before" aria-hidden="true">
          Before
        </span>
        <span className="compare-tag compare-tag-after" aria-hidden="true">
          After
        </span>
      </div>
    </section>
  )
}
