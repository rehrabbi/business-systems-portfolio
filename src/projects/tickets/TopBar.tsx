import { NOW_SECONDS } from './data'
import { clockWithSeconds } from './deadlines'
import { LoopMark } from './icons'

const NAV = ['Queue', 'Outage board', 'Customers', 'Saved replies']

export function TopBar() {
  return (
    <header className="lq-top">
      <span className="lq-mark">
        <LoopMark />
        Loop
      </span>
      <nav className="lq-nav" aria-label="Sections">
        {NAV.map((item) => (
          <span
            key={item}
            className={item === 'Queue' ? 'on' : undefined}
            aria-current={item === 'Queue' ? 'page' : undefined}
          >
            {item}
          </span>
        ))}
      </nav>
      <div className="lq-me">
        <span className="lq-av">RD</span>
        <span>
          Rosa Delgado
          <small>On the queue until 4:00 PM</small>
        </span>
        <time className="lq-clock">{clockWithSeconds(NOW_SECONDS)}</time>
      </div>
    </header>
  )
}
