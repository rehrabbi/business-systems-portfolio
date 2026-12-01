import { ArrowClockwise } from '@phosphor-icons/react/dist/csr/ArrowClockwise'

/** Shown in place of a project that could not be downloaded. A reload fetches the current site. */
export function LoadFailed() {
  return (
    <div className="load-failed" role="alert">
      <p>This project did not load. Check the connection, then reload the page.</p>
      <button type="button" className="frame-button" onClick={() => window.location.reload()}>
        <ArrowClockwise size={18} weight="bold" aria-hidden="true" />
        Reload the page
      </button>
    </div>
  )
}
