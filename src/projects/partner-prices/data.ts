import { DEMO_TODAY } from '../demoDate'

/** One line on the sheet. `was` is the list price before this month's move, if it moved. */
export interface Product {
  code: string
  name: string
  pack: string
  /** List price today, per pack, before the tier discount. */
  list: number
  /** List price before it moved this month. */
  was?: number
  /** A change is announced for a later date and is not in today's price yet. */
  announced?: boolean
}

export interface Category {
  name: string
  products: Product[]
}

export type TierName = 'Bronze' | 'Silver' | 'Gold'

export interface Tier {
  name: TierName
  /** Percent off list. */
  discount: number
  label: string
}

export const TIERS: Tier[] = [
  { name: 'Bronze', discount: 0, label: 'Bronze, list price' },
  { name: 'Silver', discount: 6, label: 'Silver, 6% off list' },
  { name: 'Gold', discount: 12, label: 'Gold, 12% off list' },
]

/** Halvorsen buys on Silver terms, so the sheet opens there. */
export const START_TIER: TierName = 'Silver'

export const ACCOUNT = {
  name: 'Halvorsen Cleaning Supplies',
  number: 'HCS-0412',
  prices: 'Per pack, excluding tax',
}

export const CATEGORIES: Category[] = [
  {
    name: 'Cleaning chemicals',
    products: [
      { code: 'BW-1102', name: 'Floor cleaner concentrate', pack: '5 L', list: 18.4, was: 17.2 },
      { code: 'BW-1108', name: 'Heavy duty degreaser', pack: '5 L', list: 24.9 },
      { code: 'BW-1115', name: 'Glass and surface cleaner', pack: '12 x 750 ml', list: 21.6 },
      { code: 'BW-1120', name: 'Hand dish liquid', pack: '5 L', list: 12.8, was: 11.9 },
      { code: 'BW-1124', name: 'Machine dishwash detergent', pack: '10 L', list: 36.5, was: 34.2 },
      { code: 'BW-1131', name: 'Disinfectant spray', pack: '12 x 750 ml', list: 33 },
    ],
  },
  {
    name: 'Paper and wipes',
    products: [
      { code: 'BW-2204', name: 'Centrefeed roll, 2-ply', pack: '6 rolls', list: 27.5, was: 25.8 },
      {
        code: 'BW-2210',
        name: 'Interfold hand towel',
        pack: '4,000 sheets',
        list: 31.2,
        was: 29.4,
      },
      { code: 'BW-2216', name: 'Toilet roll, 2-ply', pack: '48 rolls', list: 29.9 },
      { code: 'BW-2222', name: 'Jumbo toilet roll', pack: '6 rolls', list: 22.7 },
      { code: 'BW-2231', name: 'Blue cleaning wipes', pack: '10 x 50', list: 14.2, was: 15.1 },
      { code: 'BW-2240', name: 'Paper napkins, 2-ply', pack: '2,000', list: 18.9, announced: true },
    ],
  },
  {
    name: 'Gloves and bags',
    products: [
      { code: 'BW-3302', name: 'Nitrile gloves, medium', pack: 'Box of 100', list: 8.6, was: 7.95 },
      { code: 'BW-3305', name: 'Nitrile gloves, large', pack: 'Box of 100', list: 8.6, was: 7.95 },
      { code: 'BW-3310', name: 'Vinyl gloves, medium', pack: 'Box of 100', list: 5.4 },
      {
        code: 'BW-3318',
        name: 'Bin liners, 120 L',
        pack: 'Roll of 25',
        list: 11.4,
        announced: true,
      },
      { code: 'BW-3320', name: 'Bin liners, 60 L', pack: 'Roll of 50', list: 9.8, announced: true },
      { code: 'BW-3326', name: 'Caddy liners, 8 L', pack: 'Roll of 50', list: 6.9, was: 7.4 },
    ],
  },
  {
    name: 'Catering disposables',
    products: [
      {
        code: 'BW-4401',
        name: 'Kraft takeaway box, No. 8',
        pack: 'Box of 200',
        list: 38.5,
        was: 36,
      },
      { code: 'BW-4408', name: 'Hot cup 8 oz, double wall', pack: 'Case of 500', list: 44 },
      { code: 'BW-4410', name: 'Hot cup 12 oz, double wall', pack: 'Case of 500', list: 52 },
      { code: 'BW-4412', name: 'Hot cup lid, 8 and 12 oz', pack: 'Case of 1,000', list: 34.8 },
      { code: 'BW-4420', name: 'Wooden cutlery kit', pack: 'Box of 250', list: 26.4 },
      { code: 'BW-4431', name: 'Cling film, 450 mm', pack: '300 m roll', list: 15.6, was: 16.2 },
    ],
  },
]

/** The product the key uses as its worked example (nitrile gloves, medium). */
export const KEY_EXAMPLE = { list: 8.6, was: 7.95 }

/** Footer notes, as Brightwell writes them. */
export const ANNOUNCED: string[] = [
  'From Mon 22 Jun, bin liners 120 L and 60 L go up 4%.',
  'From Mon 6 Jul, paper napkins 2-ply go down 3%.',
]

export const MOVED_ON: string[] = [
  '2 Jun chemicals. 8 Jun paper and wipes.',
  '12 Jun gloves, liners and catering.',
]

/** Rounds to cents the way the price system does, so 17.295 always becomes 17.30. */
export function cents(x: number): number {
  return Math.round(x * 100 + 1e-6) / 100
}

export function tierPrice(list: number, tier: Tier): number {
  return cents(list * (1 - tier.discount / 100))
}

export function tierByName(name: TierName): Tier {
  return TIERS.find((t) => t.name === name) ?? (TIERS[1] as Tier)
}

/** How many prices went up and down this month, across every category. */
export function moveCounts(categories: Category[]): { up: number; down: number } {
  let up = 0
  let down = 0
  for (const c of categories) {
    for (const p of c.products) {
      if (p.was === undefined) continue
      if (p.list > p.was) up += 1
      else down += 1
    }
  }
  return { up, down }
}

const day = DEMO_TODAY.getDate()
const month = DEMO_TODAY.toLocaleDateString('en-GB', { month: 'long' })
const weekday = DEMO_TODAY.toLocaleDateString('en-GB', { weekday: 'long' })

/** "15 June", the date the sheet is true for. */
export const AS_OF = `${day} ${month}`
/** The line a printout carries. */
export const PRINTED = `Printed ${weekday} ${day} ${month} ${DEMO_TODAY.getFullYear()} at 9:12.`
