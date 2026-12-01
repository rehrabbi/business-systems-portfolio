export function LoopMark() {
  return (
    <svg width="30" height="20" viewBox="0 0 30 20" aria-hidden="true">
      <path
        d="M10 3a7 7 0 1 0 0 14c4 0 6-3 7.5-7S21 3 25 3"
        fill="none"
        stroke="#111318"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="25" cy="10" r="3" fill="#d98b0c" />
    </svg>
  )
}

export function LockIcon() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" role="img" aria-label="Locked">
      <rect x="1" y="7" width="12" height="8" rx="2" fill="currentColor" />
      <path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

/** Four dots in a dashed circle: tickets held together as one possible outage. */
export function ClusterIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="8" cy="9" r="3" fill="#111318" />
      <circle cx="16" cy="7" r="3" fill="#111318" />
      <circle cx="12" cy="15" r="3" fill="#111318" />
      <circle cx="19" cy="16" r="3" fill="#111318" />
      <circle
        cx="13"
        cy="12"
        r="11.5"
        fill="none"
        stroke="#111318"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
    </svg>
  )
}
