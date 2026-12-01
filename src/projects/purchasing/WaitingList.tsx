import { useId } from 'react'
import { DEPARTMENTS, headingOver, type WaitingRequest } from './data'
import { money } from './format'

const isHot = (r: WaitingRequest) =>
  DEPARTMENTS.some((d) => d.name === r.department && headingOver(d))

/** Requests the bursar still has to approve, the ones in departments heading over in maroon. */
export function WaitingList({ requests }: { requests: WaitingRequest[] }) {
  const id = useId()
  return (
    <section className="pu-wait" aria-labelledby={id}>
      <h3>
        <span id={id}>Waiting for your approval</span>
        <span className="pu-count">{requests.length} requests</span>
      </h3>
      <ul aria-labelledby={id}>
        {requests.map((r) => (
          <li key={r.ref} className={isHot(r) ? 'pu-req hot' : 'pu-req'}>
            <span>
              <b>
                {r.department}, {r.what}
              </b>
              {isHot(r) && <span className="pu-sr">Heading over</span>}
              <span className="pu-req-by">
                {r.ref}, {r.by}
              </span>
            </span>
            <em>{money(r.amount)}</em>
          </li>
        ))}
      </ul>
    </section>
  )
}
