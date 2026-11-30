import { CheckCircle } from '@phosphor-icons/react/dist/csr/CheckCircle'
import { Package } from '@phosphor-icons/react/dist/csr/Package'
import { Warning } from '@phosphor-icons/react/dist/csr/Warning'
import { motion } from 'motion/react'
import { type FormEvent, useState } from 'react'
import { TickNumber } from '../shared/TickNumber'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import { type Batch, daysLeft, formatDate, isLow, isNearExpiry, lifeUsed, SEED } from './data'

/** The expiry bar fills toward red as the batch uses up its shelf life (signature motion). */
function ExpiryBar({ batch, index }: { batch: Batch; index: number }) {
  const reduce = usePrefersReducedMotion()
  const used = lifeUsed(batch)
  const tone = isNearExpiry(batch) ? 'vl-bar-red' : used > 0.6 ? 'vl-bar-amber' : 'vl-bar-mint'
  return (
    <span className="vl-bar" aria-hidden="true">
      <motion.span
        className={`vl-bar-fill ${tone}`}
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: used }}
        transition={{ duration: 0.9, delay: 0.15 + index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      />
    </span>
  )
}

export function StockTable({ batches }: { batches: Batch[] }) {
  return (
    <table className="vl-table">
      <caption className="vl-sr">Stock by batch</caption>
      <thead>
        <tr>
          <th scope="col">Product</th>
          <th scope="col">Batch</th>
          <th scope="col">Expiry</th>
          <th scope="col" className="vl-num">
            On hand
          </th>
        </tr>
      </thead>
      <tbody>
        {batches.map((b, i) => (
          <tr key={b.batch} className={isLow(b) ? 'vl-row-low' : undefined}>
            <th scope="row">
              <span className="vl-product">{b.product}</span>
              <span className="vl-form">{b.form}</span>
            </th>
            <td className="vl-mono">{b.batch}</td>
            <td>
              <span className="vl-expiry">
                <span className="vl-mono">{formatDate(b.expires)}</span>
                <ExpiryBar batch={b} index={i} />
              </span>
            </td>
            <td className="vl-num">
              <TickNumber value={b.onHand} className="vl-count" testId="on-hand" />
              {isLow(b) ? <span className="vl-low">below {b.reorderAt}</span> : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function AlertList({ batches }: { batches: Batch[] }) {
  const near = batches.filter(isNearExpiry).sort((a, b) => daysLeft(a) - daysLeft(b))
  const low = batches.filter((b) => isLow(b) && !isNearExpiry(b))
  return (
    <section aria-label="Needs attention" className="vl-alerts">
      <h3 className="vl-h3">Needs attention</h3>
      <ul>
        {near.map((b) => (
          <li key={b.batch} className="vl-alert vl-alert-red">
            <Warning size={18} weight="fill" aria-hidden="true" />
            <span>
              <strong>
                {b.product} · {b.batch}
              </strong>
              <span>Expires in {daysLeft(b)} days</span>
            </span>
          </li>
        ))}
        {low.map((b) => (
          <li key={b.batch} className="vl-alert vl-alert-amber">
            <Package size={18} weight="fill" aria-hidden="true" />
            <span>
              <strong>
                {b.product} · {b.batch}
              </strong>
              <span>
                {b.onHand} left, reorder at {b.reorderAt}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Brand() {
  return (
    <span className="vl-brand">
      <span className="vl-mark" aria-hidden="true">
        <span />
      </span>
      Vialine Pharmacy
    </span>
  )
}

export function InventoryApp({ initial = SEED }: { initial?: Batch[] }) {
  const [batches, setBatches] = useState(initial)
  const [batchId, setBatchId] = useState(initial[0]?.batch ?? '')
  const [qty, setQty] = useState('24')
  const [error, setError] = useState('')
  const [done, setDone] = useState('')

  const receive = (e: FormEvent) => {
    e.preventDefault()
    const n = Number(qty)
    if (!qty.trim() || !Number.isInteger(n) || n <= 0) {
      setError('Enter how many units arrived.')
      setDone('')
      return
    }
    const target = batches.find((b) => b.batch === batchId)
    if (!target) return
    setError('')
    setBatches((all) => all.map((b) => (b.batch === batchId ? { ...b, onHand: b.onHand + n } : b)))
    setDone(`Received ${n} of ${target.product}, batch ${target.batch}`)
  }

  return (
    <div className="vl-app">
      <aside className="vl-side">
        <Brand />
        <nav aria-label="Vialine sections" className="vl-nav">
          <span className="vl-nav-on">Stock</span>
          <span>Receiving</span>
          <span>Stock cards</span>
          <span>Reports</span>
        </nav>
      </aside>
      <div className="vl-main">
        <header className="vl-head">
          <h2 className="vl-h2">Stock on hand</h2>
          <p className="vl-sub">Counted by batch, with expiry. Updated with every receipt.</p>
        </header>
        <div className="vl-grid">
          <StockTable batches={batches} />
          <div className="vl-right">
            <form className="vl-receive" onSubmit={receive} noValidate>
              <h3 className="vl-h3">Receive stock</h3>
              <label className="vl-field">
                <span>Batch</span>
                <select value={batchId} onChange={(e) => setBatchId(e.target.value)}>
                  {batches.map((b) => (
                    <option key={b.batch} value={b.batch}>
                      {b.batch}, {b.product}
                    </option>
                  ))}
                </select>
              </label>
              <label className="vl-field">
                <span>Quantity</span>
                <input
                  inputMode="numeric"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'vl-qty-error' : undefined}
                />
              </label>
              {error ? (
                <p id="vl-qty-error" className="vl-error">
                  {error}
                </p>
              ) : null}
              <button type="submit" className="vl-button">
                Receive stock
              </button>
              <p role="status" className="vl-done">
                {done ? (
                  <>
                    <CheckCircle size={16} weight="fill" aria-hidden="true" /> {done}
                  </>
                ) : null}
              </p>
            </form>
            <AlertList batches={batches} />
          </div>
        </div>
      </div>
    </div>
  )
}
