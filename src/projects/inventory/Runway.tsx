import { useMemo, useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import { BATCH_COUNT, JUMP_DAYS, LOW_PRODUCTS, MAX_OFFSET, PRODUCTS, runwayAt } from './data'
import { RunwayLanes } from './RunwayLanes'

const NAV = ['Runway', 'Stock list', 'Deliveries', 'Returns']

function joinNames(names: string[]): string {
  if (names.length < 2) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

/** The expiry runway screen. Without handlers it is a still picture of today. */
export function RunwayScreen({
  offset = 0,
  entering = false,
  drafted = false,
  onJump,
  onBack,
  onDraft,
}: {
  offset?: number
  entering?: boolean
  drafted?: boolean
  onJump?: () => void
  onBack?: () => void
  onDraft?: () => void
}) {
  const view = useMemo(() => runwayAt(offset), [offset])
  const { batches, units } = view.sellFirst

  return (
    <div className="vr">
      <header className="vr-top">
        <span className="vr-mark">
          <i aria-hidden="true" />
          Vialine
        </span>
        <nav className="vr-nav" aria-label="Sections">
          {NAV.map((item) => (
            <span
              key={item}
              className={item === 'Runway' ? 'vr-on' : undefined}
              aria-current={item === 'Runway' ? 'page' : undefined}
            >
              {item}
            </span>
          ))}
        </nav>
        <div className="vr-ctl">
          <span>{view.range}</span>
          <button type="button" className="vr-btn" onClick={onBack}>
            Back to today
          </button>
          <button
            type="button"
            className="vr-btn vr-btn-main"
            onClick={onJump}
            disabled={offset >= MAX_OFFSET}
          >
            Jump a month
          </button>
        </div>
      </header>

      <div className="vr-head">
        <h2>
          Expiry runway
          <small>
            {BATCH_COUNT} batches across {PRODUCTS.length} products
          </small>
        </h2>
        <div className="vr-months" aria-hidden="true">
          {view.months.map((m) => (
            <span key={m.key} style={{ left: `${m.left}%` }}>
              {m.label}
            </span>
          ))}
        </div>
      </div>

      <RunwayLanes view={view} entering={entering} />

      <div className="vr-foot">
        <p data-testid="runway-summary" aria-live="polite">
          <b>
            Sell first: {batches} batch{batches === 1 ? '' : 'es'}, {units} units.
          </b>{' '}
          {view.expired ? `${view.expired} expired on the shelf.` : 'Nothing expired on the shelf.'}
        </p>
        <p>
          <b>Below reorder level:</b> {joinNames(LOW_PRODUCTS)}.
        </p>
        <button type="button" className="vr-btn vr-btn-main" onClick={onDraft}>
          {drafted ? `Order drafted, ${LOW_PRODUCTS.length} items` : 'Draft the order'}
        </button>
      </div>
    </div>
  )
}

/** The working runway: jump a month at a time, go back to today, draft the order. */
export function RunwayApp() {
  const reduce = usePrefersReducedMotion()
  const [offset, setOffset] = useState(0)
  const [arrived, setArrived] = useState(false)
  const [drafted, setDrafted] = useState(false)

  return (
    <RunwayScreen
      offset={offset}
      entering={!reduce && !arrived}
      drafted={drafted}
      onJump={() => {
        setArrived(true)
        setOffset((o) => Math.min(o + JUMP_DAYS, MAX_OFFSET))
      }}
      onBack={() => {
        setArrived(true)
        setOffset(0)
      }}
      onDraft={() => setDrafted(true)}
    />
  )
}
