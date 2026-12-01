import '@fontsource-variable/anybody/standard.css'
import '@fontsource-variable/golos-text'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { QueueApp } from './QueueApp'

/** The old mailbox is drawn 1600 x 900 so it fills the 16:9 before-and-after box. */
const BEFORE_W = 1600
const BEFORE_H = 900
const SLIDE_SCALE = 0.55

const BACKDROP =
  'radial-gradient(1100px 760px at 85% 115%, rgb(217 139 12 / 0.55) 0%, transparent 60%), #15171c'

/** A still copy of the queue: shown, not used, so it stays out of the tab order. */
function Still() {
  return (
    <div data-brand="tickets" inert>
      <QueueApp />
    </div>
  )
}

function Fill({ children, tone }: { children: ReactNode; tone: string }) {
  return (
    <div data-brand="tickets" className={`lq-fill ${tone}`}>
      {children}
    </div>
  )
}

/** A screen placed at a fixed scale on the before-and-after slide. */
function Panel({ children, word, width }: { children: ReactNode; word: string; width: number }) {
  return (
    <div className="lq-slide-panel">
      <span className="lq-slide-word">{word}</span>
      <div
        className="lq-slide-box"
        style={{ width: width * SLIDE_SCALE, height: BEFORE_H * SLIDE_SCALE }}
      >
        <div
          style={{
            width,
            height: BEFORE_H,
            transform: `scale(${SLIDE_SCALE})`,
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
    <Fill tone="lq-fill-before">
      <DesignCanvas fill="contain" width={BEFORE_W} height={BEFORE_H}>
        <Before />
      </DesignCanvas>
    </Fill>
  ),
  After: () => (
    <Fill tone="lq-fill-after">
      <DesignCanvas fill="contain">
        <Still />
      </DesignCanvas>
    </Fill>
  ),
  Demo: () => (
    <div data-brand="tickets">
      <DesignCanvas label="Loop Internet shared queue">
        <QueueApp />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="lq-slide" data-brand="tickets">
          <Panel word="Before" width={BEFORE_W}>
            <Before />
          </Panel>
          <Panel word="After" width={1440}>
            <Still />
          </Panel>
        </div>
      ),
    },
    {
      id: 'screen',
      title: 'The queue',
      render: () => (
        <ScreenSlide backdrop={BACKDROP}>
          <Still />
        </ScreenSlide>
      ),
    },
  ],
}

export default module
