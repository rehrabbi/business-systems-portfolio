import '@fontsource-variable/work-sans'
import '@fontsource-variable/caveat'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { DeskApp } from './DeskApp'

/** The before-and-after box is 16:9, so the mess is drawn 1600 x 900 to fill it edge to edge. */
const WIDE_W = 1600
const WIDE_H = 900

const BACKDROP = 'radial-gradient(1200px 800px at 85% 115%, #1d5a3f 0%, transparent 60%), #181b1e'

/** A still copy of the desk: shown, not used, so it stays out of the tab order. */
function Still() {
  return (
    <div data-brand="leave" inert>
      <DeskApp />
    </div>
  )
}

function Fill({ children, tone }: { children: ReactNode; tone: string }) {
  return (
    <div data-brand="leave" className={`lv-fill ${tone}`}>
      {children}
    </div>
  )
}

/** A screen drawn at a fixed scale on a slide, both sides the same height. */
const PANEL_SCALE = 0.56

function Panel({ children, word, wide }: { children: ReactNode; word: string; wide?: boolean }) {
  const width = wide ? WIDE_W : 1440
  return (
    <div className="lv-slide-panel">
      <span className="lv-slide-word">{word}</span>
      <div
        className="lv-slide-box"
        style={{ width: width * PANEL_SCALE, height: WIDE_H * PANEL_SCALE }}
      >
        <div
          className="lv-slide-screen"
          style={{ width, height: WIDE_H, transform: `scale(${PANEL_SCALE})` }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

const module: ProjectModule = {
  Before: () => (
    <Fill tone="lv-fill-before">
      <DesignCanvas fill="contain" width={WIDE_W} height={WIDE_H}>
        <Before />
      </DesignCanvas>
    </Fill>
  ),
  After: () => (
    <Fill tone="lv-fill-after">
      <DesignCanvas fill="contain">
        <Still />
      </DesignCanvas>
    </Fill>
  ),
  Demo: () => (
    <div data-brand="leave">
      <DesignCanvas label="The approver's desk">
        <DeskApp />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="lv-slide" data-brand="leave">
          <Panel word="Before" wide>
            <Before />
          </Panel>
          <Panel word="After">
            <Still />
          </Panel>
        </div>
      ),
    },
    {
      id: 'screen',
      title: "The approver's desk",
      render: () => (
        <ScreenSlide backdrop={BACKDROP}>
          <Still />
        </ScreenSlide>
      ),
    },
  ],
}

export default module
