/**
 * The mess: the riders' group chat is the only record of who has which parcel, addresses are typed
 * in by hand, and next to it the dispatch phone lists the customers ringing to ask where their
 * parcel is.
 */

interface Msg {
  id: string
  who: string
  time: string
  text?: string
  photo?: 'pile' | 'label'
  /** Sent from this desk, by Pia at dispatch. */
  mine?: boolean
}

const RIDER_COLOURS: Record<string, string> = {
  Lena: '#b4005a',
  Tomas: '#00707a',
  Marco: '#8a4b00',
  Ade: '#5b3bb3',
  Rui: '#1d6b2f',
  Sam: '#a12a1f',
}

const CHAT: Msg[] = [
  { id: 'm1', who: 'Lena', time: '1:46 PM', photo: 'pile', text: 'which of these are mine' },
  { id: 'm2', who: 'Pia', time: '1:49 PM', text: 'tomas has 4412 and 4407 i think', mine: true },
  {
    id: 'm3',
    who: 'Pia',
    time: '1:52 PM',
    text: '41 market st flat 2 side door, buzzer broken knock twice',
    mine: true,
  },
  { id: 'm4', who: 'Marco', time: '1:53 PM', text: 'who has the envelope for park lane??' },
  { id: 'm5', who: 'Pia', time: '1:58 PM', text: 'where is SB-4412??', mine: true },
  { id: 'm6', who: 'Pia', time: '1:58 PM', text: 'customer called 3 times', mine: true },
  {
    id: 'm7',
    who: 'Tomas',
    time: '2:03 PM',
    photo: 'label',
    text: 'this one? cant read the label',
  },
  { id: 'm8', who: 'Ade', time: '2:05 PM', text: '57 weaver st is it the blue door or green' },
  {
    id: 'm9',
    who: 'Pia',
    time: '2:07 PM',
    text: '8 park lane reception closes at 3 !!!',
    mine: true,
  },
  {
    id: 'm10',
    who: 'Rui',
    time: '2:09 PM',
    text: 'pia can u resend 17 ferry rd, scrolled past it',
  },
  { id: 'm11', who: 'Pia', time: '2:11 PM', text: 'where is SB-4412??', mine: true },
  { id: 'm12', who: 'Sam', time: '2:14 PM', text: 'anyone near canal walk? return to collect' },
  { id: 'm13', who: 'Pia', time: '2:15 PM', text: 'TOMAS ANSWER YOUR PHONE', mine: true },
]

interface Call {
  id: string
  who: string
  times?: number
  kind: 'missed' | 'in' | 'out'
  detail: string
  time: string
}

const CALLS: Call[] = [
  {
    id: 'c1',
    who: 'Hana Kobayashi',
    times: 3,
    kind: 'missed',
    detail: 'Missed call',
    time: '2:14 PM',
  },
  { id: 'c2', who: 'Tomas, rider', kind: 'out', detail: 'Outgoing, no answer', time: '2:12 PM' },
  { id: 'c3', who: '555 0187', kind: 'in', detail: 'Incoming, 4 min', time: '2:09 PM' },
  {
    id: 'c4',
    who: 'Owen Bright',
    times: 2,
    kind: 'missed',
    detail: 'Missed call',
    time: '2:02 PM',
  },
  { id: 'c5', who: 'Sadie Lim', kind: 'in', detail: 'Incoming, 6 min', time: '1:55 PM' },
  { id: 'c6', who: 'Hana Kobayashi', kind: 'in', detail: 'Incoming, 3 min', time: '1:49 PM' },
  {
    id: 'c7',
    who: 'Mira Halvorsen',
    times: 2,
    kind: 'missed',
    detail: 'Missed call',
    time: '1:41 PM',
  },
  { id: 'c8', who: 'Lucia Ferraro', kind: 'in', detail: 'Incoming, 5 min', time: '1:33 PM' },
  { id: 'c9', who: '555 0163', kind: 'missed', detail: 'Missed call', time: '1:27 PM' },
  { id: 'c10', who: 'Ben Achebe', kind: 'in', detail: 'Incoming, 2 min', time: '1:20 PM' },
  { id: 'c11', who: 'Dev Kapoor', kind: 'missed', detail: 'Missed call', time: '1:12 PM' },
]

