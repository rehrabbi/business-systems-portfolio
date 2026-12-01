import type { ReactNode } from 'react'

/**
 * The mess: purchase requests forwarded back and forth in email until the subject reads
 * "Re: Re: Fwd:", the actual request buried four quotes deep, and the bursar's spreadsheet whose
 * totals stopped adding up when a row fell outside the sum.
 */
interface Mail {
  id: string
  from: string
  subject: string
  preview: string
  time: string
  unread?: boolean
  clip?: boolean
  flag?: boolean
  on?: boolean
}

const MAILS: Mail[] = [
  {
    id: 'm1',
    from: 'Tomas Adeyemi',
    subject: 'Re: Re: Fwd: circuit kits for Y9??',
    preview: 'Helen, did this ever go through? Lab is asking again…',
    time: '9:12',
    unread: true,
    clip: true,
    on: true,
  },
  {
    id: 'm2',
    from: 'Jun Ito',
    subject: 'Re: Fwd: Re: paint for the exhibition',
    preview: 'Sorry, one more thing, we also need the frames, can it…',
    time: 'Fri',
    unread: true,
    flag: true,
  },
  {
    id: 'm3',
    from: 'Leila Haddad',
    subject: 'Fwd: Fwd: geometry sets (again)',
    preview: 'Sending this a third time in case it got lost. 30 sets…',
    time: 'Thu',
    unread: true,
  },
  {
    id: 'm4',
    from: 'Helen Marsh',
    subject: 'Re: Re: Re: budget??',
    preview: 'Can every head of department send me what they have spent…',
    time: 'Thu',
  },
  {
    id: 'm5',
    from: 'Clara Novak',
    subject: 'Re: class novels order, did this go?',
    preview: 'I think Owen sent it to the old address. Not sure.',
    time: 'Wed',
    clip: true,
  },
  {
    id: 'm6',
    from: 'Accounts office',
    subject: 'Fwd: invoice INV-20931 overdue',
    preview: 'Who ordered this? No PO number on it and the supplier…',
    time: 'Wed',
    clip: true,
    flag: true,
  },
  {
    id: 'm7',
    from: 'Sam Okonkwo',
    subject: 'Re: Re: Fwd: sports day kit',
    preview: 'Already ordered on the card, receipt somewhere, will find',
    time: 'Tue',
  },
  {
    id: 'm8',
    from: 'Ruth Kimani',
    subject: 'Re: Re: Fwd: circuit kits for Y9',
    preview: 'Hi both, just checking if the kits are coming before…',
    time: '9 Jun',
  },
  {
    id: 'm9',
    from: 'Owen Price',
    subject: 'Fwd: Re: novels',
    preview: 'see below',
    time: '8 Jun',
  },
  {
    id: 'm10',
    from: 'Bea Lindgren',
    subject: 'Re: Fwd: acrylics - can I order?',
    preview: 'Jun said to ask you directly. 40 tubes, the big ones…',
    time: '5 Jun',
    clip: true,
  },
]

const FOLDERS: { name: string; count?: number; on?: boolean }[] = [
  { name: 'Inbox', count: 214 },
  { name: 'Flagged', count: 31 },
  { name: 'Drafts', count: 6 },
  { name: 'Sent' },
  { name: 'Purchasing', count: 37, on: true },
  { name: 'Purchasing OLD' },
  { name: 'Invoices' },
  { name: 'Archive' },
]

interface Cell {
  v: string
  cls?: string
}
interface SheetRow {
  n: number
  cells: Cell[]
}

const c = (v: string, cls?: string): Cell => ({ v, cls })

