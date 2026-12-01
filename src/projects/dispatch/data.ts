/**
 * Tomas's third run on Monday 15 June 2026 (the demo's today), seen at 2:16 in the afternoon: four
 * stops are done, seven are left, then back to the hub.
 */

export interface Stop {
  /** Position in the run, 1 to 11. */
  n: number
  /** The turn to take next, shown above the small map. */
  go: string
  /** Expected arrival. */
  t: string
  addr: string
  extra: string
  who: string
  id: string
  what: string
  note: string
  /** Distance and riding time from where the rider is now. */
  far: string
  /** A return to collect rather than a parcel to deliver. */
  ret?: boolean
}

export const RIDER = { name: 'Tomas', run: 3 }
export const CLOCK = '2:16'
export const TOTAL_STOPS = 11
/** Stops already delivered when the demo opens. */
export const DONE_BEFORE = 4
export const HUB = {
  t: '3:35',
  addr: '2 Weaver Street',
  next: 'then run 4',
}
export const DISPATCH = { who: 'Pia', phone: '555 0142' }

export const RUN: Stop[] = [
  {
    n: 5,
    go: 'Left onto Market Street in 200 m',
    t: '2:22',
    addr: '41 Market Street',
    extra: 'Flat 2, side door',
    who: 'Hana Kobayashi',
    id: 'SB-4412',
    what: 'Small box, 1.2 kg',
    note: 'Buzzer is broken. Knock twice at the side door.',
    far: '0.6 km, about 6 min',
  },
  {
    n: 6,
    go: 'Right onto Park Lane in 350 m',
    t: '2:29',
    addr: '8 Park Lane',
    extra: 'Ground floor office',
    who: 'Owen Bright',
    id: 'SB-4407',
    what: 'Envelope, 0.3 kg',
    note: 'Reception closes at 3:00.',
    far: '0.5 km, about 5 min',
  },
  {
    n: 7,
    go: 'Left onto Weaver Street in 120 m',
    t: '2:36',
    addr: '57 Weaver Street',
    extra: 'Blue door',
    who: 'Sadie Lim',
    id: 'SB-4415',
    what: 'Medium box, 3.1 kg',
    note: 'Friendly dog in the yard. Close the gate.',
    far: '0.6 km, about 6 min',
  },
  {
    n: 8,
    go: 'Straight on to Alder Row, 400 m',
    t: '2:46',
    addr: '12 Alder Row',
    extra: 'Flat 1',
    who: 'Mira Halvorsen',
    id: 'SB-4418',
    what: 'Medium box, 2.0 kg',
    note: 'No signature needed. Customer is tracking this one.',
    far: '0.8 km, about 8 min',
  },
  {
    n: 9,
    go: 'Right onto Canal Walk in 300 m',
    t: '2:55',
    addr: '90 Canal Walk',
    extra: 'Workshop at the back',
    who: 'Dev Kapoor',
    id: 'SB-4390',
    what: 'Collect a return, 1 bag',
    note: 'Return label is already on the bag.',
    far: '0.7 km, about 7 min',
    ret: true,
  },
  {
    n: 10,
    go: 'Cross the canal bridge, then left',
    t: '3:08',
    addr: '17 Ferry Road',
    extra: 'House with the green gate',
    who: 'Lucia Ferraro',
    id: 'SB-4421',
    what: 'Small box, 0.9 kg',
    note: 'Leave in the porch if nobody answers.',
    far: '1.1 km, about 10 min',
  },
  {
    n: 11,
    go: 'Back along Canal Walk, 500 m',
    t: '3:16',
    addr: '33 Canal Walk',
    extra: 'Flat 6, third floor',
    who: 'Ben Achebe',
    id: 'SB-4424',
    what: 'Large box, 6.5 kg',
    note: 'The lift is out of order. Use the stairs on the left.',
    far: '0.6 km, about 6 min',
  },
]

export type HandedTo = 'recipient' | 'neighbour' | 'safe'

export const firstName = (who: string) => who.split(' ')[0] ?? who
/** "small box" from "Small box, 1.2 kg". */
export const kind = (what: string) => (what.split(',')[0] ?? what).toLowerCase()
/** "0.6 km" from "0.6 km, about 6 min". */
export const distance = (far: string) => far.split(',')[0] ?? far
