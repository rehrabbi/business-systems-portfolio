import { useId, useRef, useState } from 'react'
import { CageWall, type DropCue } from './CageWall'
import {
  initialLog,
  initialShelves,
  type LogEntry,
  OVERDUE,
  type Shelf,
  type Slot,
  summary,
  TODAY_LONG,
} from './data'
import { SidePanel } from './SidePanel'

const LOG_SIZE = 3

function Mark() {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true">
      <path d="M2 24L11 7l6 10 3-5 6 12z" fill="#f2f4f5" />
      <path d="M8 24l3-6 3 6" fill="#3c444a" />
    </svg>
  )
}

const listNames = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`

/**
 * The equipment cage in room B04 as it hangs on the wall: 28 slots on four shelves, with the
 * returns due today, the overdue list and today's log beside it.
 */
export function CageScreen() {
  const [shelves, setShelves] = useState<Shelf[]>(initialShelves)
  const [dueToday] = useState<Slot[]>(() =>
    initialShelves()
      .flatMap((s) => s.slots)
      .filter((s) => s.state === 'today'),
  )
  const [returned, setReturned] = useState<string[]>([])
  const [drop, setDrop] = useState<DropCue>({ code: 'D2', onLoad: true })
  const [log, setLog] = useState<LogEntry[]>(initialLog)
  const [remindersSent, setRemindersSent] = useState(false)
  const nextId = useRef(0)
  const titleId = useId()

  const addLog = (text: string) => {
    nextId.current += 1
    const entry: LogEntry = { id: `now-${nextId.current}`, time: 'Now', text }
    setLog((prev) => [entry, ...prev].slice(0, LOG_SIZE))
  }

  const checkIn = (code: string) => {
    const slot = shelves.flatMap((s) => s.slots).find((s) => s.code === code)
    if (!slot || slot.state === 'in' || slot.state === 'back') return
    setShelves((prev) =>
      prev.map((shelf) => ({
        ...shelf,
        slots: shelf.slots.map((s): Slot => {
          if (s.code === code) {
            return { ...s, state: 'back', backNote: 'Back now', holder: undefined, due: undefined }
          }
          // Only the newest return keeps its white tag.
          if (s.state === 'back') return { ...s, state: 'in', backNote: undefined }
          return s
        }),
      })),
    )
    setReturned((prev) => [...prev, code])
    setDrop({ code, onLoad: false })
    addLog(`${slot.name} ${slot.tag} back from ${slot.holder}`)
  }

  const remind = () => {
    setRemindersSent(true)
    addLog(`Reminders sent to ${listNames(OVERDUE.map((o) => o.holder.split(' ')[0] ?? o.holder))}`)
  }

  return (
    <div className="afl-screen">
      <header className="afl-top">
        <span className="afl-mark">
          <Mark />
          Atlas Field Labs
        </span>
        <div className="afl-nav">
          <span className="on">Cage</span>
          <span>People</span>
          <span>Items</span>
          <span>History</span>
        </div>
        <span className="afl-search">Find an item, a tag or a person</span>
        <span className="afl-date">{TODAY_LONG}</span>
      </header>
      <div className="afl-body">
        <section className="afl-main" aria-labelledby={titleId}>
          <div className="afl-head">
            <div>
              <h2 id={titleId}>Equipment cage, room B04</h2>
              <p>{summary(shelves)}</p>
            </div>
            <ul className="afl-key" aria-label="Key">
              <li>
                <i />
                In its slot
              </li>
              <li>
                <i className="k-out" />
                Out, shows who has it
              </li>
              <li>
                <i className="k-late" />
                Overdue
              </li>
            </ul>
          </div>
          <CageWall shelves={shelves} drop={drop} />
        </section>
        <SidePanel
          dueToday={dueToday}
          returned={returned}
          onCheckIn={checkIn}
          remindersSent={remindersSent}
          onRemind={remind}
          log={log}
        />
      </div>
    </div>
  )
}
