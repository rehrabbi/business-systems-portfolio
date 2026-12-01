/**
 * The mess: a shared stock spreadsheet that two people counted on different days, expiry dates
 * typed three different ways, and notes nobody acted on.
 */
type Mark = 'bad' | 'maybe' | 'fill' | undefined

interface SheetRow {
  n: number
  cells: [string, string, string, string, string, string]
  marks?: Partial<Record<number, Mark>>
}

const ROWS: SheetRow[] = [
  {
    n: 2,
    cells: ['Paracetamol 500mg', '2311', '160', '148', 'june?', 'recount Fri'],
    marks: { 4: 'maybe' },
  },
  { n: 3, cells: ['Paracetamol 500mg', 'PCM-2404', '300', '312', '04/2027', ''] },
  {
    n: 4,
    cells: ['ORS sachets', '', '48', '40?', '07/26??', 'box near door - expired?'],
    marks: { 3: 'maybe', 4: 'bad', 5: 'fill' },
  },
  { n: 5, cells: ['Cetirizine 10mg', 'CTZ-2402', '64', '64', 'Dec 2026', 'ok'] },
  {
    n: 6,
    cells: ['Vit C 500mg', '', '210', '221', '', 'returns not added'],
    marks: { 5: 'fill' },
  },
  { n: 7, cells: ['Salbutamol inh.', 'SNS-2403', '9', '', '2/10/27', 'Rhea has the count'] },
  {
    n: 8,
    cells: ['Amoxicillin 500mg', 'AMX-2405', '18', '12', '03/2027', 'where did 6 go??'],
    marks: { 5: 'bad' },
  },
  {
    n: 9,
    cells: ['Amoxicillin (old)', '', '6', '6', '05/2026', 'exp last month - sold 2'],
    marks: { 4: 'bad', 5: 'bad' },
  },
  { n: 10, cells: ['', '', '', '', '', ''] },
  { n: 11, cells: ['TOTAL', '', '815', '#REF!', '', ''], marks: { 3: 'bad' } },
  { n: 12, cells: ['', '', '', '', '', ''] },
  { n: 13, cells: ['', '', '', '', '', 'who changed the totals??'], marks: { 5: 'bad' } },
  { n: 14, cells: ['', '', '', '', '', ''] },
  { n: 15, cells: ['', '', '', '', '', ''] },
  { n: 16, cells: ['', '', '', '', '', ''] },
]

const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
const HEADERS = ['Item', 'Batch', 'Count Mon', 'Count Thu', 'Expiry', 'Notes']
const MENUS = ['File', 'Home', 'Insert', 'Page layout', 'Formulas', 'Data', 'Review', 'View']
const TABS = ['Mon count', 'Thu count (2)', 'OLD dont use', 'Sheet4']

export function Before() {
  return (
    <figure className="vr-xl" aria-label="A shared stock spreadsheet with conflicting counts">
      <div className="vr-xl-title">
        <span className="vr-xl-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>stock_count_FINAL_v3 (2).xlsx</span>
        <span className="vr-xl-warn">Edited by 3 people, 2 conflicting copies</span>
      </div>
      <div className="vr-xl-menu" aria-hidden="true">
        {MENUS.map((m) => (
          <span key={m} className={m === 'Home' ? 'vr-xl-menu-on' : undefined}>
            {m}
          </span>
        ))}
      </div>
      <div className="vr-xl-formula">
        <span className="vr-xl-ref">D11</span>
        <span className="vr-xl-fx">fx</span>
        <span className="vr-xl-expr">=SUM(D2:D9)+#REF!</span>
      </div>
      <table className="vr-xl-grid">
        <thead>
          <tr>
            <th className="vr-xl-corner" />
            {COLUMNS.map((c) => (
              <th key={c} className={c === 'D' ? 'vr-xl-col-on' : undefined}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="vr-xl-labels">
            <th>1</th>
            {HEADERS.map((h) => (
              <td key={h}>{h}</td>
            ))}
            <td />
          </tr>
          {ROWS.map((row) => (
            <tr key={row.n}>
              <th>{row.n}</th>
              {row.cells.map((cell, j) => {
                const mark = row.marks?.[j]
                return (
                  <td
                    key={COLUMNS[j]}
                    className={[
                      mark ? `vr-xl-${mark}` : '',
                      row.n === 11 && j === 3 ? 'vr-xl-active' : '',
                    ]
                      .join(' ')
                      .trim()}
                  >
                    {cell}
                  </td>
                )
              })}
              <td />
            </tr>
          ))}
        </tbody>
      </table>
      <div className="vr-xl-note" aria-hidden="true">
        <b>Rhea:</b> I counted the ORS box twice and got 40 both times. Monday says 48?
      </div>
      <div className="vr-xl-tabs">
        {TABS.map((t) => (
          <span key={t} className={t === 'Thu count (2)' ? 'vr-xl-tab-on' : undefined}>
            {t}
          </span>
        ))}
      </div>
    </figure>
  )
}
