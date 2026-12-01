import type { CSSProperties } from 'react'
import {
  type PlacedBatch,
  pillWidth,
  type RunwayView,
  SELL_FIRST_DAYS,
  SOON_DAYS,
  SPAN_DAYS,
  ZONE_LABEL,
} from './data'

const pct = (days: number) => `${(days / SPAN_DAYS) * 100}%`

function Pill({
  batch,
  selected,
  entering,
}: {
  batch: PlacedBatch
  selected: boolean
  entering: boolean
}) {
  const classes = ['vr-pill', `vr-pill-${batch.zone}`]
  if (selected) classes.push('vr-pill-sel')
  if (entering) classes.push('vr-pill-enter')
  return (
    <li
      className={classes.join(' ')}
      style={
        {
          left: `${batch.left}%`,
          minWidth: `${pillWidth(batch.units)}px`,
          '--i': batch.order,
        } as CSSProperties
      }
    >
      <b>{batch.units}</b>
      <span>{batch.code}</span>
      <span className="vr-sr">
        , expires {batch.expiresLabel}, {ZONE_LABEL[batch.zone]}
      </span>
    </li>
  )
}

/**
 * One lane per product on a 400-day runway: today at the left edge, the sell-first and next 90
 * days zones behind, and one pill per batch placed where it expires.
 */
export function RunwayLanes({ view, entering }: { view: RunwayView; entering: boolean }) {
  // The batch to move to the front: the soonest one still in date and inside sell first.
  const next = view.rows
    .flatMap((r) => r.batches)
    .filter((b) => b.zone === 'now')
    .sort((a, b) => a.daysLeft - b.daysLeft)[0]

  const last = view.rows.length - 1
  return (
    <section className="vr-grid" aria-label="Batches by expiry date">
      <div className="vr-zones" aria-hidden="true">
        <div
          className="vr-zone vr-zone-soon"
          style={{ left: pct(SELL_FIRST_DAYS), width: pct(SOON_DAYS - SELL_FIRST_DAYS) }}
        >
          <b>Next 90 days</b>
        </div>
        <div className="vr-zone vr-zone-now" style={{ left: 0, width: pct(SELL_FIRST_DAYS) }}>
          <b>Sell first</b>
        </div>
      </div>
      <div className="vr-today">
        <span className="vr-today-label">{view.todayLabel}</span>
      </div>
      {view.rows.map(({ product, batches }, i) => (
        <div className={`vr-row ${i === last ? 'vr-row-last' : ''}`} key={product.name}>
          <div className="vr-label">
            <b>{product.name}</b>
            <span className={product.low ? 'vr-low' : undefined}>{product.note}</span>
          </div>
          <ul className="vr-lane" aria-label={`${product.name} batches`}>
            {batches.map((b) => (
              <Pill key={b.code} batch={b} selected={b === next} entering={entering} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