/** A phone photo of parcels piled on the van floor, nothing readable. */
function PilePhoto() {
  return (
    <svg viewBox="0 0 300 180" width="300" height="180" aria-hidden="true">
      <rect width="300" height="180" fill="#6e6a63" />
      <rect y="120" width="300" height="60" fill="#4f4b45" />
      <path d="M0 120h300" stroke="#3b3833" strokeWidth="3" />
      <rect x="18" y="74" width="92" height="70" fill="#c7955b" stroke="#8d6237" strokeWidth="2" />
      <rect x="54" y="74" width="16" height="70" fill="#d9b27e" />
      <rect
        x="98"
        y="40"
        width="110"
        height="104"
        fill="#b98447"
        stroke="#7d5328"
        strokeWidth="2"
      />
      <rect x="112" y="58" width="44" height="28" fill="#f4f1ea" />
      <rect x="196" y="88" width="84" height="62" fill="#d2a46b" stroke="#8d6237" strokeWidth="2" />
      <rect x="132" y="14" width="66" height="30" fill="#e2c89b" stroke="#9c7a48" strokeWidth="2" />
      <rect x="30" y="132" width="70" height="40" fill="#a87542" stroke="#6f4a24" strokeWidth="2" />
      <rect x="214" y="102" width="34" height="20" fill="#f4f1ea" />
      <rect x="0" y="0" width="300" height="180" fill="url(#sb-x-vign)" />
      <defs>
        <radialGradient id="sb-x-vign" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/** A shaky close-up of a parcel label, too blurred to read. */
function LabelPhoto() {
  return (
    <svg viewBox="0 0 300 180" width="300" height="180" aria-hidden="true">
      <defs>
        <filter id="sb-x-blur">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      <rect width="300" height="180" fill="#b4834d" />
      <g filter="url(#sb-x-blur)" transform="rotate(-7 150 90)">
        <rect x="46" y="26" width="214" height="132" fill="#f6f3ec" />
        <rect x="62" y="40" width="120" height="12" fill="#222" />
        <rect x="62" y="62" width="160" height="8" fill="#555" />
        <rect x="62" y="76" width="140" height="8" fill="#555" />
        <rect x="62" y="90" width="96" height="8" fill="#555" />
        <path
          d="M64 112v34M70 112v34M74 112v34M80 112v34M86 112v34M89 112v34M95 112v34M101 112v34M104 112v34M110 112v34M116 112v34M120 112v34M126 112v34M131 112v34M136 112v34"
          stroke="#222"
          strokeWidth="3"
        />
        <rect x="196" y="110" width="48" height="36" fill="#222" />
      </g>
      <rect x="0" y="0" width="300" height="180" fill="#fff" opacity="0.12" />
    </svg>
  )
}

function ChatWindow() {
  return (
    <figure className="sb-x-chat" aria-label="Riders group chat">
      <div className="sb-x-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <figcaption className="sb-x-head">
        <span className="sb-x-group" aria-hidden="true">
          SR
        </span>
        <span>
          <b>Swiftbox riders</b>
          <small>Pia, Tomas, Lena, Marco, Ade, Rui, Sam</small>
        </span>
        <em className="sb-x-count">38 unread</em>
      </figcaption>
      <ol className="sb-x-msgs">
        {CHAT.map((m) => (
          <li key={m.id} className={m.mine ? 'mine' : undefined}>
            {m.mine ? null : <b style={{ color: RIDER_COLOURS[m.who] ?? '#333' }}>{m.who}</b>}
            {m.photo === 'pile' ? <PilePhoto /> : null}
            {m.photo === 'label' ? <LabelPhoto /> : null}
            {m.text ? <span>{m.text}</span> : null}
            <time>{m.time}</time>
          </li>
        ))}
      </ol>
      <div className="sb-x-typing">Lena is typing…</div>
      <div className="sb-x-compose">
        <span className="sb-x-field">Type a message</span>
      </div>
    </figure>
  )
}

function CallLog() {
  return (
    <figure className="sb-x-phone" aria-label="Dispatch phone, recent calls">
      <div className="sb-x-pstatus" aria-hidden="true">
        <span>2:16</span>
        <span>4G 23%</span>
      </div>
      <div className="sb-x-banner">
        <b>Missed call</b>
        <span className="sb-x-bsub">Hana Kobayashi, 3 calls</span>
      </div>
      <figcaption className="sb-x-recent">Recents</figcaption>
      <div className="sb-x-tabs" aria-hidden="true">
        <span className="sb-x-tab on">All</span>
        <span className="sb-x-tab">Missed 6</span>
      </div>
      <p className="sb-x-day">Today</p>
      <ul className="sb-x-calls">
        {CALLS.map((c) => (
          <li key={c.id} className={`sb-x-${c.kind}`}>
            <i className="sb-x-dir" aria-hidden="true">
              {c.kind === 'out' ? '↗' : '↙'}
            </i>
            <span>
              <b>
                {c.who}
                {c.times ? ` (${c.times})` : ''}
              </b>
              <small>{c.detail}</small>
            </span>
            <time>{c.time}</time>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export function Before() {
  return (
    <div className="sb-x-desk">
      <ChatWindow />
      <CallLog />
      <p className="sb-x-note">
        Hana K. rang 3x
        <br />
        SB-4412 ?? Tomas?
        <br />
        Owen: envelope by 3!!
      </p>
    </div>
  )
}
