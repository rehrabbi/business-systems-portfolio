import type { Channel, ProductId } from './data'

/** The three channel marks, drawn on a 16 px grid. */
export function ChannelIcon({ channel, size = 16 }: { channel: Channel; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {channel === 'chat' && (
        <path d="M3 3.5h10A1.5 1.5 0 0 1 14.5 5v5a1.5 1.5 0 0 1-1.5 1.5H7.5L4 14v-2.5H3A1.5 1.5 0 0 1 1.5 10V5A1.5 1.5 0 0 1 3 3.5z" />
      )}
      {channel === 'photo' && (
        <>
          <rect x="2" y="2" width="12" height="12" rx="3.5" />
          <circle cx="8" cy="8" r="2.8" />
        </>
      )}
      {channel === 'market' && (
        <>
          <path d="M2.5 6.5 3.6 2.5h8.8l1.1 4" />
          <path d="M2.5 6.5a1.8 1.8 0 0 0 3.6 0 1.9 1.9 0 0 0 3.8 0 1.8 1.8 0 0 0 3.6 0" />
          <path d="M3.5 8.5v5h9v-5" />
        </>
      )}
    </svg>
  )
}

/** Line drawings of the four pieces, on a 44 px grid. */
export function PieceIcon({ item }: { item: ProductId }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 44 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {item === 'mug' && (
        <>
          <path d="M10 9h20l-1.5 25a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z" />
          <path d="M29.5 14c7 0 7 13 0 13" />
          <circle cx="16" cy="20" r=".9" fill="currentColor" />
          <circle cx="22" cy="25" r=".9" fill="currentColor" />
          <circle cx="18" cy="30" r=".9" fill="currentColor" />
        </>
      )}
      {item === 'vase' && (
        <>
          <path d="M18 4h8v4c0 3 9 7 9 18 0 9-5 14-9 14h-8c-4 0-9-5-9-14 0-11 9-15 9-18z" />
          <path d="M12 19c4 3 7-1 10 2s6-1 10 1" />
        </>
      )}
      {item === 'bowl' && (
        <>
          <path d="M5 18h34c-1 10-8 16-17 16S6 28 5 18z" />
          <path d="M8 13h28M11 8h22" />
        </>
      )}
      {item === 'plate' && (
        <>
          <circle cx="22" cy="22" r="16" />
          <circle cx="22" cy="22" r="10" />
        </>
      )}
    </svg>
  )
}

/** The shop's mark: a thrown vase in outline. */
export function KilnMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M8 3h10M9 3c0 4-5 6-5 13a9 7 0 0 0 18 0c0-7-5-9-5-13" />
    </svg>
  )
}
