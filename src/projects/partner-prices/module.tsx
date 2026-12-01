import '@fontsource-variable/archivo'
import '@fontsource-variable/archivo-narrow'
import '@fontsource-variable/caveat'
import './theme.css'
import type { CSSProperties, ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { PriceSheet } from './PriceSheet'

/** The before-and-after box is 16:9, so both sides are drawn 1600 x 900 to fill it edge to edge. */
const WIDE_W = 1600
const WIDE_H = 900

function Fill({ children }: { children: ReactNode }) {
  return (
    <div data-brand="partner-prices" className="pp-fill">
      {children}
    </div>
  )
}

/** The sheet as a still picture: same screen, nothing to tab into. */
function StillSheet() {
  return (
    <div className="pp-still" inert>
      <PriceSheet />
    </div>
  )
}

/** A 1600 x 900 view placed at a fixed size inside a 1920 x 1080 slide. */
function Panel({ label, left, children }: { label: string; left: number; children: ReactNode }) {
  const scale = 0.55
  return (
    <div className="pp-slide-panel" style={{ left, width: WIDE_W * scale } as CSSProperties}>
      <span className="pp-slide-tag">{label}</span>
      <div className="pp-slide-window" style={{ height: WIDE_H * scale }}>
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
      <DesignCanvas fill="contain" width={WIDE_W} height={WIDE_H}>
        <Before />
      </DesignCanvas>
    </Fill>
  ),
  After: () => (
    <Fill>
      <DesignCanvas fill="contain" width={WIDE_W} height={WIDE_H}>
        <StillSheet />
      </DesignCanvas>
    </Fill>
  ),
  Demo: () => (
    <div data-brand="partner-prices">
      <DesignCanvas label="Brightwell live price sheet">
        <PriceSheet />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="pp-slide" data-brand="partner-prices">
          <Panel label="Before" left={60}>
            <Before />
          </Panel>
          <Panel label="After" left={980}>
            <StillSheet />
          </Panel>
        </div>
      ),
    },
    {
      id: 'screen',
      title: 'The live price sheet',
      render: () => (
        <ScreenSlide backdrop="#ffd60a">
          <div data-brand="partner-prices" className="pp-still">
            <PriceSheet />
          </div>
        </ScreenSlide>
      ),
    },
  ],
}

export default module
