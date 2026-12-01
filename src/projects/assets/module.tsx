import '@fontsource-variable/geologica'
import '@fontsource-variable/martian-mono'
import '@fontsource-variable/caveat'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { CageScreen } from './CageScreen'

/** The before-and-after box is 16:9, so both sides are drawn 1600 x 900 to fill it edge to edge. */
const WIDE_W = 1600
const WIDE_H = 900

const BACKDROP = 'radial-gradient(1100px 760px at 78% 112%, #5d6870 0%, transparent 62%), #232a2f'

/** The cage as a still picture: same screen, nothing to tab into. */
function Still() {
  return (
    <div className="afl-still" inert>
      <CageScreen />
    </div>
  )
}

function Fill({ children, tone }: { children: ReactNode; tone: string }) {
  return (
    <div data-brand="assets" className={`afl-fill ${tone}`}>
      <DesignCanvas fill="contain" width={WIDE_W} height={WIDE_H}>
        {children}
      </DesignCanvas>
    </div>
  )
}

/** A 1600 x 900 view drawn at a fixed scale on a slide. */
function Panel({ word, children }: { word: string; children: ReactNode }) {
  return (
    <div className="afl-slide-panel">
      <span className="afl-slide-word">{word}</span>
      <div className="afl-slide-box">
        <div className="afl-slide-screen">{children}</div>
      </div>
    </div>
  )
}

const module: ProjectModule = {
  Before: () => (
    <Fill tone="afl-fill-before">
      <Before />
    </Fill>
  ),
  After: () => (
    <Fill tone="afl-fill-after">
      <Still />
    </Fill>
  ),
  Demo: () => (
    <div data-brand="assets">
      <DesignCanvas label="Atlas Field Labs equipment cage">
        <CageScreen />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="afl-slide" data-brand="assets">
          <Panel word="Before">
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
      title: 'The cage',
      render: () => (
        <ScreenSlide backdrop={BACKDROP}>
          <div data-brand="assets" className="afl-still">
            <CageScreen />
          </div>
        </ScreenSlide>
      ),
    },
  ],
}

export default module
