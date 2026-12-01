import { Link } from 'react-router'
import { useDocumentTitle } from './useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Project not found')
  return (
    <main className="frame not-found">
      <h1>Project not found</h1>
      <p>That address does not match any project in the portfolio.</p>
      <Link to="/" className="frame-button">
        See all projects
      </Link>
    </main>
  )
}
