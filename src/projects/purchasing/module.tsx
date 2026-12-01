import '@fontsource-variable/caveat'
import '@fontsource-variable/sofia-sans'
import '@fontsource/spectral/500.css'
import '@fontsource/spectral/600.css'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { BudgetYear } from './BudgetYear'

const BACKDROP =
  'radial-gradient(1100px 760px at 85% 115%, rgb(13 113 118 / 0.35), transparent 60%), radial-gradient(1200px 800px at 0% 0%, #84253a 0%, transparent 60%), #4d1220'

/** A copy of the screen to look at, not to use: out of the tab order, drawn without motion. */
function Still({ motion = false }: { motion?: boolean }) {
  return (
    <div data-brand="purchasing">
      <div className={motion ? undefined : 'pu-still'} inert>
        <BudgetYear />
      </div>
    </div>
  )
}

function Fill({ children, tone }: { children: ReactNode; tone: string }) {
  return (
    <div data-brand="purchasing" className={`pu-fill ${tone}`}>
      <DesignCanvas fill="contain">{children}</DesignCanvas>
    </div>
  )
}

/** A 1440 x 900 screen drawn at a fixed scale on a slide. */
function Panel({ children, word }: { children: ReactNode; word: string }) {
  return (
    <div className="pu-slide-panel">
      <span className="pu-slide-word">{word}</span>
      <div className="pu-slide-box">
        <div className="pu-slide-screen">{children}</div>
      </div>
    </div>
  )
}

const module: ProjectModule = {
  Before: () => (
    <Fill tone="pu-fill-before">
      <Before />
    </Fill>
  ),
  After: () => (
    <Fill tone="pu-fill-after">
      <Still motion />
    </Fill>
  ),
  Demo: () => (
    <div data-brand="purchasing">
      <DesignCanvas label="Halden School budget year">
        <BudgetYear />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="pu-slide" data-brand="purchasing">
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
      title: 'The budget year',
      render: () => (
        <ScreenSlide backdrop={BACKDROP}>
          <Still />
        </ScreenSlide>
      ),
    },
  ],
}

export default module
