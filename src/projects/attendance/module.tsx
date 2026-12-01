import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/caveat'
import './theme.css'
import { DesignCanvas, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { RotaWall } from './RotaWall'

/** The mess is drawn at 16:9, so it fills the before-and-after box. */
const BEFORE_W = 1440
const BEFORE_H = 810

function BeforeView() {
  return (
    <div className="hh-fill hh-fill-before" data-brand="attendance">
      <DesignCanvas fill="contain" width={BEFORE_W} height={BEFORE_H}>
        <Before />
      </DesignCanvas>
    </div>
  )
}

function After() {
  return (
    <div className="hh-fill" data-brand="attendance">
      <DesignCanvas fill="contain">
        <RotaWall still />
      </DesignCanvas>
    </div>
  )
}

function Demo() {
  return (
    <div data-brand="attendance">
      <DesignCanvas label="The rota wall, last week across all three cafes">
        <RotaWall />
      </DesignCanvas>
    </div>
  )
}

/** Each half of the before-and-after slide, as a fixed-size scaled screen. */
const HALF_W = 860
const SCALE = HALF_W / 1440

function BeforeAfterSlide() {
  return (
    <div className="hh-slide" data-brand="attendance">
      <div className="hh-slide-half">
        <span className="hh-slide-tag">Before</span>
        <div className="hh-slide-shot" style={{ width: HALF_W, height: BEFORE_H * SCALE }}>
          <div style={{ width: BEFORE_W, height: BEFORE_H, transform: `scale(${SCALE})` }}>
            <Before />
          </div>
        </div>
      </div>
      <div className="hh-slide-half">
        <span className="hh-slide-tag">After</span>
        <div className="hh-slide-shot" style={{ width: HALF_W, height: 900 * SCALE }}>
          <div style={{ width: 1440, height: 900, transform: `scale(${SCALE})` }}>
            <RotaWall still />
          </div>
        </div>
      </div>
    </div>
  )
}

const module: ProjectModule = {
  Before: BeforeView,
  After,
  Demo,
  slides: [
    { id: 'before-after', title: 'Before and after', render: () => <BeforeAfterSlide /> },
    {
      id: 'screen',
      title: 'The rota wall',
      render: () => (
        <div data-brand="attendance">
          <ScreenSlide backdrop="#1c3d8f">
            <RotaWall still />
          </ScreenSlide>
        </div>
      ),
    },
  ],
}

export default module
