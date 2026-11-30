/**
 * The mess: orders arrive in three separate inboxes, each with its own unread count, and the
 * same last vase is promised to two people.
 */
const INBOXES = [
  {
    app: 'Shop chat',
    tone: 'kc-b-blue',
    unread: 14,
    msgs: ['2 speckled mugs pls', 'did u ship mine??', 'price of moss bowls?'],
  },
  {
    app: 'Photo app',
    tone: 'kc-b-pink',
    unread: 27,
    msgs: ['vase still avail?', 'DM me the total', 'ordered last week no reply'],
  },
  {
    app: 'Market page',
    tone: 'kc-b-green',
    unread: 9,
    msgs: ['1 ash glaze vase, paying now', 'is pickup ok', '3 salt plates'],
  },
]

export function Before() {
  return (
    <div className="kc-before">
      {INBOXES.map((box) => (
        <figure key={box.app} className={`kc-b-inbox ${box.tone}`} aria-label={`${box.app} inbox`}>
          <figcaption>
            {box.app}
            <span className="kc-b-unread">{box.unread}</span>
          </figcaption>
          <ul>
            {box.msgs.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </figure>
      ))}
      <p className="kc-b-note">Vase promised to 2 people</p>
    </div>
  )
}
