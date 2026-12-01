import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react'

export const SLIDE_W = 1920
export const SLIDE_H = 1080
/** Long enough for every signature animation to finish before an export is taken. */
const SETTLE_MS = 1400

/**
 * A 1920 x 1080 slide, scaled down to fit the space it is given so nothing is ever cut off.
 * `data-slide-ready` turns true once fonts have loaded and animations have settled, which is when
 * the slide exporter takes its picture. A slide is a still, so its contents are inert.
 */
export function SlideStage({ children, fit = true }: { children: ReactNode; fit?: boolean }) {
  const outer = useRef<HTMLDivElement>(null)
  const [fitBox, setFitBox] = useState({ scale: 1, x: 0, y: 0 })
  const [ready, setReady] = useState(false)

  useLayoutEffect(() => {
    const el = outer.current
    if (!fit || !el || typeof ResizeObserver === 'undefined') return
    const measure = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      const scale = Math.min(width / SLIDE_W, height / SLIDE_H, 1)
      // Centred in the space it has, so a wide or tall window leaves even margins.
      setFitBox({ scale, x: (width - SLIDE_W * scale) / 2, y: (height - SLIDE_H * scale) / 2 })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [fit])

  useEffect(() => {
    let live = true
    // Read afresh each time: a font that starts loading during the settle time gives a new promise.
    const fontsReady = () =>
      Promise.resolve(typeof document !== 'undefined' ? document.fonts?.ready : undefined)
    fontsReady()
      .then(() => new Promise((resolve) => setTimeout(resolve, SETTLE_MS)))
      .then(fontsReady)
      .then(() => {
        if (live) setReady(true)
      })
    return () => {
      live = false
    }
  }, [])

  return (
    <div ref={outer} className="slide-outer">
      <div
        data-testid="slide-stage"
        data-slide-ready={ready ? 'true' : 'false'}
        // A slide is a still picture: nothing in it can be focused or clicked.
        inert
        className="slide-stage"
        style={{
          width: `${SLIDE_W}px`,
          height: `${SLIDE_H}px`,
          transform: `translate(${fitBox.x}px, ${fitBox.y}px) scale(${fitBox.scale})`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
