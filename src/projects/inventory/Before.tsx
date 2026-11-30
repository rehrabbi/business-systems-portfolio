/**
 * The mess: a shared stock spreadsheet that two people counted on different days, with notes
 * nobody acted on.
 */
const ROWS: string[][] = [
  ['Amoxicillin 500mg', '18', '12', '', 'where did 6 go??'],
  ['Paracetamol 500mg', '540', '612', 'ok', 'recount Fri'],
  ['Cetirizine 10mg', '96', '96', 'ok', ''],
  ['ORS sachets', '48', '30?', '', 'box near door - expired?'],
  ['Saline spray', '9', '', '', 'Rhea has the count'],
  ['Vit C 500mg', '150', '161', 'ok', 'returns not added'],
  ['Amoxicillin (old)', '6', '6', '', 'exp last month - sold 2'],
  ['', '', '', '', ''],
  ['TOTAL', '867', '#REF!', '', ''],
]

const COLUMNS = ['A', 'B', 'C', 'D', 'E']
/** Spreadsheet row numbers: the header is row 1. */
const ROW_NUMBERS = ROWS.map((_, i) => i + 2)

export function Before() {
  return (
    <figure className="vl-sheet" aria-label="A shared stock spreadsheet with conflicting counts">
      <div className="vl-sheet-bar">
        <span className="vl-sheet-file">stock_count_FINAL_v3 (2).xlsx</span>
        <span className="vl-sheet-warn">Edited by 3 people</span>
      </div>
      <table className="vl-sheet-grid">
        <thead>
          <tr>
            <th />
            {COLUMNS.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
          <tr className="vl-sheet-labels">
            <th>1</th>
            <td>Item</td>
            <td>Count Mon</td>
            <td>Count Thu</td>
            <td>Checked</td>
            <td>Notes</td>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r, i) => (
            <tr key={ROW_NUMBERS[i]}>
              <th>{ROW_NUMBERS[i]}</th>
              {r.map((cell, j) => (
                <td
                  key={COLUMNS[j]}
                  className={
                    cell === '#REF!' || cell.includes('??') || cell.includes('sold 2')
                      ? 'vl-sheet-bad'
                      : cell.endsWith('?')
                        ? 'vl-sheet-maybe'
                        : undefined
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
