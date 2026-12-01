import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './theme.css'
import type { ReactNode } from 'react'
import { DesignCanvas, SCREEN_H, SCREEN_W, ScreenSlide } from '../shared/DesignCanvas'
import type { ProjectModule } from '../types'
import { Before as Sheet } from './Before'
import { RunwayApp, RunwayScreen } from './Runway'

/** The spreadsheet is drawn at 16:9, the shape of the before-and-after box. */
const SHEET_W = 1440
const SHEET_H = 810

function Before() {
  return (
    <DesignCanvas fill="contain" width={SHEET_W} height={SHEET_H}>
      <div data-brand="inventory" className="vr-before">
        <Sheet />
      </div>
    </DesignCanvas>
  )
}

function After() {
  return (
    <div data-brand="inventory" className="vr-after">
      <DesignCanvas fill="contain">
        <div className="vr-fill">
          <RunwayScreen />
        </div>
      </DesignCanvas>
    </div>
  )
}

function Demo() {
  return (
    <DesignCanvas label="Expiry runway, working demo">
      <div data-brand="inventory" className="vr-fill">
        <RunwayApp />
      </div>
    </DesignCanvas>
  )
}

/** A fixed-size picture for the slides, which scale the whole 1920 x 1080 stage themselves. */
function Fitted({
  children,
  width,
  height,
  box,
}: {
  children: ReactNode
  width: number
  height: number
  box: { w: number; h: number }
}) {
  const scale = Math.min(box.w / width, box.h / height)
  return (
    <div className="vr-slide-box" style={{ width: box.w, height: box.h }}>
      <div
        style={{
          position: 'absolute',
          width,
          height,
          left: (box.w - width * scale) / 2,
          top: (box.h - height * scale) / 2,
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
        }}
      >
        {children}
      </div>
    </div>
  )
}

const BOX = { w: 860, h: 538 }

const module: ProjectModule = {
  Before,
  After,
  Demo,
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="vr-slide" data-brand="inventory">
          <div className="vr-slide-half">
            <span className="vr-slide-tag">Before</span>
            <Fitted width={SHEET_W} height={SHEET_H} box={BOX}>
              <div className="vr-before">
                <Sheet />
              </div>
            </Fitted>
          </div>
          <div className="vr-slide-half">
            <span className="vr-slide-tag">After</span>
            <Fitted width={SCREEN_W} height={SCREEN_H} box={BOX}>
              <div className="vr-fill">
                <RunwayScreen />
              </div>
            </Fitted>
          </div>
        </div>
      ),
    },
    {
      id: 'screen',
      title: 'The runway',
      render: () => (
        <ScreenSlide backdrop="#15181c">
          <div data-brand="inventory" className="vr-fill">
            <RunwayScreen />
          </div>
        </ScreenSlide>
      ),
    },
  ],
}

export default module
