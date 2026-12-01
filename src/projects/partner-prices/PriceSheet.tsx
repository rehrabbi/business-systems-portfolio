import { type CSSProperties, useId, useState } from 'react'
import {
  ACCOUNT,
  AS_OF,
  CATEGORIES,
  type Category,
  KEY_EXAMPLE,
  moveCounts,
  START_TIER,
  TIERS,
  type Tier,
  type TierName,
  tierByName,
  tierPrice,
} from './data'
import { SheetFooter } from './SheetFooter'

const fmt = (n: number) => n.toFixed(2)
const NAV = ['Price sheet', 'Order', 'Invoices', 'Account']

/** The yellow highlighter stroke; `order` staggers it after the strokes before it. */
function Highlight({ order, children }: { order: number; children: string }) {
  return (
    <span className="pp-hl" style={{ '--i': order } as CSSProperties}>
      {children}
    </span>
  )
}

function Mark({ kind }: { kind: 'up' | 'down' | 'next' }) {
  const words = { up: 'Price went up', down: 'Price went down', next: 'Change announced' }
  return (
    <>
      <i className={`pp-mk pp-mk-${kind}`} aria-hidden="true" />
      <span className="pp-sr">{words[kind]}</span>
    </>
  )
}

function Bar({ tier, onTier }: { tier: Tier; onTier: (name: TierName) => void }) {
  return (
    <header className="pp-bar">
      <span className="pp-brand">
        <i aria-hidden="true" />
        Brightwell Supply
      </span>
      <div className="pp-nav">
        {NAV.map((item) => (
          <span key={item} className={item === 'Price sheet' ? 'pp-on' : undefined}>
            {item}
          </span>
        ))}
      </div>
      <fieldset className="pp-tier" aria-label="Show prices for tier">
        <span aria-hidden="true">Show prices for</span>
        {TIERS.map((t) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={t.name === tier.name}
            onClick={() => onTier(t.name)}
          >
            {t.name}
          </button>
        ))}
      </fieldset>
      <button type="button" className="pp-print" onClick={() => window.print?.()}>
        Print this sheet
      </button>
    </header>
  )
}

function Masthead({ tier }: { tier: Tier }) {
  const { up, down } = moveCounts(CATEGORIES)
  return (
    <div className="pp-mast">
      <div>
        <h2>Brightwell price sheet</h2>
        <p className="pp-asof">
          <i aria-hidden="true" />
          Prices as of today, {AS_OF}
          <small>Changes the moment a price does</small>
        </p>
      </div>
      <dl className="pp-acct">
        <dt>Prepared for</dt>
        <dd>{ACCOUNT.name}</dd>
        <dt>Account</dt>
        <dd>{ACCOUNT.number}</dd>
        <dt>Tier</dt>
        <dd>{tier.label}</dd>
        <dt>Prices</dt>
        <dd>{ACCOUNT.prices}</dd>
      </dl>
      <ul className="pp-key" aria-label="Key">
        <li>
          <span className="pp-key-hl" key={tier.name}>
            <Highlight order={0}>{fmt(tierPrice(KEY_EXAMPLE.list, tier))}</Highlight>
          </span>
          <span>
            Moved this month, {up} up and {down} down
          </span>
        </li>
        <li>
          <s>{fmt(tierPrice(KEY_EXAMPLE.was, tier))}</s>
          <span>The price before it moved</span>
        </li>
        <li>
          <span>
            <i className="pp-mk pp-mk-next" aria-hidden="true" />
          </span>
          <span>Change announced, see below</span>
        </li>
      </ul>
    </div>
  )
}

function CategoryTable({
  category,
  tier,
  firstStroke,
}: {
  category: Category
  tier: Tier
  /** How many highlighter strokes come before this table, so the strokes run in reading order. */
  firstStroke: number
}) {
  const id = useId()
  let stroke = firstStroke
  return (
    <section className="pp-cat" aria-labelledby={id}>
      <h2>
        <span id={id}>{category.name}</span>
        <small>{category.products.length} products</small>
      </h2>
      <table className="pp-t" aria-labelledby={id}>
        <colgroup>
          <col style={{ width: 20 }} />
          <col style={{ width: 70 }} />
          <col />
          <col style={{ width: 104 }} />
          <col style={{ width: 62 }} />
          <col style={{ width: 62 }} />
          <col style={{ width: 76 }} />
        </colgroup>
        <thead>
          <tr>
            <th>
              <span className="pp-sr">Change</span>
            </th>
            <th>Code</th>
            <th>Product</th>
            <th>Pack</th>
            <th className="pp-n">List</th>
            <th className="pp-n">Was</th>
            <th className="pp-n">Your price</th>
          </tr>
        </thead>
        <tbody>
          {category.products.map((p) => {
            const moved = p.was !== undefined
            const price = fmt(tierPrice(p.list, tier))
            const order = moved ? stroke++ : 0
            return (
              <tr key={p.code} className={moved ? 'pp-moved' : undefined}>
                <td className="pp-mark">
                  {moved ? (
                    <Mark kind={p.list > (p.was ?? 0) ? 'up' : 'down'} />
                  ) : p.announced ? (
                    <Mark kind="next" />
                  ) : null}
                </td>
                <td className="pp-code">{p.code}</td>
                <td>{p.name}</td>
                <td className="pp-pack">{p.pack}</td>
                <td className="pp-n">{p.list.toFixed(2)}</td>
                <td className="pp-n pp-was">
                  {p.was !== undefined ? <s>{fmt(tierPrice(p.was, tier))}</s> : null}
                </td>
                <td className="pp-n pp-pr">
                  {moved ? (
                    // Keyed by tier so the stroke is drawn again on every tier switch.
                    <Highlight key={tier.name} order={order}>
                      {price}
                    </Highlight>
                  ) : (
                    price
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

const movedIn = (c: Category) => c.products.filter((p) => p.was !== undefined).length

/** The two columns of tables, two categories each, strokes numbered in reading order. */
function Columns({ tier }: { tier: Tier }) {
  const [a, b, c, d] = CATEGORIES as [Category, Category, Category, Category]
  // The key's own stroke is number 0, so the tables start at 1.
  const startA = 1
  const startB = startA + movedIn(a)
  const startC = startB + movedIn(b)
  const startD = startC + movedIn(c)
  return (
    <div className="pp-cols">
      <div className="pp-col">
        <CategoryTable category={a} tier={tier} firstStroke={startA} />
        <CategoryTable category={b} tier={tier} firstStroke={startB} />
      </div>
      <div className="pp-col">
        <CategoryTable category={c} tier={tier} firstStroke={startC} />
        <CategoryTable category={d} tier={tier} firstStroke={startD} />
      </div>
    </div>
  )
}

/** The live price sheet with its own tier state. Every mount starts on Halvorsen's Silver terms. */
export function PriceSheet({ start = START_TIER }: { start?: TierName }) {
  const [tierName, setTierName] = useState<TierName>(start)
  const tier = tierByName(tierName)
  return (
    <div className="pp-app">
      <Bar tier={tier} onTier={setTierName} />
      <div className="pp-sheet">
        <Masthead tier={tier} />
        <Columns tier={tier} />
        <SheetFooter />
      </div>
    </div>
  )
}
