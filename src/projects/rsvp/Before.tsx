/**
 * The old way: the online form's export, with blank and duplicate rows, beside the list of phone
 * and paper replies counted by hand. The sheet says 118, the pad says 112.
 */

type Row = {
  id: string
  cells: [string, string, string, string, string, string, string, string]
  note?: string
  shade?: boolean
}

const COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'] as const
const WIDTHS = [128, 132, 66, 74, 104, 88, 84, 132, 52, 92]

const HEAD: Row['cells'] = [
  'Timestamp',
  'Full name',
  'Coming?',
  'Plus one?',
  'Guest name',
  'Main course',
  'Guest main',
  'Allergies / diet',
]

const BLANK: Row['cells'] = ['', '', '', '', '', '', '', '']

const ROWS: Row[] = [
  {
    id: 'r2',
    cells: ['5/28/2026 9:14:02', 'Rosa Ferreira', 'Yes', 'Yes', 'Duarte Lima', 'Fish', 'Beef', ''],
  },
  { id: 'r3', cells: ['5/28/2026 11:40:51', 'Jonas Weber', 'yes', 'No', '', 'Beef', '', ''] },
  {
    id: 'r4',
    cells: ['5/29/2026 8:02:19', 'Mira Castellanos', 'Yes', 'Yes', 'Daniel', 'Fish', '', 'nuts'],
  },
  { id: 'r5', cells: BLANK },
  {
    id: 'r6',
    cells: ['5/30/2026 21:55:07', 'Kofi Mensah', 'Yes', 'Yes', 'Abena', 'Beef', 'Beef', ''],
  },
  {
    id: 'r7',
    cells: ['5/31/2026 7:12:44', 'Hana Sato', 'Y', 'No', '', 'vegetarian', '', 'no mushroom'],
  },
  {
    id: 'r8',
    cells: ['6/1/2026 18:30:10', 'Nadia Haddad', 'Yes', 'Yes', 'Omar Haddad', '', '', ''],
  },
  { id: 'r9', cells: BLANK },
  {
    id: 'r10',
    cells: ['6/2/2026 12:01:33', 'Rosa Ferreira', 'Yes', 'Yes', 'Duarte Lima', 'Fish', 'Fish', ''],
    note: 'dup?',
    shade: true,
  },
  { id: 'r11', cells: ['6/3/2026 16:48:02', 'Callum Shaw', 'No', '', '', '', '', ''] },
  {
    id: 'r12',
    cells: [
      '6/4/2026 10:22:57',
      'Mira Castellanos',
      'Yes',
      'Yes',
      'Daniel Osei',
      'Fish',
      'Veg',
      'Daniel: nut allergy',
    ],
  },
  {
    id: 'r13',
    cells: ['6/5/2026 20:15:39', 'Liam Byrne', 'Maybe', 'Yes', 'Aoife', 'Beef', '', ''],
  },
  {
    id: 'r14',
    cells: ['6/6/2026 9:03:11', 'Grace Adeyemi', 'Yes', 'Yes', '', 'Fish', 'Fish', 'gluten free'],
  },
  { id: 'r15', cells: BLANK },
  {
    id: 'r16',
    cells: ['6/8/2026 14:27:45', 'Owen Davies', 'yes', 'yes', 'Cerys', 'Beef', 'Beef', ''],
  },
  { id: 'r17', cells: ['6/9/2026 19:51:20', 'Pia Berg', 'Yes', 'No', '', 'Fish', '', ''] },
  {
    id: 'r18',
    cells: ['6/9/2026 22:06:58', 'Arjun Mehta', 'Yes', '2', 'Kavya', 'Vegetarian', 'veg', ''],
  },
  { id: 'r19', cells: ['6/10/2026 8:44:13', 'Jonas Weber', 'Yes', 'No', '', 'Fish', '', ''] },
  { id: 'r20', cells: BLANK },
  {
    id: 'r21',
    cells: ['6/11/2026 13:19:37', 'Theo Grant', 'Yes', 'Yes', 'Maya', 'Beef', 'Fish', 'pregnant'],
  },
  { id: 'r22', cells: ['6/12/2026 17:02:05', 'Ella Reid', 'yes ', 'No', '', 'beef', '', ''] },
]

