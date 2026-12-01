import { DEMO_TODAY } from '../demoDate'
import { dayMonth, daysToReply, SEED, WEDDING } from './data'

export function LanternMark() {
  return (
    <svg width="16" height="24" viewBox="0 0 16 24" aria-hidden="true">
      <path
        d="M8 0v4M4 4h8M3 6c-3 4-3 10 0 14h10c3-4 3-10 0-14z"
        fill="none"
        stroke="#e2a64b"
        strokeWidth="1.6"
      />
      <path d="M5 22h6" stroke="#e2a64b" strokeWidth="1.6" />
    </svg>
  )
}

export function TopBar() {
  const days = daysToReply(DEMO_TODAY)
  return (
    <header className="rv-top">
      <b className="rv-brand">
        <LanternMark />
        {WEDDING.title}
      </b>
      <span>
        Please reply by {dayMonth(WEDDING.replyBy)}, {days} {days === 1 ? 'day' : 'days'} from today
      </span>
    </header>
  )
}

function Lantern() {
  return (
    <svg width="54" height="86" viewBox="0 0 54 86" aria-hidden="true">
      <g fill="none" stroke="#e2a64b" strokeWidth="1.5" strokeLinecap="round">
        <path d="M27 0v10" />
        <path d="M17 10h20M19 10l-2 6h20l-2-6" />
        <path d="M17 16c-12 10-12 42 0 54h20c12-12 12-44 0-54z" />
        <path d="M27 16v54M21 16c-6 12-6 42 0 54M33 16c6 12 6 42 0 54" />
        <path d="M19 70l2 6h12l2-6M27 76v8" />
      </g>
      <ellipse cx="27" cy="44" rx="5" ry="8" fill="#e2a64b" opacity="0.5" />
    </svg>
  )
}

/** The printed invitation, a little crooked on the table. */
export function Invitation() {
  const [first, second] = WEDDING.couple
  return (
    <article className="rv-invite" aria-label="The invitation">
      <Lantern />
      <p className="rv-for">For {SEED.hostFull} and guest</p>
      <p className="rv-together">Together with their families</p>
      <h2 className="rv-names">
        {first}
        <span> and </span>
        {second}
      </h2>
      <p className="rv-invites">invite you to celebrate their wedding</p>
      <div className="rv-div" aria-hidden="true" />
      <p className="rv-when">{WEDDING.date}</p>
      <p className="rv-small">
        {WEDDING.times[0]}
        <br />
        {WEDDING.times[1]}
      </p>
      <p className="rv-where">{WEDDING.venue}</p>
      <p className="rv-small">
        {WEDDING.address[0]}
        <br />
        {WEDDING.address[1]}
      </p>
      <p className="rv-by">Reply on the card by {dayMonth(WEDDING.replyBy)}</p>
    </article>
  )
}
