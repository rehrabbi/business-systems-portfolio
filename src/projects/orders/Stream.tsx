import { CHANNEL_NAME, type Message, what } from './data'
import { ChannelIcon } from './icons'
import type { InboxState } from './inbox'

function Row({ m, on, onOpen }: { m: Message; on: boolean; onOpen: (id: string) => void }) {
  const want = m.order
    ? `Order ${m.order}, ${what(m.item ?? 'mug', m.qty ?? 1)}`
    : m.item
      ? `Wants ${what(m.item, m.qty ?? 1)}`
      : 'A question, no order yet'
  return (
    <button
      type="button"
      className={['ka-msg', on ? 'on' : '', m.order ? 'done' : ''].join(' ').trim()}
      data-id={m.id}
      aria-current={on ? 'true' : undefined}
      onClick={() => onOpen(m.id)}
    >
      <span className="ka-ch" title={CHANNEL_NAME[m.channel]}>
        <ChannelIcon channel={m.channel} />
        <span className="ka-sr">{CHANNEL_NAME[m.channel]}: </span>
      </span>
      <span className="ka-who">{m.who}</span>
      <span className="ka-time">{m.time}</span>
      {!m.order && <span className="ka-ex">{m.excerpt}</span>}
      <span className={m.item ? 'ka-want' : 'ka-want q'}>{want}</span>
    </button>
  )
}

/** Every message from the three channels in one stream, newest questions first. */
export function Stream({ state, onOpen }: { state: InboxState; onOpen: (id: string) => void }) {
  const open = state.messages.filter((m) => !m.order)
  const done = state.messages.filter((m) => m.order)
  return (
    <section className="ka-stream" aria-label="Messages from every channel">
      <h3>
        <span>Needs an answer</span>
        <span>{open.length}</span>
      </h3>
      {open.map((m) => (
        <Row key={m.id} m={m} on={m.id === state.sel} onOpen={onOpen} />
      ))}
      <h3 className="later">
        <span>Made into orders today</span>
        <span>{done.length}</span>
      </h3>
      {done.map((m) => (
        <Row key={m.id} m={m} on={m.id === state.sel} onOpen={onOpen} />
      ))}
    </section>
  )
}
