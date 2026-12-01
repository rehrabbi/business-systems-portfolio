import { YESTERDAY } from './data'

/**
 * The mess: one shared support mailbox. Marisol Vance's complaint was answered twice, four
 * minutes apart, with two different fixes, and a message from yesterday evening is still unread.
 */
interface Mail {
  id: string
  from: string
  subject: string
  preview: string
  time: string
  unread?: boolean
  replies?: number
  count?: number
  selected?: boolean
}

const yesterday = YESTERDAY.toLocaleDateString('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

const TODAY: Mail[] = [
  {
    id: 'm1',
    from: 'Marisol Vance',
    subject: 'Re: Internet cuts out every evening',
    preview: 'I have had two answers four minutes apart. Do I restart the router or…',
    time: '10:39',
    unread: true,
    replies: 2,
    count: 4,
    selected: true,
  },
  {
    id: 'm2',
    from: 'Priya Shah',
    subject: 'No internet!!',
    preview: 'Nothing since about ten to ten. Is it just me?',
    time: '10:37',
    unread: true,
  },
  {
    id: 'm3',
    from: 'Tom Becker',
    subject: 'internet down again',
    preview: 'Kestrel Hill, all lights on the router but no internet',
    time: '10:36',
    unread: true,
  },
  {
    id: 'm4',
    from: 'Leah Morgan',
    subject: 'Is there an outage in Kestrel Hill?',
    preview: 'My neighbours have lost it too. Any idea when it will be back?',
    time: '10:35',
    unread: true,
  },
  {
    id: 'm5',
    from: 'Teodor Kask',
    subject: 'Paying for 300, getting about 90',
    preview: 'Speed test attached again. This is the third time I have written.',
    time: '8:58',
  },
  {
    id: 'm6',
    from: 'Lucía Ferrer',
    subject: 'Phone message: router lights orange',
    preview: 'Caller says lights orange since this morning, no internet, please…',
    time: '8:49',
  },
  {
    id: 'm7',
    from: 'Kwame Asante',
    subject: 'Charged twice for May',
    preview: 'Two payments of $49.00 went out on 1 June. Please refund one.',
    time: '8:31',
  },
]

const EARLIER: Mail[] = [
  {
    id: 'y1',
    from: 'Owen Hale',
    subject: 'No internet since Friday, please call me',
    preview: 'I have tried everything on your help page. I work from home and…',
    time: `${yesterday}, 6:12 PM`,
    unread: true,
  },
  {
    id: 'y2',
    from: 'Hamid Qureshi',
    subject: 'Landline crackles since the storm',
    preview: 'Thanks for getting back to me. It is still crackling today.',
    time: `${yesterday}, 4:40 PM`,
    replies: 1,
  },
  {
    id: 'y3',
    from: 'Greta Sorensen',
    subject: 'Refund for the April outage',
    preview: 'You said a credit would show on my May bill. It did not.',
    time: `${yesterday}, 2:05 PM`,
    replies: 1,
  },
]

interface ThreadMsg {
  id: string
  from: string
  role: 'customer' | 'agent'
  when: string
  body: string
}

const THREAD: ThreadMsg[] = [
  {
    id: 't1',
    from: 'Marisol Vance',
    role: 'customer',
    when: 'Mon 15 Jun, 8:51',
    body: 'My internet drops every evening around 8 and comes back by itself after a few minutes. That is three nights in a row now. I work from home in the evenings, so please help.',
  },
  {
    id: 't2',
    from: 'Sam Okoro, for Loop Support',
    role: 'agent',
    when: 'Mon 15 Jun, 9:57',
    body: 'Hi Marisol, sorry about this. Please switch your router off at the wall, wait 30 seconds and switch it back on. That usually sorts it out.',
  },
  {
    id: 't3',
    from: 'Rosa Delgado, for Loop Support',
    role: 'agent',
    when: 'Mon 15 Jun, 10:01',
    body: 'Hi Marisol, I can see your line dropped three times last night, so the fault is on the line, not your router. I have booked a technician for Wednesday 17 June, 8 to 12. No need to restart anything.',
  },
  {
    id: 't4',
    from: 'Marisol Vance',
    role: 'customer',
    when: 'Mon 15 Jun, 10:39',
    body: 'I have had two answers four minutes apart. Do I restart the router or wait in for a technician on Wednesday? Which one of you is right?',
  },
]

function MailRow({ m }: { m: Mail }) {
  const cls = ['lb-mail', m.unread ? 'unread' : '', m.selected ? 'sel' : ''].join(' ')
  return (
    <div className={cls}>
      <span className="lb-check" />
      <div className="lb-mail-main">
        <div className="lb-mail-top">
          <span className="lb-from">{m.from}</span>
          {m.count && <span className="lb-count">{m.count}</span>}
          <span className="lb-time">{m.time}</span>
        </div>
        <div className="lb-subj">
          {m.replies ? (
            <span className="lb-replied" title="Replied">
              ↩{m.replies > 1 ? ` ${m.replies}` : ''}
            </span>
          ) : null}
          {m.subject}
        </div>
        <div className="lb-prev">{m.preview}</div>
      </div>
    </div>
  )
}

const FOLDERS: [string, string][] = [
  ['Inbox', '214'],
  ['Drafts', '3'],
  ['Sent items', ''],
  ['Deleted items', '41'],
  ['Archive', ''],
  ['Junk email', '9'],
]

export function Before() {
  return (
    <div className="lb">
      <div className="lb-bar">
        <span className="lb-waffle" />
        <span className="lb-app">Mail</span>
        <span className="lb-search">Search mail and people</span>
        <span className="lb-bar-me">Signed in as support (shared)</span>
      </div>
      <div className="lb-tools">
        <span className="lb-new">New message</span>
        <span>Reply</span>
        <span>Reply all</span>
        <span>Forward</span>
        <span>Delete</span>
        <span>Archive</span>
        <span>Move to</span>
        <span>Flag</span>
      </div>
      <div className="lb-main">
        <div className="lb-folders">
          <div className="lb-box">Support (shared)</div>
          {FOLDERS.map(([name, n]) => (
            <div key={name} className={name === 'Inbox' ? 'lb-folder on' : 'lb-folder'}>
              <span>{name}</span>
              {n && <b>{n}</b>}
            </div>
          ))}
          <div className="lb-shared">
            <span>Open on 4 computers</span>
            Rosa, Sam, Ade and Mei
          </div>
        </div>

        <div className="lb-list">
          <div className="lb-list-head">
            <span className="on">Focused</span>
            <span>Other</span>
            <span className="lb-filter">Filter</span>
          </div>
          <div className="lb-day">Today</div>
          {TODAY.map((m) => (
            <MailRow key={m.id} m={m} />
          ))}
          <div className="lb-day">Yesterday</div>
          {EARLIER.map((m) => (
            <MailRow key={m.id} m={m} />
          ))}
        </div>

        <div className="lb-read">
          <h2 className="lb-read-subj">Internet cuts out every evening</h2>
          <div className="lb-read-meta">4 messages in this conversation</div>
          {THREAD.map((t) => (
            <div key={t.id} className={`lb-msg ${t.role}`}>
              <div className="lb-msg-head">
                <em className="lb-av">
                  {t.from
                    .split(',')[0]
                    ?.split(' ')
                    .map((w) => w[0])
                    .join('')}
                </em>
                <div>
                  <b>{t.from}</b>
                  <span>To: {t.role === 'agent' ? 'Marisol Vance' : 'Support (shared)'}</span>
                </div>
                <span className="lb-when">{t.when}</span>
              </div>
              <p className="lb-body">{t.body}</p>
            </div>
          ))}
          <div className="lb-draft">
            <div className="lb-draft-head">
              <b>Draft</b>
              <span>Ade Lindqvist is also replying, saved 10:41</span>
            </div>
            <p className="lb-body">
              Hi Marisol, we are seeing problems in a few areas this morning, so it may be best to
              wait a day and see if it settles…
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
