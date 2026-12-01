import { type ReactNode, useLayoutEffect, useRef, useState } from 'react'

export const SCREEN_W = 1440
export const SCREEN_H = 900

/**
 * Shows a screen designed at a fixed size (1440 x 900 by default) scaled down to fit the box it is
 * given, centred, never scaled up. Every demo is designed once at full desktop size and stays
 * exactly as designed on a phone, a laptop or a slide. Without ResizeObserver (tests) it renders at
 * full size.
 */
export function DesignCanvas({
  children,
  width = SCREEN_W,
  height = SCREEN_H,
  fill = 'width',
  label,
}: {
  children: ReactNode
  width?: number
  height?: number
  /** 'width' sizes the box from its width (height follows the aspect ratio); 'contain' fits a box that already has a size. */
  fill?: 'width' | 'contain'
  label?: string
}) {
  const outer = useRef<HTMLElement>(null)
  const [box, setBox] = useState({ scale: 1, x: 0, y: 0 })

  useLayoutEffect(() => {
    const el = outer.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const measure = () => {
      const r = el.getBoundingClientRect()
      if (!r.width) return
      const h = fill === 'width' ? r.width * (height / width) : r.height
      const scale = Math.min(r.width / width, h / height, 1)
      setBox({ scale, x: (r.width - width * scale) / 2, y: (h - height * scale) / 2 })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [fill, width, height])

  return (
    <figure
      ref={outer}
      className="design-canvas"
      aria-label={label}
      style={
        fill === 'width'
          ? {
              position: 'relative',
              margin: 0,
              width: '100%',
              aspectRatio: `${width} / ${height}`,
              overflow: 'hidden',
            }
          : { position: 'absolute', inset: 0, margin: 0, overflow: 'hidden' }
      }
    >
      <div
        className="design-canvas-screen"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: `${width}px`,
          height: `${height}px`,
          transformOrigin: '0 0',
          transform: `translate(${box.x}px, ${box.y}px) scale(${box.scale})`,
        }}
      >
        {children}
      </div>
    </figure>
  )
}

/**
 * The 1920 x 1080 slide version of a 1440 x 900 screen: the screen at 110% on the brand's own
 * backdrop, centred. Used inside SlideStage, which handles fitting the slide to the window.
 */
export function ScreenSlide({ children, backdrop }: { children: ReactNode; backdrop: string }) {
  const scale = 1.1
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: backdrop,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: SCREEN_W,
          height: SCREEN_H,
          left: (1920 - SCREEN_W * scale) / 2,
          top: (1080 - SCREEN_H * scale) / 2,
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
          borderRadius: 14,
          overflow: 'hidden',
          boxShadow: '0 50px 120px -30px rgb(0 0 0 / 0.55)',
        }}
      >
        {children}
      </div>
    </div>
  )
}
