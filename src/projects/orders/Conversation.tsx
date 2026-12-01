import { useId } from 'react'
import { CHANNEL_NAME, parts } from './data'
import { ChannelIcon } from './icons'
import { type InboxState, replyFor, selected } from './inbox'

/** The open conversation, with the words lifted into the order slip highlighted. */
export function Conversation({ state, onReply }: { state: InboxState; onReply: () => void }) {
  const titleId = useId()
  const m = selected(state)
  const channel = CHANNEL_NAME[m.channel]
  const sent = state.replied.includes(m.id)
  const n = m.thread.length

  return (
    <section className="ka-conv" aria-labelledby={titleId}>
      <div>
        <h2 id={titleId}>{m.who}</h2>
        <p className="ka-meta">
          <ChannelIcon channel={m.channel} />
          <span>
            {channel}, {n} message{n > 1 ? 's' : ''} today. {m.note}.
          </span>
        </p>
      </div>
      <div className="ka-thread">
        {m.thread.map((bubble) => (
          <div key={bubble.id} className={`ka-b ${bubble.side}`}>
            <p>
              {parts(bubble.text).map((p) =>
                p.picked ? <mark key={p.id}>{p.text}</mark> : <span key={p.id}>{p.text}</span>,
              )}
            </p>
            <small>{bubble.time}</small>
          </div>
        ))}
        {m.item && (
          <p className="ka-hint">
            <i aria-hidden="true" />
            Picked out of the message and copied into the order slip
          </p>
        )}
      </div>
      <div className={sent ? 'ka-compose sent' : 'ka-compose'}>
        <p className="ka-compose-label">{sent ? `Sent on ${channel}` : `Reply on ${channel}`}</p>
        <p className="ka-reply">{replyFor(state, m)}</p>
        <button type="button" className="ka-btn" disabled={sent} onClick={onReply}>
          {sent ? 'Sent' : 'Send reply'}
        </button>
      </div>
    </section>
  )
}
