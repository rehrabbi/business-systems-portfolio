/**
 * The mess: a PDF price list saved in February and still open in a viewer in June. The prices are
 * months old, the tier discounts have since changed, and a reseller has pen-marked it to ask
 * whether any of it is still true.
 */
interface OldLine {
  code: string
  name: string
  pack: string
  price: string
  /** The line the reseller circled. */
  circled?: boolean
}

interface OldGroup {
  name: string
  lines: OldLine[]
}

const OLD_LIST: OldGroup[] = [
  {
    name: 'Cleaning chemicals',
    lines: [
      { code: 'BW-1102', name: 'Floor cleaner concentrate', pack: '5 L', price: '17.20' },
      { code: 'BW-1108', name: 'Heavy duty degreaser', pack: '5 L', price: '24.90' },
      { code: 'BW-1115', name: 'Glass and surface cleaner', pack: '12 x 750 ml', price: '21.60' },
      { code: 'BW-1120', name: 'Hand dish liquid', pack: '5 L', price: '11.90' },
      { code: 'BW-1124', name: 'Machine dishwash detergent', pack: '10 L', price: '34.20' },
    ],
  },
  {
    name: 'Paper and wipes',
    lines: [
      { code: 'BW-2204', name: 'Centrefeed roll, 2-ply', pack: '6 rolls', price: '25.80' },
      { code: 'BW-2210', name: 'Interfold hand towel', pack: '4,000 sheets', price: '29.40' },
      { code: 'BW-2216', name: 'Toilet roll, 2-ply', pack: '48 rolls', price: '29.90' },
      { code: 'BW-2231', name: 'Blue cleaning wipes', pack: '10 x 50', price: '15.10' },
    ],
  },
  {
    name: 'Gloves and bags',
    lines: [
      {
        code: 'BW-3302',
        name: 'Nitrile gloves, medium',
        pack: 'Box of 100',
        price: '7.95',
        circled: true,
      },
      { code: 'BW-3305', name: 'Nitrile gloves, large', pack: 'Box of 100', price: '7.95' },
      { code: 'BW-3310', name: 'Vinyl gloves, medium', pack: 'Box of 100', price: '5.40' },
      { code: 'BW-3318', name: 'Bin liners, 120 L', pack: 'Roll of 25', price: '11.40' },
    ],
  },
]

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Before() {
  return (
    <div className="pp-b">
      <div className="pp-b-tool">
        <Icon d="M4 7h16M4 12h16M4 17h16" />
        <span className="pp-b-file">Brightwell_Price_List_FEB_final(2).pdf</span>
        <span className="pp-b-mid">
          <span className="pp-b-box">1</span> / 4<span className="pp-b-sep" />
          <Icon d="M6 12h12" />
          <span className="pp-b-box">125%</span>
          <Icon d="M6 12h12M12 6v12" />
        </span>
        <span className="pp-b-right">
          <Icon d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
          <Icon d="M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z" />
          <Icon d="M12 6h.01M12 12h.01M12 18h.01" />
        </span>
      </div>
      <div className="pp-b-body">
        <div className="pp-b-view">
          <div className="pp-b-page">
            <div className="pp-b-head">
              <div>
                <p className="pp-b-co">BRIGHTWELL SUPPLY</p>
                <p className="pp-b-addr">Trade and reseller price list</p>
              </div>
              <p className="pp-b-ref">Ref. PL-2026-02</p>
            </div>
            <div className="pp-b-valid">
              <p>Prices valid from 1 February</p>
              <small>Supersedes all previous lists</small>
              <svg
                className="pp-b-ring pp-b-ring-date"
                viewBox="0 0 120 50"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M14 30c-6-14 22-24 52-22 30 2 48 10 44 22-4 12-40 16-66 14C20 42 6 34 18 20" />
              </svg>
            </div>
            <p className="pp-b-terms">
              All prices per pack, excluding tax. Resellers deduct your tier discount: Bronze 0%,
              Silver 5%, Gold 10%. Prices subject to change without notice.
            </p>
            <table className="pp-b-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Description</th>
                  <th>Pack</th>
                  <th>List $</th>
                </tr>
              </thead>
              {OLD_LIST.map((g) => (
                <tbody key={g.name}>
                  <tr className="pp-b-group">
                    <td colSpan={4}>{g.name}</td>
                  </tr>
                  {g.lines.map((l) => (
                    <tr key={l.code}>
                      <td>{l.code}</td>
                      <td>{l.name}</td>
                      <td>{l.pack}</td>
                      <td className={l.circled ? 'pp-b-price pp-b-circled' : 'pp-b-price'}>
                        {l.price}
                        {l.circled ? (
                          <svg className="pp-b-ring" viewBox="0 0 120 50" aria-hidden="true">
                            <path d="M14 30c-6-14 22-24 52-22 30 2 48 10 44 22-4 12-40 16-66 14C20 42 6 34 18 20" />
                          </svg>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
            <p className="pp-b-pageno">Page 1 of 4</p>
            <p className="pp-b-pen pp-b-pen-top">
              still current??
              <br />
              it&apos;s June!
            </p>
            <p className="pp-b-pen pp-b-pen-side">
              Dana says gloves went up,
              <br />
              ring before quoting!
            </p>
            <svg className="pp-b-arrow" viewBox="0 0 140 80" aria-hidden="true">
              <path d="M130 10C100 14 60 26 22 62m0 0 4-18m-4 18 18-4" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
