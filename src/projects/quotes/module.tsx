import '@fontsource-variable/chivo'
import '@fontsource-variable/chivo-mono'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { QuoteBook } from './QuoteBook'

/** The before-and-after box is 16:9, so both sides are drawn 1600 x 900 to fill it edge to edge. */
const WIDE_W = 1600
const WIDE_H = 900

const BACKDROP = 'radial-gradient(1200px 800px at 80% 110%, #4b5a67 0%, transparent 60%), #1b232b'

/** A still copy of the book: shown, not used, so it stays out of the tab order. */
function Still() {
  return (
    <div className="qb-still" inert>
      <QuoteBook />
    </div>
  )
}

function Fill({ children, tone }: { children: ReactNode; tone: string }) {
  return (
    <div data-brand="quotes" className={`qb-fill ${tone}`}>
      <DesignCanvas fill="contain" width={WIDE_W} height={WIDE_H}>
        {children}
      </DesignCanvas>
    </div>
  )
}

/** A 1600 x 900 view drawn at a fixed scale on a slide. */
function Panel({ children, word }: { children: ReactNode; word: string }) {
  return (
    <div className="qb-slide-panel">
      <span className="qb-slide-word">{word}</span>
      <div className="qb-slide-box">
        <div className="qb-slide-screen">{children}</div>
      </div>
    </div>
  )
}

const module: ProjectModule = {
  Before: () => (
    <Fill tone="qb-fill-before">
      <Before />
    </Fill>
  ),
  After: () => (
    <Fill tone="qb-fill-after">
      <Still />
    </Fill>
  ),
  Demo: () => (
    <div data-brand="quotes">
      <DesignCanvas label="Ironclad quote book">
        <QuoteBook />
      </DesignCanvas>
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="qb-slide" data-brand="quotes">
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
      title: 'The quote book',
      render: () => (
        <ScreenSlide backdrop={BACKDROP}>
          <div data-brand="quotes" className="qb-still">
            <QuoteBook />
          </div>
        </ScreenSlide>
      ),
    },
  ],
}

export default module