function Sheet() {
  const grid = `40px ${WIDTHS.map((w) => `${w}px`).join(' ')}`
  return (
    <div className="rv-b-sheet">
      <div className="rv-b-titlebar">
        <span className="rv-b-doc" aria-hidden="true" />
        <div className="rv-b-name">
          <b className="rv-b-file">Wedding RSVP (Responses)</b>
          <span className="rv-b-menu">File Edit View Insert Format Data Tools Extensions Help</span>
        </div>
        <em>Last edit was 3 days ago</em>
      </div>
      <div className="rv-b-tools" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="rv-b-tool">100%</span>
        <span className="rv-b-tool">$ % .0 .00 123</span>
        <span className="rv-b-tool">Default (Arial)</span>
        <span className="rv-b-tool">10</span>
        <i />
        <i />
        <i />
      </div>
      <div className="rv-b-formula">
        <span className="rv-b-ref">K2</span>
        <b className="rv-b-fx">fx</b>
        <code>=COUNTIF(C2:C140,"Yes")+COUNTIF(D2:D140,"Yes")</code>
      </div>
      <div className="rv-b-grid" style={{ gridTemplateColumns: `${grid} 1fr` }}>
        <span className="rv-b-corner" />
        {COLS.map((c) => (
          <span key={c} className="rv-b-col">
            {c}
          </span>
        ))}
        <span className="rv-b-col">K</span>

        <span className="rv-b-num">1</span>
        {HEAD.map((h) => (
          <span key={h} className="rv-b-cell rv-b-head">
            {h}
          </span>
        ))}
        <span className="rv-b-cell" />
        <span className="rv-b-cell rv-b-head">Total coming</span>
        <span className="rv-b-cell rv-b-total">118</span>

        {ROWS.map((row, r) => (
          <SheetRow key={row.id} row={row} n={r + 2} />
        ))}
      </div>
      <div className="rv-b-tabs">
        <span className="rv-b-plus">+</span>
        <span className="rv-b-tab rv-b-tab-on">Form responses 1</span>
        <span className="rv-b-tab">Copy of Form responses 1</span>
        <span className="rv-b-tab">count FINAL</span>
        <span className="rv-b-tab">count FINAL (2)</span>
        <span className="rv-b-sum">Sum: 118</span>
      </div>
    </div>
  )
}

function SheetRow({ row, n }: { row: Row; n: number }) {
  const shade = row.shade ? ' rv-b-shade' : ''
  return (
    <>
      <span className="rv-b-num">{n}</span>
      {row.cells.map((c, i) => (
        <span key={`${row.id}-${HEAD[i]}`} className={`rv-b-cell${shade}`}>
          {c}
        </span>
      ))}
      <span className={`rv-b-cell rv-b-note${shade}`}>{row.note ?? ''}</span>
      <span className="rv-b-cell" />
      <span className="rv-b-cell" />
    </>
  )
}

type Line = { id: string; text: string; count?: string; meal?: string; out?: boolean; fix?: string }

const PAD: Line[] = [
  { id: 'l1', text: 'Ines + Rui Moreira', count: '2', meal: 'F F' },
  { id: 'l2', text: 'Clara Lima', count: '1', meal: 'B' },
  { id: 'l3', text: 'Joana + Pedro Costa', out: true, fix: 'Joana only', count: '1' },
  { id: 'l4', text: 'Vasco + Teresa', count: '2', meal: '??' },
  { id: 'l5', text: 'Yusuf + Elif Demir', count: '2', meal: 'B V' },
  { id: 'l6', text: 'Ben Carter', out: true, fix: 'Ben + Zoe', count: '2' },
  { id: 'l7', text: 'Aunt Greta + Ulrich', count: '2', meal: 'B B' },
  { id: 'l8', text: 'Ivan (maybe?)', count: '1' },
  { id: 'l9', text: 'Sofia + Marco Russo', count: '2', meal: 'F' },
  { id: 'l10', text: 'Mira C. + guest', count: '2', meal: 'F ?' },
]

function Pad() {
  return (
    <div className="rv-b-pad">
      <div className="rv-b-pad-top" aria-hidden="true" />
      <p className="rv-b-pad-title">Phone + paper replies</p>
      <ul className="rv-b-pad-list">
        {PAD.map((l) => (
          <li key={l.id}>
            <span className={l.out ? 'rv-b-out' : undefined}>{l.text}</span>
            {l.fix ? <span className="rv-b-fix">{l.fix}</span> : null}
            {l.meal ? <span className="rv-b-meal">{l.meal}</span> : null}
            {l.count ? <span className="rv-b-count">{l.count}</span> : null}
          </li>
        ))}
      </ul>
      <p className="rv-b-tally">
        texts: <span className="rv-b-marks">IIII IIII IIII IIII IIII IIII IIII II</span>
      </p>
      <p className="rv-b-sumline">
        <span className="rv-b-out">106</span> <span className="rv-b-out">109</span>
      </p>
      <p className="rv-b-final">
        TOTAL <span className="rv-b-ring">112</span>
      </p>
      <p className="rv-b-ask">sheet says 118 ??</p>
      <svg className="rv-b-arrow" width="90" height="70" viewBox="0 0 90 70" aria-hidden="true">
        <path
          d="M6 60c26-6 52-22 74-50M80 10l-14 2M80 10l-2 14"
          fill="none"
          stroke="#c0392b"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export function Before() {
  return (
    <div className="rv-before">
      <Sheet />
      <Pad />
    </div>
  )
}