/** Spent in C4 to C8 adds to 35,980, but the total only sums C4:C7. */
const SHEET: SheetRow[] = [
  { n: 1, cells: [c('Dept budgets 2025-26', 'big'), c(''), c(''), c(''), c(''), c('')] },
  { n: 2, cells: [c('updated 3 Apr ??', 'it'), c(''), c(''), c(''), c(''), c('')] },
  {
    n: 3,
    cells: [
      c('Dept', 'hd'),
      c('Budget', 'hd r'),
      c('Spent', 'hd r'),
      c('Ordered', 'hd r'),
      c('Left', 'hd r'),
      c('Notes', 'hd'),
    ],
  },
  {
    n: 4,
    cells: [
      c('Arts'),
      c('11,000', 'r'),
      c('8,950', 'r'),
      c('600', 'r'),
      c('1,450', 'r'),
      c('paint??', 'yl'),
    ],
  },
  {
    n: 5,
    cells: [
      c('Science'),
      c('18,000', 'r'),
      c('11,200', 'r'),
      c('2,100', 'r'),
      c('4,700', 'r'),
      c('Tomas sending more', 'yl'),
    ],
  },
  {
    n: 6,
    cells: [c('PE'), c('12,500', 'r'), c('7,980', 'r'), c('2,200', 'r'), c('2,320', 'r'), c('')],
  },
  {
    n: 7,
    cells: [c('English'), c('9,500', 'r'), c('4,700', 'r'), c('', 'r'), c('4,800', 'r'), c('')],
  },
  {
    n: 8,
    cells: [
      c('Maths'),
      c('8,000', 'r'),
      c('3,150', 'r'),
      c('450', 'r'),
      c('#REF!', 'r err'),
      c('check w/ Leila'),
    ],
  },
  {
    n: 9,
    cells: [
      c('TOTAL', 'b'),
      c('59,000', 'r b'),
      c('32,830', 'r b sel'),
      c('5,350', 'r b'),
      c('13,270', 'r b'),
      c(''),
    ],
  },
  { n: 10, cells: [c(''), c(''), c(''), c(''), c(''), c('')] },
  {
    n: 11,
    cells: [
      c('not on here yet:', 'it'),
      c(''),
      c('1,257.74', 'r yl'),
      c(''),
      c(''),
      c('circuit kits?'),
    ],
  },
  { n: 12, cells: [c(''), c(''), c('420', 'r yl'), c(''), c(''), c('acrylics (Bea)')] },
  { n: 13, cells: [c(''), c(''), c('??', 'r yl'), c(''), c(''), c('novels - ask Clara')] },
  { n: 14, cells: [c(''), c(''), c(''), c(''), c(''), c('')] },
  { n: 15, cells: [c(''), c(''), c(''), c(''), c(''), c('')] },
  { n: 16, cells: [c(''), c(''), c(''), c(''), c(''), c('')] },
]

const COLS = ['A', 'B', 'C', 'D', 'E', 'F']

function Quote({ depth, children }: { depth: number; children: ReactNode }) {
  return <div className={`pb-q pb-q${depth}`}>{children}</div>
}

