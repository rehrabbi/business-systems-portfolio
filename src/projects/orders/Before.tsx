/**
 * The mess: orders arrive in three separate inboxes, each with its own unread count, and the
 * same last vase is promised to two people.
 */
interface Row {
  who: string
  text: string
  time: string
  unread?: number
  /** A listing photo beside the row, as the market page shows. */
  thumb?: string
}

interface Inbox {
  app: string
  kind: 'chat' | 'photo' | 'market'
  title: string
  unread: number
  rows: Row[]
}

const INBOXES: Inbox[] = [
  {
    app: 'Shop chat',
    kind: 'chat',
    title: 'Chats',
    unread: 14,
    rows: [
      {
        who: 'Ama Boateng',
        text: 'Do you still have the salt plates? I would…',
        time: '10:48',
        unread: 1,
      },
      {
        who: 'Wren Castillo',
        text: 'Please send to 14 Alder Row, Linwick. Happy…',
        time: '9:24',
        unread: 2,
      },
      { who: 'Mei Lin Ota', text: 'Paid, thank you!', time: '8:47' },
      { who: 'Priya Nand', text: 'did u ship mine?? its been a week', time: 'Mon', unread: 3 },
      { who: 'Theo Marsh', text: 'price of the moss bowls?', time: 'Sun', unread: 1 },
      { who: 'Oskar Lind', text: 'ok great, see you saturday', time: 'Sat' },
    ],
  },
  {
    app: 'Photo app',
    kind: 'photo',
    title: 'Messages',
    unread: 27,
    rows: [
      {
        who: 'dana.whitfield',
        text: 'Saw the ash vase in your post. I will take it!',
        time: '10:31',
        unread: 2,
      },
      {
        who: 'junefarrow',
        text: "Love the moss bowls in today's post. I will…",
        time: '10:05',
        unread: 2,
      },
      { who: 'lio.brandt', text: 'vase still avail?', time: '1d', unread: 1 },
      { who: 'elsa_moreau', text: 'ordered last week, no reply…', time: '2d', unread: 4 },
      { who: 'nico.v', text: 'DM me the total pls', time: '3d', unread: 1 },
      { who: 'ruth.abara', text: 'Reacted to your story', time: '4d' },
    ],
  },
  {
    app: 'Market page',
    kind: 'market',
    title: 'Seller inbox',
    unread: 9,
    rows: [
      {
        who: 'Rafael Duarte',
        text: 'Do you post overseas, and how long…',
        time: '11:02',
        unread: 1,
        thumb: 'bowl',
      },
      {
        who: 'Hollis Grant',
        text: 'Is the ash glaze vase still available? I…',
        time: '9:40',
        unread: 2,
        thumb: 'vase',
      },
      {
        who: 'Ruth Abara',
        text: '3 salt plates, can you hold them?',
        time: 'Mon',
        unread: 1,
        thumb: 'plate',
      },
      { who: 'Tomas Reyna', text: 'is pickup ok', time: 'Sun', thumb: 'mug' },
      { who: 'Femi Adeyemi', text: 'Thanks, it arrived safely', time: 'Fri' },
    ],
  },
]

const initials = (who: string) =>
  who
    .replace(/[._]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('')

export function Before() {
  return (
    <div className="kx-desk">
      {INBOXES.map((box) => (
        <figure key={box.app} className={`kx-win kx-${box.kind}`} aria-label={`${box.app} inbox`}>
          <div className="kx-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{box.app}</span>
          </div>
          <figcaption className="kx-head">
            {box.title}
            <span className="kx-unread">{box.unread}</span>
          </figcaption>
          {box.kind === 'photo' && (
            <div className="kx-tabs" aria-hidden="true">
              <span className="on">Primary</span>
              <span>General</span>
              <span>Requests 12</span>
            </div>
          )}
          <ul>
            {box.rows.map((r) => (
              <li key={r.who} className={r.unread ? 'new' : undefined}>
                <span className="kx-av">{initials(r.who)}</span>
                <span className="kx-who">{r.who}</span>
                <span className="kx-time">{r.time}</span>
                <span className="kx-text">{r.text}</span>
                {r.unread ? <span className="kx-dot">{r.unread}</span> : null}
                {r.thumb ? <span className={`kx-thumb kx-t-${r.thumb}`} /> : null}
              </li>
            ))}
          </ul>
        </figure>
      ))}
      <p className="kx-note">
        last ash vase: Hollis said yes 9:40.
        <br />
        Dana too??
      </p>
      <p className="kx-note kx-note-2">reply to Priya!!</p>
    </div>
  )
}
