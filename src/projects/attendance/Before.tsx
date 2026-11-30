/**
 * The mess: clock-ins posted as selfies in the staff group chat, and a paper logbook with
 * crossed-out times. Payroll is worked out from both, by hand.
 */
const CHAT = [
  { who: 'Mara', text: 'in!!', time: '7:14', photo: true },
  { who: 'Sol', text: 'bus is late sorry, 10 min', time: '7:06', photo: false },
  { who: 'Theo', text: 'opening now', time: '6:24', photo: true },
  {
    who: 'Jonah',
    text: 'forgot to clock out yesterday, left around 3?',
    time: '7:02',
    photo: false,
  },
  { who: 'Priya', text: 'here since 5 btw', time: '9:40', photo: false },
]

const LOG_COLUMNS = ['day', 'name', 'in', 'out', 'note']

const LOG: string[][] = [
  ['Mon', 'Mara', '7:00', '3:30', ''],
  ['Mon', 'Jonah', '7:00', '', '??'],
  ['Tue', 'Sol', '7:15', '3:30', 'late? ask'],
  ['Tue', 'Priya', '5:00', '1:30', ''],
]

export function Before() {
  return (
    <div className="hh-before">
      <figure className="hh-chat" aria-label="Staff group chat with clock-in selfies">
        <p className="hh-chat-title">H&amp;H crew</p>
        <ul>
          {CHAT.map((m) => (
            <li key={m.who + m.time} className="hh-msg">
              <span className="hh-msg-who">{m.who}</span>
              {m.photo ? <span className="hh-msg-photo" aria-hidden="true" /> : null}
              <span className="hh-msg-text">{m.text}</span>
              <span className="hh-msg-time">{m.time}</span>
            </li>
          ))}
        </ul>
      </figure>
      <figure className="hh-log" aria-label="Paper time logbook">
        <p className="hh-log-title">TIME LOG</p>
        <table>
          <tbody>
            {LOG.map((r) => (
              <tr key={`${r[0]}-${r[1]}`}>
                {r.map((cell, i) => (
                  <td key={LOG_COLUMNS[i]} className={cell.includes('?') ? 'hh-log-q' : undefined}>
                    {i === 2 && cell === '7:15' ? (
                      <>
                        <s>7:00</s> {cell}
                      </>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    </div>
  )
}
