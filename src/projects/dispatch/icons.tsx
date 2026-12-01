/** Icons and small drawings for the rider app, all decorative. */

export function StatusBar({ time }: { time: string }) {
  return (
    <div className="sb-status" aria-hidden="true">
      <span>{time}</span>
      <svg width="46" height="14" viewBox="0 0 46 14" aria-hidden="true">
        <rect x="0" y="9" width="3" height="5" rx="1" fill="#111" />
        <rect x="5" y="6" width="3" height="8" rx="1" fill="#111" />
        <rect x="10" y="3" width="3" height="11" rx="1" fill="#111" />
        <rect x="15" y="0" width="3" height="14" rx="1" fill="#111" />
        <rect
          x="23"
          y="1.5"
          width="20"
          height="11"
          rx="3"
          fill="none"
          stroke="#111"
          strokeWidth="1.5"
        />
        <rect x="25.5" y="4" width="11" height="6" rx="1.5" fill="#111" />
        <rect x="44" y="5" width="2" height="4" rx="1" fill="#111" />
      </svg>
    </div>
  )
}

export function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.6 2.5 9.5 6 7.8 8.6c1.2 2.8 3.4 5 6.2 6.2l2.6-1.7 3.5 2.9-1.6 3.6c-.3.6-1 1-1.7.9C9.4 19.5 4.5 14.6 3.6 7.2c-.1-.7.3-1.4.9-1.7z"
        fill="currentColor"
      />
    </svg>
  )
}

export function NavIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 11 21 3l-8 18-2-8z" fill="currentColor" />
    </svg>
  )
}

export function TurnIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M15 17V9H6M9 5 5 9l4 4"
        fill="none"
        stroke="#111"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="9" fill="#111" />
      <path d="M9 8v5M9 5v.5" stroke="#ffd400" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="9" fill="#111" />
      <path
        d="M5 9.5l2.6 2.5L13 6.5"
        fill="none"
        stroke="#ffd400"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        d="M11 3 5 9l6 6"
        fill="none"
        stroke="#111"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 7 8 2l6 5v7H2z" fill="#111" />
    </svg>
  )
}

/** The small street map under the next turn: rider in yellow, the stop in black. */
export function MiniMap() {
  return (
    <svg
      className="sb-mini"
      viewBox="0 0 320 130"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path
        d="M-10 36H330M-10 98H330M58 -10V140M176 -10V140M268 -10V140"
        stroke="#fff"
        strokeWidth="13"
      />
      <path
        d="M24 98H176V36H232"
        fill="none"
        stroke="#111"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="98" r="10" fill="#ffd400" stroke="#111" strokeWidth="3" />
      <circle cx="240" cy="36" r="12" fill="#111" />
      <circle cx="240" cy="36" r="4" fill="#fff" />
    </svg>
  )
}

/** The photo taken at the door: the door, the bell and the box on the step. */
export function DoorPhoto() {
  return (
    <svg width="320" height="250" viewBox="0 -36 320 250" aria-hidden="true">
      <rect
        x="88"
        y="22"
        width="112"
        height="176"
        rx="3"
        fill="#fff"
        stroke="#111"
        strokeWidth="2.5"
      />
      <rect
        x="100"
        y="36"
        width="88"
        height="62"
        rx="2"
        fill="none"
        stroke="#111"
        strokeWidth="2"
      />
      <rect
        x="100"
        y="108"
        width="88"
        height="74"
        rx="2"
        fill="none"
        stroke="#111"
        strokeWidth="2"
      />
      <circle cx="180" cy="120" r="4" fill="#111" />
      <rect
        x="214"
        y="70"
        width="24"
        height="16"
        rx="2"
        fill="none"
        stroke="#111"
        strokeWidth="2"
      />
      <path d="M0 198h320" stroke="#111" strokeWidth="2.5" />
      <path
        d="M196 198v-44l40-10 44 10v44"
        fill="#ffd400"
        stroke="#111"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M196 154l40 10 44-10M236 164v34"
        fill="none"
        stroke="#111"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M216 149l40 10" stroke="#111" strokeWidth="2" />
      <path
        d="M14 14h22M14 14v22M306 14h-22M306 14v22"
        stroke="#111"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** A signature scrawled with a finger. */
export function Scrawl() {
  return (
    <svg width="320" height="128" viewBox="0 -10 320 128" aria-hidden="true">
      <path
        d="M28 70c10-26 22-44 28-40 7 5-14 42-8 44 8 2 18-36 26-34 6 2-4 30 2 32 7 2 12-22 20-22 6 0 2 18 8 18 9 0 14-16 24-16 8 0 4 12 12 12 14 0 26-12 44-14 16-2 40 6 64-4"
        fill="none"
        stroke="#111"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
