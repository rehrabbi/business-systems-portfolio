/**
 * The mess: leave requests arrive as text messages on the director's phone, and the only record is
 * the wall calendar by her desk with names scribbled over the same weeks.
 */
interface Cell {
  id: string
  day: number
  other: boolean
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/** July, Monday first: 29 and 30 June lead in, 1 and 2 August trail out. */
const CELLS: Cell[] = [
  ...[29, 30].map((d) => ({ id: `jun-${d}`, day: d, other: true })),
  ...Array.from({ length: 31 }, (_, i) => ({ id: `jul-${i + 1}`, day: i + 1, other: false })),
  ...[1, 2].map((d) => ({ id: `aug-${d}`, day: d, other: true })),
]

interface Text {
  id: string
  who: string
  initials: string
  text: string
  time: string
  unread: number
  tone: string
}

const TEXTS: Text[] = [
  {
    id: 't1',
    who: 'Lucia Ferraro',
    initials: 'LF',
    text: 'Could I take Thu 24 and Fri 25 Sep? Makes a long weekend',
    time: '9:05',
    unread: 1,
    tone: '#7c8f6a',
  },
  {
    id: 't2',
    who: 'Clementine Oduya',
    initials: 'CO',
    text: 'Hi Margit, my sister is getting married! Can I have 29 Jun to 3 Jul?',
    time: '8:12',
    unread: 2,
    tone: '#b0705a',
  },
  {
    id: 't3',
    who: 'Dev Raman',
    initials: 'DR',
    text: 'Moving house, the new lease starts 17 Aug. Is that week ok?',
    time: 'Fri',
    unread: 1,
    tone: '#5d7896',
  },
  {
    id: 't4',
    who: 'Kenji Moreau',
    initials: 'KM',
    text: 'Family visit in July, 6th to 17th? Flights not booked yet',
    time: 'Wed',
    unread: 3,
    tone: '#8a6a9c',
  },
  {
    id: 't5',
    who: 'Aiyana Brooks',
    initials: 'AB',
    text: 'Booked 13 to 17 Jul like we said, thanks!!',
    time: 'Tue',
    unread: 0,
    tone: '#4f8a86',
  },
  {
    id: 't6',
    who: 'Tomasz Reid',
    initials: 'TR',
    text: 'did you see my msg about August?',
    time: 'Mon',
    unread: 1,
    tone: '#9a8650',
  },
  {
    id: 't7',
    who: 'Rafe Okonkwo',
    initials: 'RO',
    text: 'Thanks for the Christmas days. Put it on the wall?',
    time: '8 Jun',
    unread: 0,
    tone: '#6b7a5c',
  },
]

export function Before() {
  return (
    <div className="lv-bf" aria-hidden="true">
      <div className="lv-bf-light" />

      <div className="lv-bf-cal">
        <div className="lv-bf-rings">
          {['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11', 'r12'].map((r) => (
            <i key={r} />
          ))}
        </div>
        <div className="lv-bf-calhead">
          <b>July</b>
          <span>2026</span>
        </div>
        <div className="lv-bf-wk">
          {WEEKDAYS.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="lv-bf-grid">
          {CELLS.map((c) => (
            <div key={c.id} className={`lv-bf-day${c.other ? ' lv-bf-other' : ''}`}>
              {c.day}
            </div>
          ))}

          {/* The scribbles, written over the weeks by whoever had a pen. */}
          <svg className="lv-bf-ink" viewBox="0 0 900 650" aria-hidden="true">
            {/* Clementine, week one */}
            <path d="M14 84 C 160 78, 380 90, 600 82" className="lv-bf-blue" />
            <path d="M588 72 L 604 82 L 588 92" className="lv-bf-blue" />
            {/* Kenji, two weeks */}
            <path d="M16 214 C 200 206, 420 220, 628 208" className="lv-bf-black" />
            <path d="M14 330 C 210 322, 400 336, 600 326" className="lv-bf-black lv-bf-dash" />
            {/* Aiyana, week three */}
            <path d="M18 378 C 220 384, 420 372, 630 380" className="lv-bf-green" />
            {/* Tomasz, crossed out */}
            <path d="M150 470 L 330 452 M 150 452 L 330 470" className="lv-bf-black" />
            {/* the deadline, ringed twice */}
            <ellipse cx="584" cy="336" rx="76" ry="46" className="lv-bf-red" />
            <ellipse cx="581" cy="338" rx="71" ry="42" className="lv-bf-red lv-bf-thin" />
            {/* coffee ring */}
            <circle cx="790" cy="560" r="58" className="lv-bf-ring" />
          </svg>

          <span className="lv-bf-note lv-bf-blue-t" style={{ left: 34, top: 44 }}>
            Clem, wedding?
          </span>
          <span className="lv-bf-note lv-bf-black-t" style={{ left: 30, top: 172 }}>
            KENJI (family)
          </span>
          <span className="lv-bf-note lv-bf-black-t lv-bf-small" style={{ left: 380, top: 176 }}>
            ok?? check w/ T
          </span>
          <span className="lv-bf-note lv-bf-black-t" style={{ left: 150, top: 288 }}>
            Kenji cont.
          </span>
          <span className="lv-bf-note lv-bf-green-t" style={{ left: 250, top: 338 }}>
            Aiyana OFF
          </span>
          <span className="lv-bf-note lv-bf-red-t" style={{ left: 524, top: 306 }}>
            PLANNING
            <br />
            SUB!!
          </span>
          <span className="lv-bf-note lv-bf-black-t" style={{ left: 170, top: 420 }}>
            Tomasz lake
          </span>
          <span className="lv-bf-note lv-bf-blue-t lv-bf-small" style={{ left: 390, top: 440 }}>
            no, Aug instead
          </span>
          <span className="lv-bf-note lv-bf-blue-t lv-bf-small" style={{ left: 660, top: 196 }}>
            Lucia?
          </span>
        </div>

        <div className="lv-bf-sticky">
          Dev 17 to 21 Aug??
          <br />
          moving house
          <br />
          <s>Lucia Sep</s> ask
        </div>
      </div>

      <div className="lv-bf-phone">
        <div className="lv-bf-screen">
          <div className="lv-bf-status">
            <b>9:12</b>
            <span>
              <i />
              <i />
              <i />
              <em />
            </span>
          </div>
          <div className="lv-bf-banner">
            <b>Lucia Ferraro</b>
            <span>now</span>
            <p>Could I take Thu 24 and Fri 25 Sep? Makes a long weekend</p>
          </div>
          <div className="lv-bf-apphead">
            <span>Edit</span>
            <b>Messages</b>
          </div>
          <div className="lv-bf-search">Search</div>
          <ul className="lv-bf-list">
            {TEXTS.map((t) => (
              <li key={t.id}>
                <i className="lv-bf-av" style={{ background: t.tone }}>
                  {t.initials}
                </i>
                <div>
                  <p>
                    <b>{t.who}</b>
                    <span className="lv-bf-time">{t.time}</span>
                  </p>
                  <p className="lv-bf-msg">{t.text}</p>
                </div>
                {t.unread ? <em>{t.unread}</em> : <em className="lv-bf-read" />}
              </li>
            ))}
          </ul>
          <div className="lv-bf-tabbar">
            <span>23 unread</span>
          </div>
        </div>
      </div>
    </div>
  )
}