export function Before() {
  return (
    <div className="pb">
      <div className="pb-sticky">
        <p>Arts over again??</p>
        <p>ask Jun re framing $$</p>
        <p>
          totals don't match
          <br />
          the accounts, check w/ office
        </p>
      </div>
      <section className="pb-mail" aria-label="Mail">
        <div className="pb-bar">
          <span className="pb-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="pb-title">Purchasing, 37 unread</span>
        </div>
        <div className="pb-tools">
          <span className="pb-btn">Reply</span>
          <span className="pb-btn">Reply all</span>
          <span className="pb-btn">Forward</span>
          <span className="pb-btn">Archive</span>
          <span className="pb-btn">Move to…</span>
          <span className="pb-search">Search mail</span>
        </div>
        <div className="pb-panes">
          <ul className="pb-folders">
            {FOLDERS.map((f) => (
              <li key={f.name} className={f.on ? 'on' : undefined}>
                <span>{f.name}</span>
                {f.count ? <b>{f.count}</b> : null}
              </li>
            ))}
          </ul>
          <ul className="pb-list">
            {MAILS.map((m) => (
              <li
                key={m.id}
                className={['pb-item', m.unread ? 'unread' : '', m.on ? 'on' : ''].join(' ')}
              >
                <span className="pb-from">
                  {m.from}
                  <span className="pb-time">{m.time}</span>
                </span>
                <span className="pb-subj">
                  {m.subject}
                  {m.clip ? <i className="pb-clip" aria-hidden="true" /> : null}
                  {m.flag ? <i className="pb-flag" aria-hidden="true" /> : null}
                </span>
                <span className="pb-prev">{m.preview}</span>
              </li>
            ))}
          </ul>
          <article className="pb-read">
            <h2 className="pb-rsubj">Re: Re: Fwd: circuit kits for Y9??</h2>
            <div className="pb-meta">
              <span className="pb-ava">TA</span>
              <span>
                <b>Tomas Adeyemi</b>
                <br />
                to Helen Marsh, cc Ruth Kimani, Accounts office
              </span>
              <span className="pb-when">Mon 15 Jun, 9:12</span>
            </div>
            <div className="pb-thread">23 messages in this conversation, 19 hidden</div>
            <div className="pb-body">
              <p>Helen, did this ever go through? Lab is asking again and term ends soon.</p>
              <p>T</p>
              <p className="pb-on">On Fri 12 Jun, Helen Marsh wrote:</p>
              <Quote depth={1}>
                <p>
                  Which budget is this coming out of? I thought science was already at 16k. Can you
                  resend the actual list, I can't find it in all this
                </p>
                <p className="pb-on">On Thu 11 Jun, Tomas Adeyemi wrote:</p>
                <Quote depth={2}>
                  <p>Forwarding again, see below. Ruth's list is in there somewhere</p>
                  <p className="pb-on">---------- Forwarded message ----------</p>
                  <p className="pb-on">From: Ruth Kimani, Tue 2 Jun 16:40</p>
                  <Quote depth={3}>
                    <p>Hi Tomas, here is what we need for the Y9 circuits unit:</p>
                    <p>
                      15 x circuit kit BLS-4410 @ 46.50
                      <br />
                      15 x digital multimeter BLS-2081 @ 18.90
                      <br />4 x AA cells, 24 pack @ 21.00
                      <br />8 x croc clip leads BLS-0912 @ 9.80
                      <br />
                      plus tax I think? total about 1,250
                    </p>
                    <p>
                      Can we get these before 1 July? Supplier quote attached (v2, the first one was
                      wrong). Thanks, Ruth
                    </p>
                    <p className="pb-on">On Mon 1 Jun, Tomas Adeyemi wrote:</p>
                    <Quote depth={4}>
                      <p>
                        Ruth can you send me a list for the kits, Helen needs it by Friday for the
                        budget meeting, thanks
                      </p>
                    </Quote>
                  </Quote>
                </Quote>
              </Quote>
              <p className="pb-clipped">[Message clipped] View entire message</p>
              <div className="pb-attach">
                <span className="pb-pdf">PDF</span>
                <span>
                  quote_v2_FINAL(1).pdf
                  <br />
                  <small>212 KB</small>
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="pb-xl" aria-label="Spreadsheet">
        <div className="pb-xbar">
          <span className="pb-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="pb-title">Budgets 2025-26 FINAL v3.xlsx</span>
        </div>
        <div className="pb-ribbon">
          <span className="on">Home</span>
          <span>Insert</span>
          <span>Formulas</span>
          <span>Data</span>
          <span>Review</span>
          <span>View</span>
        </div>
        <div className="pb-fx">
          <span className="pb-ref">C9</span>
          <span className="pb-fxi">fx</span>
          <span className="pb-formula">=SUM(C4:C7)</span>
        </div>
        <table className="pb-grid">
          <thead>
            <tr>
              <th className="pb-corner" />
              {COLS.map((col) => (
                <th key={col} className={col === 'C' ? 'on' : undefined}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SHEET.map((r) => (
              <tr key={r.n}>
                <th className={r.n === 9 ? 'on' : undefined}>{r.n}</th>
                {COLS.map((col) => {
                  const cell = r.cells[COLS.indexOf(col)]
                  return (
                    <td key={col} className={cell?.cls}>
                      {cell?.v}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pb-tabs">
          <span className="on">2025-26</span>
          <span>2025-26 (2)</span>
          <span>2024-25 old</span>
          <span>Sheet3</span>
          <span className="pb-sum">Sum: 32,830</span>
        </div>
      </section>
    </div>
  )
}
