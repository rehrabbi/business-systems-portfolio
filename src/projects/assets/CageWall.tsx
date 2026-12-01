import { ItemDrawing } from './Drawings'
import { dueNote, isIn, type Shelf, type Slot, slotLabel } from './data'

/** Which slot plays the drop: GP-02 on load (after a short wait), then each fresh check-in. */
export interface DropCue {
  code: string
  onLoad: boolean
}

function SlotBox({ slot, drop }: { slot: Slot; drop: DropCue }) {
  const full = isIn(slot)
  const dropping = drop.code === slot.code && slot.state === 'back'
  const cls = [
    'afl-slot',
    slot.state === 'in' ? '' : `is-${slot.state}`,
    dropping ? 'drop' : '',
    dropping && drop.onLoad ? 'first' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <li className={cls} aria-label={slotLabel(slot)}>
      <div className="afl-bin">
        {full ? (
          <>
            <ItemDrawing kind={slot.drawing} className="afl-obj" />
            {slot.state === 'back' && <em className="afl-tagnote">{slot.backNote}</em>}
          </>
        ) : (
          <>
            <ItemDrawing kind={slot.drawing} className="afl-ghost" />
            <div className="afl-who">
              <b>{slot.holder}</b>
              <span className="afl-who-due">{dueNote(slot.due ?? 0)}</span>
            </div>
          </>
        )}
      </div>
      <div className="afl-plate">
        <span className="c">{slot.code}</span>
        <span className="t">{slot.tag}</span>
        <b>{slot.name}</b>
      </div>
    </li>
  )
}

export function CageWall({ shelves, drop }: { shelves: Shelf[]; drop: DropCue }) {
  return (
    <div className="afl-cage">
      {shelves.map((shelf) => {
        const inN = shelf.slots.filter(isIn).length
        return (
          <section
            key={shelf.letter}
            className="afl-shelf"
            aria-label={`Shelf ${shelf.letter}, ${shelf.title.toLowerCase()}`}
          >
            <div className="afl-shelf-h">
              <b>{shelf.letter}</b>
              <span>{shelf.title}</span>
              <span className="afl-shelf-n">{`${inN} in, ${shelf.slots.length - inN} out`}</span>
            </div>
            <ul className="afl-row">
              {shelf.slots.map((slot) => (
                <SlotBox key={slot.code} slot={slot} drop={drop} />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
