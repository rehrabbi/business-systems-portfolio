/**
 * The mess: the appointment notebook by the reception phone, open at Monday. Bookings in three
 * pens, crossings-out, two patients written into the same time, and the cancellation on a sticky
 * note with nobody sure who wanted the slot.
 */
type Ink = 'blue' | 'black' | 'pencil' | 'red'

interface Entry {
  id: string
  /** Column on the page: 0 Dr Osei, 1 Dr Lund, 2 Noor. */
  col: 0 | 1 | 2
  /** Half-hour row from the top of the page; fractions for times squeezed between lines. */
  row: number
  name: string
  note?: string
  ink?: Ink
  struck?: boolean
  small?: boolean
  tilt?: number
  dx?: number
  dy?: number
}

interface Page {
  side: 'left' | 'right'
  times: string[]
  entries: Entry[]
  /** Red ink on top: question marks, circles, arrows. */
  marks: { id: string; col: 0 | 1 | 2; row: number; text: string; dx?: number; tilt?: number }[]
}

const ROW_H = 64

const PAGES: Page[] = [
  {
    side: 'left',
    times: ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00'],
    entries: [
      { id: 'a1', col: 0, row: 0, name: 'Hana Petrov', note: 'check-up' },
      { id: 'a2', col: 0, row: 1, name: 'Marcus Webb', note: 'root canal 2' },
      { id: 'a3', col: 0, row: 2, name: 'till 9.30', ink: 'pencil', small: true, dx: 60 },
      { id: 'a4', col: 0, row: 3, name: 'Sienna Clarke', note: 'filling' },
      { id: 'a5', col: 0, row: 4, name: 'Daniel Achebe', note: 'crown prep' },
      { id: 'a6', col: 0, row: 6, name: 'Ivy Laurent', note: 'chk', ink: 'black' },
      { id: 'a7', col: 0, row: 7, name: 'Omar Faris', note: 'wisdom tooth out' },
      { id: 'b0', col: 1, row: 0, name: 'keep free, emerg?', ink: 'pencil', small: true },
      { id: 'b1', col: 1, row: 1, name: 'Rosa Delgado', note: 'check-up' },
      { id: 'b2', col: 1, row: 2, name: 'Callum Reid', note: 'chk', ink: 'black' },
      { id: 'b3', col: 1, row: 3, name: 'Mei Tanaka', note: 'whitening' },
      {
        id: 'b4',
        col: 1,
        row: 3.42,
        name: 'Henrik Lam 9.30',
        ink: 'pencil',
        tilt: -4,
        dx: 34,
        small: true,
      },
      { id: 'b5', col: 1, row: 5, name: 'Henrik Lam', note: 'stitches out', struck: true },
      { id: 'b6', col: 1, row: 6, name: 'Abena Owusu', note: 'check-up', ink: 'black' },
      { id: 'b7', col: 1, row: 7, name: 'Tobias Ekholm', note: 'filling' },
      { id: 'b8', col: 1, row: 8, name: 'LUNCH', ink: 'black', dx: 40 },
      { id: 'c1', col: 2, row: 0, name: 'Wendell Brooks', note: 'c + c' },
      { id: 'c2', col: 2, row: 1.45, name: '8.45 Clara Novak', small: true, tilt: -2 },
      { id: 'c3', col: 2, row: 3, name: 'Arjun Mehta', note: 'deep clean' },
      { id: 'c4', col: 2, row: 4.45, name: '10.15 Sofia Lindqvist', small: true, tilt: 1.5 },
      { id: 'c5', col: 2, row: 6, name: 'Yusuf Kaplan', note: 'c + c', ink: 'black' },
      { id: 'c6', col: 2, row: 7.45, name: '11.45 Lily Ashford (9)', small: true, tilt: -1.5 },
    ],
    marks: [
      { id: 'm1', col: 1, row: 2.05, text: 'DNA', dx: 128, tilt: -8 },
      { id: 'm2', col: 1, row: 3.2, text: '?!', dx: 160, tilt: 6 },
      { id: 'm3', col: 1, row: 5.15, text: 'moved up?', dx: 104, tilt: -5 },
    ],
  },
  {
    side: 'right',
    times: ['12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
    entries: [
      { id: 'd0', col: 0, row: 0, name: 'LUNCH', ink: 'black', dx: 40 },
      { id: 'd1', col: 0, row: 2, name: 'Beatriz Lowe', note: 'crown fit', struck: true },
      { id: 'd2', col: 0, row: 4, name: 'Paulo Reyes', note: 'check-up' },
      { id: 'd3', col: 0, row: 5, name: 'Agnes Whitlock', note: 'bridge fit' },
      { id: 'd4', col: 0, row: 7, name: 'Jun Park', note: 'filling', ink: 'black' },
      { id: 'e1', col: 1, row: 1, name: 'Lucas Ferreira', note: 'root canal 1' },
      { id: 'e2', col: 1, row: 3, name: 'Joel Varga', note: 'filling' },
      { id: 'e3', col: 1, row: 4, name: 'Nadia Rahman', note: 'crown prep', ink: 'black' },
      { id: 'e4', col: 1, row: 6, name: 'Elliot Shaw', note: 'chk' },
      { id: 'e5', col: 1, row: 7, name: 'Farah Siddiqui', note: 'tooth out' },
      {
        id: 'e6',
        col: 1,
        row: 7.45,
        name: 'Leila M? 4pm',
        ink: 'pencil',
        small: true,
        tilt: 3,
        dx: 60,
      },
      { id: 'f0', col: 2, row: 0, name: 'lunch 12.30 - 1.15', ink: 'pencil', small: true },
      { id: 'f1', col: 2, row: 1.45, name: '1.15 Rhea Gallagher', small: true, tilt: -1 },
      { id: 'f2', col: 2, row: 3, name: 'Bernard Quist', note: 'deep clean' },
      { id: 'f3', col: 2, row: 4.45, name: '2.45 Ingrid Solberg', small: true, tilt: 1 },
      { id: 'f4', col: 2, row: 6, name: 'Patrick Doyle', note: 'c + c', struck: true },
      {
        id: 'f5',
        col: 2,
        row: 6.5,
        name: 'rang? cancel or not',
        ink: 'pencil',
        small: true,
        dx: 40,
      },
      { id: 'f6', col: 2, row: 7.45, name: '4.15 Zara Bello', small: true, tilt: -2 },
    ],
    marks: [
      { id: 'n1', col: 0, row: 2.2, text: 'cancelled', dx: 120, tilt: -6 },
      { id: 'n2', col: 1, row: 7.2, text: '??', dx: 168, tilt: 8 },
    ],
  },
]

const COL_HEADS = ['Dr Osei', 'Dr Lund', 'Noor']

function Spiral() {
  return (
    <div className="bk-b-spiral" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => `ring-${i}`).map((id) => (
        <i key={id} />
      ))}
    </div>
  )
}

