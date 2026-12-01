import { useState } from 'react'
import { Axis, DepartmentRow } from './DepartmentRow'
import {
  BURSAR,
  DEPARTMENTS,
  FIRST_SELECTED,
  headingOver,
  todayLine,
  totals,
  WAITING,
  YEAR_LABEL,
} from './data'
import { amount, overLine, whole } from './format'
import { WaitingList } from './WaitingList'
import { YearChart } from './YearChart'

const NAV = ['Budget year', 'Requests to approve', 'Orders', 'Suppliers']

function Legend() {
  return (
    <ul className="pu-legend" aria-label="Key">
      <li>
        <i className="k-sp" />
        Spent
      </li>
      <li>
        <i className="k-co" />
        Ordered
      </li>
      <li>
        <i className="k-pe" />
        Waiting
      </li>
      <li>
        <i className="k-line" />
        Budget
      </li>
      <li>
        <i className="k-dia" />
        Forecast, 31 Aug
      </li>
    </ul>
  )
}

/**
 * The bursar's budget year: one row per department against its budget line, and beside it the
 * picked department's year by month and the requests waiting for approval.
 */
export function BudgetYear() {
  const [picked, setPicked] = useState(FIRST_SELECTED)
  const d = DEPARTMENTS.find((x) => x.name === picked) ?? DEPARTMENTS[0]
  const sum = totals(DEPARTMENTS)
  if (!d) return null

  return (
    <div className="pu">
      <header className="pu-top">
        <span className="pu-mark">
          <i aria-hidden="true">H</i>Halden School
        </span>
        <nav className="pu-nav" aria-label="Sections">
          {NAV.map((n, k) => (
            <span
              key={n}
              className={k === 0 ? 'on' : undefined}
              aria-current={k === 0 ? 'page' : undefined}
            >
              {n}
            </span>
          ))}
        </nav>
        <span className="pu-who">
          Bursar, <b>{BURSAR}</b>
        </span>
      </header>

      <div className="pu-head">
        <div>
          <h1>{YEAR_LABEL}</h1>
          <p>
            {todayLine()} <b>{`${whole(sum.spent)} spent of ${whole(sum.budget)}.`}</b>{' '}
            {whole(sum.ordered)} ordered and not yet paid, {amount(sum.waiting)} waiting for
            approval. {overLine(sum.over)}
          </p>
        </div>
        <Legend />
      </div>

      <div className="pu-main">
        <fieldset className="pu-rows">
          <legend className="pu-sr">Departments</legend>
          <Axis />
          {DEPARTMENTS.map((row, i) => (
            <DepartmentRow
              key={row.name}
              d={row}
              index={i}
              selected={row.name === d.name}
              onSelect={() => setPicked(row.name)}
            />
          ))}
        </fieldset>

        <aside className="pu-side" aria-label={`${d.name} detail`}>
          <h2>
            {d.name} across the year
            <small>Spent so far against the {whole(d.budget)} budget, by month</small>
          </h2>
          <YearChart d={d} />
          <p className="pu-why" key={d.name}>
            <b>{headingOver(d) ? 'Heading over.' : 'On track.'}</b> {d.why}
          </p>
          <WaitingList requests={WAITING} />
        </aside>
      </div>
      <span className="pu-sr" aria-live="polite">
        {`Showing ${d.name}, forecast ${whole(d.forecast)}`}
      </span>
    </div>
  )
}
