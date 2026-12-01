import { DAY_LABEL } from './data'

function FernMark() {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M7 25C9 17 13 10 22 4" stroke="#9fd3ad" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M10 18c-4 0-6-2-7-4 3-1 6 0 7 4zM12 14c-3-2-4-5-3-7 3 1 4 4 3 7zM14 15c3 2 6 1 8-1-3-2-6-1-8 1zM16 10c3 1 6 0 7-2-3-1-6-1-7 2zM17 8c-1-3 0-5 2-6 1 2 0 5-2 6z"
        fill="#9fd3ad"
      />
    </svg>
  )
}

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d={back ? 'M9 2L4 7l5 5' : 'M5 2l5 5-5 5'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const TABS = ['Day book', 'Week', 'Patients', 'Deposits'] as const

/** The fern bar: the clinic, the day, the views, and the day's totals. */
export function TopBar({
  booked,
  noShows,
  free,
}: {
  booked: number
  noShows: number
  free: string
}) {
  return (
    <header className="bk-top">
      <span className="bk-mark">
        <FernMark />
        Fernleaf Dental
      </span>
      <span className="bk-day">
        <button type="button" className="bk-ic" aria-label="Previous day">
          <Chevron back />
        </button>
        <b>{DAY_LABEL}</b>
        <button type="button" className="bk-ic" aria-label="Next day">
          <Chevron />
        </button>
      </span>
      <nav className="bk-tabs" aria-label="Views">
        {TABS.map((tab) => (
          <span
            key={tab}
            className={tab === 'Day book' ? 'on' : undefined}
            aria-current={tab === 'Day book' ? 'page' : undefined}
          >
            {tab}
          </span>
        ))}
      </nav>
      <p className="bk-sum" data-testid="day-summary" aria-live="polite">
        <b>{booked} booked</b>, {noShows} no-show, <b>{free}</b> free
      </p>
      <button type="button" className="bk-new">
        New booking
      </button>
    </header>
  )
}