function PageView({ page }: { page: Page }) {
  return (
    <div className={`bk-b-page bk-b-${page.side}`}>
      <div className="bk-b-print">
        {page.side === 'left' ? (
          <>
            <span className="bk-b-date">Monday 15 June</span>
            <span className="bk-b-week">Week 25</span>
          </>
        ) : (
          <>
            <span className="bk-b-week">Appointments</span>
            <span className="bk-b-week">June 2026</span>
          </>
        )}
      </div>
      <div className="bk-b-heads">
        <span />
        {COL_HEADS.map((h) => (
          <span key={h} className="bk-b-colhead">
            {h}
          </span>
        ))}
      </div>
      <div className="bk-b-rows">
        {page.times.map((t, i) => (
          <span key={t} className="bk-b-time" style={{ top: i * ROW_H }}>
            {t}
          </span>
        ))}
        {page.entries.map((e) => (
          <span
            key={e.id}
            className={`bk-b-entry ink-${e.ink ?? 'blue'}${e.small ? ' small' : ''}${e.struck ? ' struck' : ''}`}
            style={{
              left: `calc(${e.col} * var(--bk-b-col) + ${8 + (e.dx ?? 0)}px)`,
              top: e.row * ROW_H + 4 + (e.dy ?? 0),
              rotate: e.tilt ? `${e.tilt}deg` : undefined,
            }}
          >
            <span className="nm">{e.name}</span>
            {e.note && <span className="nt">{e.note}</span>}
          </span>
        ))}
        {page.marks.map((m) => (
          <span
            key={m.id}
            className="bk-b-mark"
            style={{
              left: `calc(${m.col} * var(--bk-b-col) + ${m.dx ?? 0}px)`,
              top: m.row * ROW_H,
              rotate: m.tilt ? `${m.tilt}deg` : undefined,
            }}
          >
            {m.text}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Before() {
  return (
    <div className="bk-b">
      <div className="bk-b-book">
        {PAGES.map((p) => (
          <PageView key={p.side} page={p} />
        ))}
        <Spiral />
        <div className="bk-b-ring" aria-hidden="true" />
        <div className="bk-b-sticky">
          <p>Beatriz cancelled Mon 1.30 Dr O.</p>
          <p>Who wanted a crown fit?? Tomasz?</p>
          <p className="u">number on last week's page</p>
        </div>
      </div>
      <svg className="bk-b-pen" viewBox="0 0 420 40" aria-hidden="true">
        <rect x="40" y="8" width="330" height="24" rx="5" fill="#1f3a8a" />
        <rect x="300" y="6" width="80" height="28" rx="4" fill="#163070" />
        <rect x="320" y="2" width="56" height="8" rx="3" fill="#c7ccd6" />
        <path d="M40 8 L6 20 L40 32 Z" fill="#e9e1cf" />
        <path d="M14 17 L0 20 L14 23 Z" fill="#20242c" />
      </svg>
    </div>
  )
}
