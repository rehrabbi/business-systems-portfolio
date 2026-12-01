import '@fontsource/gloock/400.css'
import '@fontsource-variable/figtree'
import '@fontsource-variable/caveat'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { InboxApp } from './InboxApp'

const BACKDROP = 'radial-gradient(1200px 800px at 80% 110%, #1d4fb8 0%, transparent 60%), #1d2733'

/** A still copy of the screen: shown, not used, so it stays out of the tab order. */
function Still() {
  return (
    <div data-brand="orders" inert>
      <InboxApp />
    </div>
  )
}

function Fill({ children, tone }: { children: ReactNode; tone: string }) {
  return (
    <div data-brand="orders" className={`ka-fill ${tone}`}>
      <DesignCanvas fill="contain">{children}</DesignCanvas>
    </div>
  )
}

/** A 1440 x 900 screen drawn at a fixed scale on a slide. */
function Panel({ children, word }: { children: ReactNode; word: string }) {
  return (
    <div className="ka-slide-panel">
      <span className="ka-slide-word">{word}</span>
      <div className="ka-slide-box">
        <div className="ka-slide-screen">{children}</div>
      </div>
    </div>
  )
}

const module: ProjectModule = {
  Before: () => (
    <Fill tone="ka-fill-before">
      <Before />
    </Fill>
  ),
  After: () => (
    <Fill tone="ka-fill-after">
      <Still />
    </Fill>
  ),
  Demo: () => (
    <div data-brand="orders">
      <DesignCanvas label="One inbox for every channel">
        <InboxApp />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="ka-slide" data-brand="orders">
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
      title: 'One inbox',
      render: () => (
        <ScreenSlide backdrop={BACKDROP}>
          <Still />
        </ScreenSlide>
      ),
    },
  ],
}

export default module
