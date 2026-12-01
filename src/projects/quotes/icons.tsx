import type { QuoteStatus } from './data'

/** The small mark in front of each status, drawn the way the book prints it. */
export function StatusIcon({ status }: { status: QuoteStatus }) {
  switch (status) {
    case 'draft':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <circle
            cx="7"
            cy="7"
            r="5.5"
            fill="none"
            stroke="#4b5a67"
            strokeWidth="1.6"
            strokeDasharray="2.6 2"
          />
        </svg>
      )
    case 'sent':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path
            d="M1.5 7H11M7.5 3.2L11.5 7L7.5 10.8"
            fill="none"
            stroke="#4b5a67"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'viewed':
      return (
        <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true">
          <path
            d="M1 7C3 3.4 5.4 2 8 2S13 3.4 15 7C13 10.6 10.6 12 8 12S3 10.6 1 7Z"
            fill="none"
            stroke="#151b21"
            strokeWidth="1.6"
          />
          <circle cx="8" cy="7" r="2.3" fill="#151b21" />
        </svg>
      )
    case 'accepted':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <circle cx="7" cy="7" r="6.5" fill="#151b21" />
          <path
            d="M4 7.2L6.1 9.2L10 5"
            fill="none"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'expired':
      return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <circle cx="7" cy="7" r="5.6" fill="none" stroke="#56626e" strokeWidth="1.6" />
          <path d="M3 11L11 3" stroke="#56626e" strokeWidth="1.6" />
        </svg>
      )
  }
}

export function Roof() {
  return (
    <svg width="28" height="18" viewBox="0 0 28 18" aria-hidden="true">
      <path
        d="M2 16L14 4L26 16"
        fill="none"
        stroke="#4b5a67"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  )
}
