import {
  type CSSProperties,
  createContext,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'

export type Side = 'before' | 'after'

/** Where the line starts, as a share of the page's width. */
export const LINE_START = 46
const STEP = 2
const BIG_STEP = 10

interface Split {
  /** Moves the line under a pointer's x position. */
  moveTo: (clientX: number) => void
}

const SplitContext = createContext<Split | null>(null)

/** For pictures inside a split page that move the line when pressed (the project compare). */
export function useSplit(): Split {
  const split = useContext(SplitContext)
  if (!split) throw new Error('useSplit is only for pictures inside a SplitPage')
  return split
}

/**
 * One line runs down the page. Left of it the page is dark and shows each business's mess; right
 * of it the page is light and shows the system that replaced it.
 *
 * The page is drawn twice from the same layout: the light "after" copy is the real page (it is
 * what assistive tech reads and what every click lands on), and the dark "before" copy lies over
 * it, clipped to the left of the line. The before copy is hidden from assistive tech, inert, and
 * lets pointers through, so a click anywhere reaches the real page underneath. Text the line
 * crosses stays readable on both sides.
 */
export function SplitPage({
  render,
  min,
  max,
  label = 'Compare before and after',
}: {
  render: (side: Side) => ReactNode
  /** The line's range, as a share of the page's width: it stays over the pictures. */
  min: number
  max: number
  label?: string
}) {
  const page = useRef<HTMLDivElement>(null)
  const [line, setLine] = useState(LINE_START)
  const [touched, setTouched] = useState(false)
  const dragging = useRef(false)

  const set = useCallback(
    (value: number) => {
      setTouched(true)
      setLine(Math.round(Math.min(max, Math.max(min, value))))
    },
    [min, max],
  )

  const moveTo = useCallback(
    (clientX: number) => {
      const rect = page.current?.getBoundingClientRect()
      if (!rect || rect.width === 0) return
      set(((clientX - rect.left) / rect.width) * 100)
    },
    [set],
  )
  const split = useMemo(() => ({ moveTo }), [moveTo])

  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? BIG_STEP : STEP
    const to: Record<string, number> = {
      ArrowRight: line + step,
      ArrowUp: line + step,
      ArrowLeft: line - step,
      ArrowDown: line - step,
      Home: min,
      End: max,
    }
    const value = to[e.key]
    if (value === undefined) return
    e.preventDefault()
    set(value)
  }

  // The handle and the strip along the line are grabbed and dragged; they never jump.
  const grab = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      dragging.current = true
      e.currentTarget.setPointerCapture?.(e.pointerId)
    },
    onPointerMove: (e: PointerEvent) => {
      if (dragging.current) moveTo(e.clientX)
    },
    onPointerUp: () => {
      dragging.current = false
    },
    onPointerCancel: () => {
      dragging.current = false
    },
    onLostPointerCapture: () => {
      dragging.current = false
    },
  }

  return (
    <SplitContext.Provider value={split}>
      <div
        ref={page}
        className={touched ? 'ol' : 'ol ol-intro'}
        style={{ '--line': String(line) } as CSSProperties}
      >
        <div className="ol-layer ol-after">{render('after')}</div>
        <div className="ol-layer ol-before" aria-hidden="true" inert>
          {render('before')}
        </div>
        <section className="ol-spine" aria-label="The before and after line">
          <span className="ol-tag ol-tag-before" aria-hidden="true">
            Before
          </span>
          <span className="ol-tag ol-tag-after" aria-hidden="true">
            After
          </span>
          <span className="ol-rule" aria-hidden="true" />
          <span className="ol-grab" aria-hidden="true" {...grab} />
          <div className="ol-handle-track">
            <div
              role="slider"
              tabIndex={0}
              aria-label={label}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={line}
              aria-valuetext={`The line is ${line} percent across: the mess to its left, the fix to its right`}
              className="ol-handle"
              onKeyDown={onKey}
              {...grab}
            >
              <svg viewBox="0 0 26 14" aria-hidden="true">
                <path d="M7 1 1 7l6 6M19 1l6 6-6 6" />
              </svg>
            </div>
          </div>
        </section>
      </div>
    </SplitContext.Provider>
  )
}
