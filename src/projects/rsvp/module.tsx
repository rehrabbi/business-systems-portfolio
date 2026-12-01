import '@fontsource-variable/caveat'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/mulish'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, SCREEN_H, SCREEN_W, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before as BeforeMess } from './Before'
import { InvitationScreen } from './InvitationScreen'

const BEFORE_W = 1600
const BEFORE_H = 900
const PANE_W = 864

function Before() {
  return (
    <div data-brand="rsvp">
      <DesignCanvas fill="contain" width={BEFORE_W} height={BEFORE_H}>
        <BeforeMess />
      </DesignCanvas>
    </div>
  )
}

function After() {
  return (
    <div data-brand="rsvp" className="rv-after-wrap">
      <DesignCanvas fill="contain">
        <InvitationScreen still />
      </DesignCanvas>
    </div>
  )
}

function Demo() {
  return (
    <div data-brand="rsvp">
      <DesignCanvas label="Reply card for Ana and Leo's wedding">
        <InvitationScreen />
      </DesignCanvas>
    </div>
  )
}

/** A fixed-size screen scaled to a slide pane (slides are already scaled as a whole). */
function Shot({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const scale = PANE_W / width
  return (
    <div className="rv-slide-shot" style={{ height: height * scale }}>
      <div className="rv-slide-inner" style={{ width, height, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}

function BeforeAfterSlide() {
  return (
    <div className="rv-slide" data-brand="rsvp">
      <div className="rv-slide-pane rv-slide-pane-before" style={{ top: 297 }}>
        <span className="rv-slide-tag">Before</span>
        <Shot width={BEFORE_W} height={BEFORE_H}>
          <BeforeMess />
        </Shot>
      </div>
      <div className="rv-slide-pane rv-slide-pane-after" style={{ top: 270 }}>
        <span className="rv-slide-tag">After</span>
        <Shot width={SCREEN_W} height={SCREEN_H}>
          <InvitationScreen still />
        </Shot>
      </div>
    </div>
  )
}

const module: ProjectModule = {
  Before,
  After,
  Demo,
  slides: [
    { id: 'before-after', title: 'Before and after', render: () => <BeforeAfterSlide /> },
    {
      id: 'screen',
      title: 'The invitation',
      render: () => (
        <div data-brand="rsvp">
          <ScreenSlide backdrop="linear-gradient(160deg, #1a2c4c, #0c1628)">
            <InvitationScreen still />
          </ScreenSlide>
        </div>
      ),
    },
  ],
}

export default module
