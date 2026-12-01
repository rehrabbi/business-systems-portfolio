import { WEEK_LABEL } from './data'

/** A bowl of steam over a wave: Harbor & Hearth. */
export function Mark() {
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true" className="hh-mark-icon">
      <path d="M5 22a12 12 0 0 1 24 0" fill="none" stroke="#18212c" strokeWidth="3" />
      <path
        d="M3 27c3.5 0 3.5-2.5 7-2.5s3.5 2.5 7 2.5 3.5-2.5 7-2.5 3.5 2.5 7 2.5"
        fill="none"
        stroke="#1c3d8f"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M17 11v6" stroke="#18212c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

const NAV = ['Rota wall', 'Timesheets', 'People', 'Cafés']

export function TopBar() {
  return (
    <header className="hh-top">
      <span className="hh-mark">
        <Mark />
        Harbor &amp; Hearth
      </span>
      <nav className="hh-nav" aria-label="Sections">
        {NAV.map((item, i) => (
          <span
            key={item}
            className={i === 0 ? 'hh-on' : undefined}
            aria-current={i === 0 ? 'page' : undefined}
          >
            {item}
          </span>
        ))}
      </nav>
      <div className="hh-week">
        <button type="button" className="hh-btn hh-sq" aria-label="Previous week">
          <span aria-hidden="true">&lsaquo;</span>
        </button>
        <span>{WEEK_LABEL}</span>
        <button type="button" className="hh-btn hh-sq" aria-label="Next week">
          <span aria-hidden="true">&rsaquo;</span>
        </button>
        <button type="button" className="hh-btn">
          Print the rota
        </button>
      </div>
    </header>
  )
}
