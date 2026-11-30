import '@fontsource/dm-serif-display/400.css'
import '@fontsource-variable/work-sans'
import './theme.css'
import type { ProjectModule } from '../types'
import { AttendanceApp, Brand, TeamBoard, WallClock } from './AttendanceApp'
import { Before } from './Before'
import { clockText, hm, TEAM } from './data'

/** The morning a little later: Mara 9 minutes late, Sol and Ines on time. */
const LATER = TEAM.map((p) =>
  p.name === 'Mara Okafor'
    ? { ...p, clockIn: hm(7, 9) }
    : p.name === 'Sol Ferreira'
      ? { ...p, clockIn: hm(6, 57) }
      : p,
)

function After() {
  return (
    <div className="hh-after" data-brand="attendance">
      <div className="hh-after-clock">
        <Brand />
        <WallClock minutes={hm(7, 9)} />
        <p className="hh-after-time">{clockText(hm(7, 9))}</p>
      </div>
      <TeamBoard team={LATER} now={hm(7, 30)} />
    </div>
  )
}

const module: ProjectModule = {
  Before: () => (
    <div data-brand="attendance" className="hh-before-wrap">
      <Before />
    </div>
  ),
  After,
  Demo: () => (
    <div data-brand="attendance">
      <AttendanceApp />
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="hh-slide hh-slide-split" data-brand="attendance">
          <div className="hh-slide-half">
            <span className="hh-slide-tag">Before</span>
            <Before />
          </div>
          <div className="hh-slide-half hh-slide-after">
            <span className="hh-slide-tag">After</span>
            <After />
          </div>
        </div>
      ),
    },
    {
      id: 'clock-in',
      title: 'Clock in, with lateness worked out',
      render: () => (
        <div className="hh-slide" data-brand="attendance">
          <div className="hh-slide-window">
            <AttendanceApp startAt={hm(7, 30)} team={LATER} />
          </div>
        </div>
      ),
    },
  ],
}

export default module
