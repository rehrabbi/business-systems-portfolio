import { Link } from 'react-router'
import { everyProject, notIncluded, payment, services } from './offers'
import { useDocumentTitle } from './useDocumentTitle'

/** What we build and what each service includes. No prices: they come in a written proposal. */
export function ServicesPage() {
  useDocumentTitle('Services')
  return (
    <div className="frame">
      <header className="frame-bar">
        <Link to="/" className="frame-back">
          All projects
        </Link>
      </header>
      <main className="info">
        <h1 className="info-heading">Services</h1>
        <p className="info-lead">
          Websites, online stores, business systems and automations, designed and built by us. Every
          project has a fixed price, sent in a written proposal after we review what it needs.
        </p>
        <ul className="offers" aria-label="Our services">
          {services.map((s) => (
            <li key={s.name} className="offer">
              <h2 className="offer-name">{s.name}</h2>
              <p className="offer-what">{s.what}</p>
              <ul className="offer-includes">
                {s.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <ul className="offer-facts">
                {s.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <section className="info-section" aria-labelledby="every-project">
          <h2 id="every-project" className="info-subheading">
            Every project includes
          </h2>
          <ul className="info-list">
            {everyProject.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
        <section className="info-section" aria-labelledby="payment">
          <h2 id="payment" className="info-subheading">
            How payment works
          </h2>
          <ul className="info-list">
            {payment.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
        <section className="info-section" aria-labelledby="not-included">
          <h2 id="not-included" className="info-subheading">
            Not included
          </h2>
          <p className="info-text">{notIncluded}</p>
        </section>
        <div className="info-notes">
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
