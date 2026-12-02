import { Link } from 'react-router'
import { steps } from './offers'
import { useDocumentTitle } from './useDocumentTitle'

/** The ten steps every project follows, from the first call to care after launch. */
export function HowWeWorkPage() {
  useDocumentTitle('How we work')
  return (
    <div className="frame">
      <header className="frame-bar">
        <Link to="/" className="frame-back">
          All projects
        </Link>
      </header>
      <main className="info">
        <h1 className="info-heading">How we work</h1>
        <p className="info-lead">
          The same steps for every project, so you always know what comes next.
        </p>
        <ol className="steps" aria-label="The steps">
          {steps.map((s) => (
            <li key={s.name} className="step">
              <h2 className="step-name">{s.name}</h2>
              <p className="step-what">{s.what}</p>
            </li>
          ))}
        </ol>
        <div className="info-notes">
          <p>
            Every project passes our quality checks before you see the test link: fast loading on
            phones, usable with a keyboard and a screen reader, secure logins, current browsers and
            search basics in place.
          </p>
          <p>
            We take on at most two builds at a time, so every client gets a real start date. We
            launch after the final payment clears.
          </p>
          <p>
            <Link to="/services" className="ol-link">
              See our services
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
