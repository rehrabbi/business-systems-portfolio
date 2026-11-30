import { ArrowRight } from '@phosphor-icons/react/dist/csr/ArrowRight'
import { Camera } from '@phosphor-icons/react/dist/csr/Camera'
import { ChatCircle } from '@phosphor-icons/react/dist/csr/ChatCircle'
import { Storefront } from '@phosphor-icons/react/dist/csr/Storefront'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import {
  type Channel,
  MESSAGES,
  type Message,
  money,
  ORDERS,
  type Order,
  STAGES,
  STOCK,
  type Stage,
} from './data'

const CHANNEL_ICON: Record<Channel, typeof ChatCircle> = {
  'Shop chat': ChatCircle,
  'Photo app': Camera,
  'Market page': Storefront,
}

export function Brand() {
  return (
    <span className="kc-brand">
      <span className="kc-mark" aria-hidden="true" />
      Kiln &amp; Clay
    </span>
  )
}

function OrderCard({ order, onMove }: { order: Order; onMove?: (o: Order) => void }) {
  const reduce = usePrefersReducedMotion()
  const next = STAGES[STAGES.indexOf(order.stage) + 1]
  const Icon = CHANNEL_ICON[order.channel]
  return (
    <motion.article
      layout={!reduce}
      layoutId={reduce ? undefined : order.id}
      // The signature tilt: a card leans as it travels to its new column, then settles.
      initial={reduce ? false : { rotate: -4, scale: 0.97 }}
      animate={{ rotate: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="kc-card"
      aria-label={`${order.id}, ${order.customer}`}
    >
      <div className="kc-card-top">
        <span className="kc-id">{order.id}</span>
        <span className="kc-channel">
          <Icon size={14} weight="bold" aria-hidden="true" />
          {order.channel}
        </span>
      </div>
      <p className="kc-customer">{order.customer}</p>
      <p className="kc-items">{order.items}</p>
      <div className="kc-card-foot">
        <span className="kc-total">{money(order.total)}</span>
        {next && onMove ? (
          <button type="button" className="kc-move" onClick={() => onMove(order)}>
            Move to {next}
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </motion.article>
  )
}

export function Board({ orders, onMove }: { orders: Order[]; onMove?: (o: Order) => void }) {
  return (
    <LayoutGroup>
      <div className="kc-board">
        {STAGES.map((stage) => {
          const inStage = orders.filter((o) => o.stage === stage)
          return (
            <section key={stage} className="kc-col" aria-label={`${stage}, ${inStage.length}`}>
              <h3 className="kc-col-head">
                {stage}
                <span className="kc-count" data-testid="column-count">
                  {inStage.length}
                </span>
              </h3>
              <AnimatePresence initial={false}>
                {inStage.map((o) => (
                  <OrderCard key={o.id} order={o} onMove={onMove} />
                ))}
              </AnimatePresence>
            </section>
          )
        })}
      </div>
    </LayoutGroup>
  )
}

function Inbox({
  messages,
  stock,
  errors,
  onMake,
}: {
  messages: Message[]
  stock: Record<string, number>
  errors: Record<string, string>
  onMake: (m: Message) => void
}) {
  return (
    <section className="kc-inbox" aria-label="Messages to turn into orders">
      <h3 className="kc-h3">From all three inboxes</h3>
      <ul>
        {messages.map((m) => {
          const Icon = CHANNEL_ICON[m.channel]
          return (
            <li key={m.id} className="kc-msg" aria-label={`${m.customer}, ${m.channel}`}>
              <span className="kc-channel">
                <Icon size={14} weight="bold" aria-hidden="true" />
                {m.channel}
              </span>
              <strong>{m.customer}</strong>
              <p>{m.text}</p>
              <div className="kc-msg-foot">
                <span className="kc-stock-note">
                  {stock[m.product] ?? 0} {m.product} left
                </span>
                <button type="button" className="kc-make" onClick={() => onMake(m)}>
                  Make order
                </button>
              </div>
              {errors[m.id] ? <p className="kc-error">{errors[m.id]}</p> : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function OrderApp() {
  const [orders, setOrders] = useState(ORDERS)
  const [stock, setStock] = useState(STOCK)
  const [messages, setMessages] = useState(MESSAGES)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serial, setSerial] = useState(1045)

  const move = (o: Order) => {
    const next = STAGES[STAGES.indexOf(o.stage) + 1] as Stage | undefined
    if (!next) return
    setOrders((all) => all.map((x) => (x.id === o.id ? { ...x, stage: next } : x)))
  }

  const make = (m: Message) => {
    if ((stock[m.product] ?? 0) <= 0) {
      setErrors((e) => ({ ...e, [m.id]: `${m.product} is sold out. Offer a different glaze.` }))
      return
    }
    setStock((s) => ({ ...s, [m.product]: (s[m.product] ?? 0) - 1 }))
    setOrders((all) => [
      {
        id: `KC-${serial}`,
        customer: m.customer,
        items: m.product,
        total: m.price,
        channel: m.channel,
        stage: 'New',
      },
      ...all,
    ])
    setSerial((n) => n + 1)
    setMessages((all) => all.filter((x) => x.id !== m.id))
  }

  const soldOut = Object.entries(stock).filter(([, n]) => n <= 0)

  return (
    <div className="kc-app">
      <header className="kc-top">
        <Brand />
        <ul className="kc-stock" aria-label="Stock">
          {Object.entries(stock).map(([name, n]) => (
            <li key={name} className={n <= 0 ? 'kc-out' : undefined}>
              {n <= 0 ? `${name}: sold out` : `${name} ${n}`}
            </li>
          ))}
        </ul>
      </header>
      {soldOut.length > 0 ? (
        <p className="kc-sr" role="status">
          {soldOut.map(([n]) => `${n} sold out`).join(', ')}
        </p>
      ) : null}
      <div className="kc-body">
        <Inbox messages={messages} stock={stock} errors={errors} onMake={make} />
        <Board orders={orders} onMove={move} />
      </div>
    </div>
  )
}
