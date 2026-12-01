/**
 * The mess: clock-ins posted as selfies in the staff group chat, and a paper logbook with
 * crossed-out times. Payroll is worked out from both, by hand. Drawn at 1440 x 810.
 */
interface ChatMessage {
  who: string
  text: string
  time: string
  photo?: boolean
  mine?: boolean
}

const CHAT: ChatMessage[] = [
  { who: 'Theo', text: 'opening ML now', time: '6:58', photo: true },
  { who: 'Mara', text: 'in!!', time: '7:14', photo: true },
  { who: 'Sol', text: 'bus is late sorry, 10 min', time: '11:06' },
  { who: 'Jonah', text: 'forgot to clock out sun, left around 8?', time: '9:02' },
  { who: 'You', text: 'who closed QS on thursday??', time: '9:40', mine: true },
  { who: 'Priya', text: 'here since 6:30 btw', time: '9:41' },
]

interface LogLine {
  day: string
  name: string
  in: string
  out: string
  note: string
  struck?: string
}

const LOG: LogLine[] = [
  { day: 'Mon', name: 'Mara', in: '7:00', out: '4:00', note: '' },
  { day: 'Mon', name: 'Jonah', in: '11:00', out: '', note: '??' },
  { day: 'Tue', name: 'Sol', in: '11:15', out: '8:00', note: 'late? ask', struck: '11:00' },
  { day: 'Wed', name: 'Priya', in: '6:30', out: '3:30', note: '' },
  { day: 'Thu', name: 'Ines', in: '8:00', out: '5:00', note: '' },
  { day: 'Sat', name: 'Theo', in: '7:35', out: '4:00', note: 'tablet off?', struck: '6:55' },
  { day: 'Sun', name: 'Jonah', in: '11:00', out: '', note: '??' },
]

export function Before() {
  return (
    <div className="hh-before">
      <figure className="hh-phone" aria-label="Staff group chat with clock-in selfies">
        <div className="hh-phone-bar" aria-hidden="true">
          <span>9:41</span>
          <span>5G</span>
        </div>
        <p className="hh-chat-title">
          H&amp;H crew<small className="hh-chat-count">14 members</small>
        </p>
        <ul className="hh-chat">
          {CHAT.map((m) => (
            <li key={m.who + m.time} className={`hh-msg${m.mine ? ' hh-msg-mine' : ''}`}>
              {m.mine ? null : <span className="hh-msg-who">{m.who}</span>}
              {m.photo ? <span className="hh-msg-photo" aria-hidden="true" /> : null}
              <span className="hh-msg-text">{m.text}</span>
              <span className="hh-msg-time">{m.time}</span>
            </li>
          ))}
        </ul>
      </figure>
      <figure className="hh-log" aria-label="Paper time logbook">
        <p className="hh-log-title">TIME LOG, week 24</p>
        <table>
          <thead>
            <tr>
              <th>day</th>
              <th>name</th>
              <th>in</th>
              <th>out</th>
              <th>note</th>
            </tr>
          </thead>
          <tbody>
            {LOG.map((r) => (
              <tr key={`${r.day}-${r.name}`}>
                <td>{r.day}</td>
                <td>{r.name}</td>
                <td>
                  {r.struck ? <s>{r.struck}</s> : null} {r.in}
                </td>
                <td>{r.out}</td>
                <td className={r.note ? 'hh-log-q' : undefined}>{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="hh-log-foot">total hrs??</p>
      </figure>
    </div>
  )
}
