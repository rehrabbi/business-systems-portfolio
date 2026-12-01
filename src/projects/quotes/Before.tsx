/**
 * The mess: a quote retyped in a word processor from last year's template. The number was copied
 * from the last quote, the labour rate is last year's, and the desktop is full of FINAL copies.
 */

const FILES: { name: string; kind: 'doc' | 'sheet' | 'text' }[] = [
  { name: 'quote FINAL (3).docx', kind: 'doc' },
  { name: 'quote FINAL.docx', kind: 'doc' },
  { name: 'Q-2026-0147 Kessler.docx', kind: 'doc' },
  { name: 'Q-2026-0147 Holm.docx', kind: 'doc' },
  { name: 'quote template 2025.docx', kind: 'doc' },
  { name: 'prices OLD do not use.xlsx', kind: 'sheet' },
  { name: 'quote FINAL FINAL.docx', kind: 'doc' },
  { name: 'Copy of quote (2).docx', kind: 'doc' },
  { name: 'who to call back.txt', kind: 'text' },
]

const LINES: { item: string; qty: string; rate: string; amount: string; old?: boolean }[] = [
  { item: 'Fixed skylight, 780 x 980, laminated', qty: '1', rate: '1,480.00', amount: '1,480.00' },
  { item: 'Flashing kit for tiled roof', qty: '1', rate: '365.00', amount: '365.00' },
  { item: 'Labour, roofer and labourer', qty: '12 h', rate: '58.00', amount: '696.00', old: true },
  { item: 'Edge protection and access', qty: '1', rate: '280.00', amount: '280.00' },
  { item: 'Removal of old materials', qty: '1', rate: '95.00', amount: '95.00' },
]

function FileIcon({ kind }: { kind: 'doc' | 'sheet' | 'text' }) {
  const band = kind === 'doc' ? '#2b5797' : kind === 'sheet' ? '#1e7145' : '#7a7a7a'
  return (
    <svg width="44" height="54" viewBox="0 0 44 54" aria-hidden="true">
      <path d="M4 2H30L42 14V52H4Z" fill="#fff" stroke="#c4c9ce" strokeWidth="1.5" />
      <path d="M30 2V14H42" fill="#e9ecef" stroke="#c4c9ce" strokeWidth="1.5" />
      <rect x="0" y="26" width="26" height="18" rx="2" fill={band} />
      <text x="13" y="39" fill="#fff" fontSize="11" fontWeight="700" textAnchor="middle">
        {kind === 'doc' ? 'W' : kind === 'sheet' ? 'X' : 'T'}
      </text>
      <path d="M30 22H38M30 28H38M30 34H38M10 48H36" stroke="#d3d7db" strokeWidth="2" />
    </svg>
  )
}

