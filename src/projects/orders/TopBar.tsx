import { useId } from 'react'
import { CHANNEL_NAME, CHANNELS, PRODUCT_IDS, PRODUCTS } from './data'
import { ChannelIcon, KilnMark } from './icons'
import type { InboxState } from './inbox'

const shelfName = (many: string) => many.charAt(0).toUpperCase() + many.slice(1)

/** The shop mark, the channel counts and the shelf counts free to sell. */
export function TopBar({ state }: { state: InboxState }) {
  const shelfId = useId()
  const open = state.messages.filter((m) => !m.order)
  const count = (c: string) => open.filter((m) => m.channel === c).length

  return (
    <header className="ka-top">
      <span className="ka-mark">
        <KilnMark />
        Kiln &amp; Clay
      </span>
      <ul className="ka-tabs" aria-label="Channels">
        <li className="on">
          All channels <b>{open.length}</b>
        </li>
        {CHANNELS.map((c) => (
          <li key={c}>
            <ChannelIcon channel={c} />
            {CHANNEL_NAME[c]} {count(c)}
          </li>
        ))}
      </ul>
      <div className="ka-shelf">
        <span id={shelfId}>Free to sell</span>
        <ul aria-labelledby={shelfId}>
          {PRODUCT_IDS.map((k) => {
            const n = state.stock[k]
            const bumped = state.bump?.item === k
            return (
              <li key={k}>
                {shelfName(PRODUCTS[k].many)}{' '}
                <b
                  key={bumped ? `bump-${state.bump?.n}` : 'still'}
                  className={[n ? '' : 'zero', bumped ? 'bump' : ''].join(' ').trim() || undefined}
                >
                  {n}
                </b>
              </li>
            )
          })}
        </ul>
      </div>
    </header>
  )
}
