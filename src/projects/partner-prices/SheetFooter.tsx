import { ANNOUNCED, MOVED_ON, PRINTED } from './data'

/** The three notes along the bottom of the sheet, set like the small print of a trade list. */
export function SheetFooter() {
  return (
    <footer className="pp-foot">
      <div>
        <b>Announced, not yet in these prices</b>
        {ANNOUNCED.map((line) => (
          <p key={line}>
            <i className="pp-mk pp-mk-next" aria-hidden="true" />
            {line}
          </p>
        ))}
      </div>
      <div>
        <b>Moved this month</b>
        {MOVED_ON.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div>
        <b>If you print it</b>
        <p>A printout is only true for the day it is printed.</p>
        <p>{PRINTED}</p>
      </div>
    </footer>
  )
}