export function Before() {
  return (
    <div className="qb-b">
      <ul className="qb-b-desk" aria-label="Desktop">
        {FILES.map((f) => (
          <li key={f.name} className={f.name === 'quote FINAL (3).docx' ? 'qb-b-sel' : ''}>
            <FileIcon kind={f.kind} />
            <span className="qb-b-fname">{f.name}</span>
          </li>
        ))}
      </ul>

      <div className="qb-b-win">
        <div className="qb-b-title">
          <span className="qb-b-save" aria-hidden="true" />
          <span>quote FINAL (3).docx</span>
          <span className="qb-b-saved">Last saved 14 months ago</span>
          <span className="qb-b-ctrl" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="qb-b-ribbon">
          <nav className="qb-b-tabs" aria-label="Ribbon">
            <span className="qb-b-tab">File</span>
            <span className="qb-b-tab qb-b-tab-on">Home</span>
            <span className="qb-b-tab">Insert</span>
            <span className="qb-b-tab">Layout</span>
            <span className="qb-b-tab">References</span>
            <span className="qb-b-tab">Review</span>
            <span className="qb-b-tab">View</span>
          </nav>
          <div className="qb-b-tools">
            <span className="qb-b-field qb-b-font">Calibri (Body)</span>
            <span className="qb-b-field qb-b-size">11</span>
            <span className="qb-b-btn">
              <b>B</b>
            </span>
            <span className="qb-b-btn">
              <em>I</em>
            </span>
            <span className="qb-b-btn">
              <u>U</u>
            </span>
            <span className="qb-b-sep" />
            <span className="qb-b-btn qb-b-marker">ab</span>
            <span className="qb-b-btn qb-b-color">A</span>
            <span className="qb-b-sep" />
            <span className="qb-b-style">Normal</span>
            <span className="qb-b-style">No spacing</span>
            <span className="qb-b-style qb-b-h1">Heading 1</span>
            <span className="qb-b-track">Track changes: on</span>
          </div>
        </div>

        <div className="qb-b-work">
          <article className="qb-b-page">
            <header className="qb-b-letter">
              <div>
                <strong>IRONCLAD ROOFING</strong>
                <span className="qb-b-motto">Roofs, gutters and repairs since 1998</span>
              </div>
              <div className="qb-b-addr">
                4 Foundry Yard
                <br />
                office@ironclad-roofing.example
              </div>
            </header>
            <h1>QUOTATION</h1>
            <dl className="qb-b-meta">
              <dt>Quote no.</dt>
              <dd>
                <mark className="qb-b-hl">Q-2026-0147</mark>
              </dd>
              <dt>Date</dt>
              <dd>
                <span className="qb-b-stale">12 March 2025</span>
              </dd>
              <dt>To</dt>
              <dd>Gareth Holm, 18 Copse Way</dd>
              <dt>Re</dt>
              <dd>Skylight and flashing</dd>
            </dl>
            <p className="qb-b-intro">
              Dear <mark className="qb-b-hl">Mrs Kessler</mark>,
              <br />
              Thank you for having us out to look at the roof. Please find our price below.
            </p>
            <table className="qb-b-lines">
              <thead>
                <tr>
                  <th>Description</th>
                  <th className="qb-b-num">Qty</th>
                  <th className="qb-b-num">Rate $</th>
                  <th className="qb-b-num">Amount $</th>
                </tr>
              </thead>
              <tbody>
                {LINES.map((l) => (
                  <tr key={l.item}>
                    <td>{l.item}</td>
                    <td className="qb-b-num">{l.qty}</td>
                    <td className="qb-b-num">
                      {l.old ? <mark className="qb-b-hl">{l.rate}</mark> : l.rate}
                    </td>
                    <td className="qb-b-num">{l.amount}</td>
                  </tr>
                ))}
                <tr className="qb-b-gap">
                  <td className="qb-b-gapcell" colSpan={4} />
                </tr>
                <tr className="qb-b-tot">
                  <td className="qb-b-tcell" colSpan={3}>
                    Subtotal
                  </td>
                  <td className="qb-b-tcell">2,916.00</td>
                </tr>
                <tr className="qb-b-tot">
                  <td className="qb-b-tcell" colSpan={3}>
                    Tax 10%
                  </td>
                  <td className="qb-b-tcell">291.60</td>
                </tr>
                <tr className="qb-b-tot qb-b-grand">
                  <td className="qb-b-tcell qb-b-gcell" colSpan={3}>
                    TOTAL
                  </td>
                  <td className="qb-b-tcell qb-b-gcell">3,207.60</td>
                </tr>
              </tbody>
            </table>
            <p className="qb-b-terms">
              This quote is valid for 30 days. To accept, please sign below and return, or call the
              office.
            </p>
            <p className="qb-b-sign">Signed ______________________ Date ____________</p>
          </article>

          <div className="qb-b-comments">
            <div className="qb-b-com qb-b-com-1">
              <div className="qb-b-com-who">
                <span className="qb-b-avatar">DM</span>
                <b>Dale Moreno</b>
                <small className="qb-b-when">Mon 9:40</small>
              </div>
              <p>
                Q-2026-0147 already went to Marion Kessler this morning. Now two customers have the
                same number?
              </p>
              <div className="qb-b-reply">Reply</div>
            </div>
            <div className="qb-b-com qb-b-com-2">
              <div className="qb-b-com-who">
                <span className="qb-b-avatar">DM</span>
                <b>Dale Moreno</b>
                <small className="qb-b-when">Mon 9:44</small>
              </div>
              <p>
                58.00 is last year’s price. Labour has been 68.00 an hour since January. Which other
                lines are old??
              </p>
              <div className="qb-b-reply">Reply</div>
            </div>
            <div className="qb-b-com qb-b-com-3">
              <div className="qb-b-com-who">
                <span className="qb-b-avatar">JT</span>
                <b>Joy Tanaka</b>
                <small className="qb-b-when">Mon 9:51</small>
              </div>
              <p>
                Also says Mrs Kessler at the top. Did Gareth ever get his? Can’t find who sent it.
              </p>
              <div className="qb-b-reply">Reply</div>
            </div>
          </div>
          <svg className="qb-b-leads" width="1160" height="660" aria-hidden="true">
            <path d="M290 173H690V96H735" />
            <path d="M220 262H700V292H735" />
            <path d="M526 391H710V486H735" />
          </svg>
        </div>
        <div className="qb-b-status">
          <span>Page 1 of 2</span>
          <span>312 words</span>
          <span>3 comments</span>
          <span className="qb-b-zoom">100%</span>
        </div>
      </div>
    </div>
  )
}
