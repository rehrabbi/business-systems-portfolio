import '@fontsource-variable/lexend'
import '@fontsource-variable/caveat'
import '@fontsource/spectral/400.css'
import '@fontsource/spectral/600.css'
import './theme.css'
import type { CSSProperties, ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { DayBookScreen } from './DayBookScreen'

/** The before-and-after box is 16:9, so both sides are drawn 1600 x 900 to fill it edge to edge. */
const WIDE_W = 1600
const WIDE_H = 900

function Fill({ children }: { children: ReactNode }) {
  return (
    <div data-brand="booking" className="bk-fill">
      <DesignCanvas fill="contain" width={WIDE_W} height={WIDE_H}>
        {children}
      </DesignCanvas>
    </div>
  )
}

/** The day book as a still picture: same screen, nothing to tab into. */
function Still() {
  return (
    <div className="bk-still" inert>
      <DayBookScreen />
    </div>
  )
}

/** A 1600 x 900 view placed at a fixed size inside a 1920 x 1080 slide. */
function Panel({ label, left, children }: { label: string; left: number; children: ReactNode }) {
  const scale = 0.55
  return (
    <div className="bk-slide-panel" style={{ left, width: WIDE_W * scale } as CSSProperties}>
      <span className="bk-slide-tag">{label}</span>
      <div className="bk-slide-window" style={{ height: WIDE_H * scale }}>
        <div
          style={{
            width: WIDE_W,
            height: WIDE_H,
            transform: `scale(${scale})`,
            transformOrigin: '0 0',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

const module: ProjectModule = {
  Before: () => (
    <Fill>
      <Before />
    </Fill>
  ),
  After: () => (
    <Fill>
      <Still />
    </Fill>
  ),
  Demo: () => (
    <div data-brand="booking">
      <DesignCanvas label="Fernleaf Dental day book">
        <DayBookScreen />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="bk-slide" data-brand="booking">
          <Panel label="Before" left={60}>
            <Before />
          </Panel>
          <Panel label="After" left={980}>
            <Still />
          </Panel>
        </div>
      ),
    },
    {
      id: 'screen',
      title: 'The day book',
      render: () => (
        <ScreenSlide backdrop="#18432a">
          <div data-brand="booking" className="bk-still">
            <DayBookScreen />
          </div>
        </ScreenSlide>
      ),
    },
  ],
}

export default module
