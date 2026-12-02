import { Link } from 'react-router'
import { offers } from './offers'
import { useDocumentTitle } from './useDocumentTitle'

/** Starting prices only, in pesos and US dollars. A project's own price follows in a written proposal. */
export function PricingPage() {
  useDocumentTitle('Pricing')
  return (
    <div className="frame">
      <header className="frame-bar">
        <Link to="/" className="frame-back">
          All projects
        </Link>
      </header>
      <main className="info">
        <h1 className="info-heading">Pricing</h1>
        <p className="info-lead">
          Every project has a fixed price, agreed in writing before work starts. These are starting
          prices. We don't quote on the first call: we review what your project needs, then send the
          fixed price in a written proposal.
        </p>
        <ul className="offers" aria-label="Starting prices">
          {offers.map((o) => (
            <li key={o.name} className="offer">
              <h2 className="offer-name">{o.name}</h2>
              <p className="offer-what">{o.what}</p>
              <p className="offer-price">
                <span>
                  from {o.php}
                  {o.per ? ` ${o.per}` : ''}
                </span>
                <span className="offer-usd">
                  from {o.usd}
                  {o.per ? ` ${o.per}` : ''}
                </span>
              </p>
            </li>
          ))}
        </ul>
        <div className="info-notes">
          <p>
            Prices are before tax. Peso prices apply to businesses registered and billed in the
            Philippines; everyone else pays in US dollars.
          </p>
          <p>
            Running costs such as your domain, hosting and platform plan are paid by you directly to
            each provider, in your own name, and every one is listed in your quote.
          </p>
          <p>
            <Link to="/how-we-work" className="ol-link">
              See how we work
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
