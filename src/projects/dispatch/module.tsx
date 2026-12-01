import '@fontsource-variable/rubik'
import '@fontsource-variable/golos-text'
import '@fontsource-variable/caveat'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { RiderRun } from './RiderRun'

/** The before is drawn 1600 x 900 so it fills the 16:9 before-and-after box edge to edge. */
const WIDE_W = 1600
const WIDE_H = 900
const SCREEN_W = 1440
const SCREEN_H = 900
const PANEL_W = 864
const PANEL_H = 540

/** The three phones as a still picture: shown, not used, so nothing can be tabbed into. */
function Still() {
  return (
    <div data-brand="dispatch" inert>
      <RiderRun />
    </div>
  )
}

function Fill({ children, before }: { children: ReactNode; before?: boolean }) {
  return (
    <div data-brand="dispatch" className={before ? 'sb-fill before' : 'sb-fill'}>
      {children}
    </div>
  )
}

/** A fixed-size view scaled to the same width as its neighbour on the slide. */
function Panel({
  word,
  width,
  height,
  children,
}: {
  word: string
  width: number
  height: number
  children: ReactNode
}) {
  const scale = PANEL_W / width
  return (
    <div className="sb-slide-panel">
      <span className="sb-slide-word">{word}</span>
      <div className="sb-slide-box">
        <div
          className="sb-slide-screen"
          style={{
            width,
            height,
            top: (PANEL_H - height * scale) / 2,
            transform: `scale(${scale})`,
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
    <Fill before>
      <DesignCanvas fill="contain" width={WIDE_W} height={WIDE_H}>
        <Before />
      </DesignCanvas>
    </Fill>
  ),
  After: () => (
    <Fill>
      <DesignCanvas fill="contain">
        <Still />
      </DesignCanvas>
    </Fill>
  ),
  Demo: () => (
    <div data-brand="dispatch">
      <DesignCanvas label="Tomas's run on the rider app">
        <RiderRun />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="sb-slide" data-brand="dispatch">
          <Panel word="Before" width={WIDE_W} height={WIDE_H}>
            <Before />
          </Panel>
          <Panel word="After" width={SCREEN_W} height={SCREEN_H}>
            <Still />
          </Panel>
        </div>
      ),
    },
    {
      id: 'screen',
      title: "The rider's run",
      render: () => (
        <ScreenSlide backdrop="#ffd400">
          <Still />
        </ScreenSlide>
      ),
    },
  ],
}

export default module
