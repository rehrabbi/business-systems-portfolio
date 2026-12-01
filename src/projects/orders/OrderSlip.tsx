import { useId } from 'react'
import {
  CHANNEL_NAME,
  firstName,
  type Message,
  money,
  NEXT_FIRING,
  PACK_BY,
  POSTAGE,
  PRODUCT_IDS,
  PRODUCTS,
  totalFor,
} from './data'
import { PieceIcon } from './icons'
import { draftNumber, type InboxState, isSoldOut, lastBuyer, selected } from './inbox'

interface SlipProps {
  state: InboxState
  onQty: (delta: 1 | -1) => void
  onMake: () => void
  onNext: () => void
}

function Source({ m, made, landed }: { m: Message; made: boolean; landed: boolean }) {
  return (
    <div className={landed ? 'ka-src land' : 'ka-src'}>
      <b>
        {made ? 'Made from' : 'Filled from'} {firstName(m.who)}'s message, {CHANNEL_NAME[m.channel]}{' '}
        {m.time}
      </b>
      {m.excerpt}
    </div>
  )
}

/** A question fills nothing; the slip shows what is free to sell instead. */
function EmptySlip({ state, m, titleId }: { state: InboxState; m: Message; titleId: string }) {
  return (
    <>
      <div className="ka-slip-h">
        <h2 id={titleId}>Order slip</h2>
        <span>Nothing to fill</span>
      </div>
      <Source m={m} made={false} landed={false} />
      <p className="ka-empty">
        This is a question, not an order. Answer it and the slip stays empty until{' '}
        {firstName(m.who)} asks for something.
      </p>
      <dl className="ka-f">
        {PRODUCT_IDS.map((k) => (
          <div key={k} className="ka-f-row">
            <dt>{PRODUCTS[k].name}</dt>
            <dd>
              {state.stock[k]} free to sell, {money(PRODUCTS[k].price)}
            </dd>
          </div>
        ))}
      </dl>
      <button type="button" className="ka-btn main wide" disabled>
        Make order
      </button>
    </>
  )
}

/** The order slip, filled from what the customer wrote. */
export function OrderSlip({ state, onQty, onMake, onNext }: SlipProps) {
  const titleId = useId()
  const m = selected(state)

  if (!m.item) {
    return (
      <section className="ka-slip" aria-labelledby={titleId}>
        <EmptySlip state={state} m={m} titleId={titleId} />
      </section>
    )
  }

  const p = PRODUCTS[m.item]
  const qty = m.qty ?? 1
  const have = state.stock[m.item]
  const made = !!m.order
  const out = isSoldOut(state, m)
  const landed = made && state.justMade === m.id
  const after = have - qty
  const pieces = Array.from({ length: have }, (_, i) => ({
    id: `piece-${i + 1}`,
    go: !made && i >= have - qty,
  }))
  const [street, town] = m.addr ?? ['', '']

  return (
    <section className="ka-slip" aria-labelledby={titleId}>
      <div className="ka-slip-h">
        <h2 id={titleId}>Order slip</h2>
        <span>{m.order ?? `Draft ${draftNumber(state.next)}`}</span>
      </div>
      <Source m={m} made={made} landed={landed} />
      <dl className="ka-f">
        <div className="ka-f-row">
          <dt>Item</dt>
          <dd>
            <span className="ka-item">
              <PieceIcon item={m.item} />
              <span>
                <span className="fill">{p.name}</span>
                <small>{p.sub}</small>
              </span>
            </span>
          </dd>
        </div>
        <div className="ka-f-row">
          <dt>Quantity</dt>
          <dd>
            {made ? (
              <b>{qty}</b>
            ) : (
              <span className="ka-qty">
                <button type="button" aria-label="One fewer" onClick={() => onQty(-1)}>
                  &minus;
                </button>
                <b className="fill" data-testid="qty" aria-live="polite">
                  {qty}
                </b>
                <button type="button" aria-label="One more" onClick={() => onQty(1)}>
                  +
                </button>
              </span>
            )}
          </dd>
        </div>
        <div className="ka-f-row">
          <dt>Price</dt>
          <dd>
            {money(p.price)} each, postage {money(POSTAGE)}
          </dd>
        </div>
        <div className="ka-f-row">
          <dt>Pack by</dt>
          <dd>{PACK_BY}</dd>
        </div>
        <div className="ka-f-row">
          <dt>Ship to</dt>
          <dd>
            <span className="fill">{street}</span>
            <br />
            <span className="fill">{town}</span>
          </dd>
        </div>
        <div className="ka-f-row">
          <dt>Total</dt>
          <dd className="ka-total">
            <b>{money(totalFor(m.item, qty))}</b>
          </dd>
        </div>
      </dl>
      {out ? (
        <>
          <div className="ka-out" role="status">
            <b>Sold out, offer another glaze</b>
            <span>
              The last {p.name.toLowerCase()} went to {lastBuyer(state, m.item) ?? 'another buyer'}.
              Offer {p.instead}, or one from the {NEXT_FIRING.day} firing.
            </span>
          </div>
          <button type="button" className="ka-btn main wide" disabled>
            Make order
          </button>
        </>
      ) : made ? (
        <>
          <div className={landed ? 'ka-made in' : 'ka-made'} role="status">
            <b>
              Order {m.order} made at {m.at}
            </b>
            Pack by {PACK_BY.split(',')[0]}. {p.name}: {have} left free to sell.
          </div>
          <button type="button" className="ka-btn wide" onClick={onNext}>
            Open the next message
          </button>
        </>
      ) : (
        <>
          <div className="ka-stock">
            <span data-testid="stock-line">
              {p.name} free to sell: <b>{have}</b>, then <b>{after}</b> after this order
            </span>
            <div className="ka-pcs" aria-hidden="true">
              {pieces.map((pc) => (
                <i key={pc.id} className={pc.go ? 'go' : undefined} />
              ))}
            </div>
          </div>
          <button type="button" className="ka-btn main wide" onClick={onMake}>
            Make order {draftNumber(state.next)}
          </button>
        </>
      )}
    </section>
  )
}
