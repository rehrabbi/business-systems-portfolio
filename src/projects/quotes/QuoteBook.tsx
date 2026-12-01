import { useId, useState } from 'react'
import {
  newQuote,
  nextNumber,
  OFFICE,
  QUOTES,
  type Quote,
  quoteNumber,
  shortDate,
  whole,
} from './data'
import { FollowUps } from './FollowUps'
import { Roof } from './icons'
import { type Filter, QuoteTable, StatusTabs } from './QuoteTable'

const sum = (quotes: Quote[]) => quotes.reduce((s, q) => s + (q.value ?? 0), 0)

/** Direction C: the office ledger of every quote, beside this week's follow-ups. */
export function QuoteBook() {
  const [quotes, setQuotes] = useState<Quote[]>(QUOTES)
  const [filter, setFilter] = useState<Filter>('all')
  const [done, setDone] = useState<ReadonlySet<number>>(() => new Set())
  const [fresh, setFresh] = useState<ReadonlySet<number>>(() => new Set())

  const next = nextNumber(quotes)
  const waiting = sum(quotes.filter((q) => q.status === 'sent' || q.status === 'viewed'))
  const won = sum(quotes.filter((q) => q.status === 'accepted'))
  const today = shortDate(0).split(' ')
  const titleId = useId()

  const toggle = (no: number) =>
    setDone((prev) => {
      const out = new Set(prev)
      if (out.has(no)) out.delete(no)
      else out.add(no)
      return out
    })

  const startQuote = () => {
    setQuotes((prev) => [newQuote(nextNumber(prev)), ...prev])
    setFresh((prev) => new Set(prev).add(next))
    setFilter((f) => (f === 'all' || f === 'draft' ? f : 'all'))
  }

  return (
    <div className="qb-app">
      <header className="qb-top">
        <span className="qb-mark">
          <Roof />
          Ironclad
        </span>
        <nav className="qb-nav" aria-label="Sections">
          <span className="qb-navi qb-on" aria-current="page">
            Quote book
          </span>
          <span className="qb-navi">Jobs</span>
          <span className="qb-navi">Price list</span>
          <span className="qb-navi">Customers</span>
        </nav>
        <span className="qb-whoami">
          {OFFICE}, office, Monday {today[1]} June
        </span>
      </header>
      <div className="qb-body">
        <section className="qb-main" aria-labelledby={titleId}>
          <div className="qb-head">
            <div>
              <h1 id={titleId}>Quote book, June</h1>
              <p>
                {quotes.length} quotes since 1 June, no number used twice.{' '}
                <b className="qb-fig">{whole(waiting)}</b> waiting on a yes,{' '}
                <b className="qb-fig">{whole(won)}</b> accepted.
              </p>
            </div>
            <div className="qb-new">
              <button type="button" className="qb-btn" onClick={startQuote}>
                New quote
              </button>
              <span className="qb-next" aria-live="polite">
                Next number {quoteNumber(next)}
              </span>
            </div>
          </div>
          <StatusTabs quotes={quotes} filter={filter} onFilter={setFilter} />
          <QuoteTable quotes={quotes} filter={filter} done={done} fresh={fresh} />
        </section>
        <FollowUps quotes={quotes} done={done} onToggle={toggle} />
      </div>
    </div>
  )
}
