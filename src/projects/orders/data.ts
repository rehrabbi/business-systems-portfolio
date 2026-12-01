import { daysFromToday } from '../demoDate'

export type Channel = 'chat' | 'photo' | 'market'
export type ProductId = 'mug' | 'vase' | 'bowl' | 'plate'

export const CHANNELS: Channel[] = ['chat', 'photo', 'market']

export const CHANNEL_NAME: Record<Channel, string> = {
  chat: 'Shop chat',
  photo: 'Photo app',
  market: 'Market page',
}

export interface Product {
  name: string
  /** The plural, as written in a message: "speckled mugs". */
  many: string
  price: number
  sub: string
  /** What to offer when it runs out, as "a celadon vase at $135". */
  instead: string
}

/** The next firing, when every piece is made again, and the day it can post. */
export const NEXT_FIRING = { day: '20 June', posts: '22 June' }

export const PRODUCT_IDS: ProductId[] = ['mug', 'vase', 'bowl', 'plate']

export const PRODUCTS: Record<ProductId, Product> = {
  mug: {
    name: 'Speckled mug',
    many: 'speckled mugs',
    price: 28,
    sub: '350 ml, tenmoku rim',
    instead: 'a plain white mug at $24',
  },
  vase: {
    name: 'Ash glaze vase',
    many: 'ash glaze vases',
    price: 145,
    sub: '31 cm, one of a kind',
    instead: 'a celadon vase at $135',
  },
  bowl: {
    name: 'Moss bowl set',
    many: 'moss bowl sets',
    price: 96,
    sub: 'Four nesting bowls',
    instead: 'a pair of moss bowls at $52',
  },
  plate: {
    name: 'Salt plate',
    many: 'salt plates',
    price: 42,
    sub: '27 cm, salt fired',
    instead: 'a salt side plate at $30',
  },
}

/** Pieces free to sell on every channel at the start of the day. */
export const STOCK: Record<ProductId, number> = { mug: 14, vase: 1, bowl: 6, plate: 9 }

export const POSTAGE = 6.5

/** The next draft order number, and the minute past 11 the next order is made at. */
export const FIRST_DRAFT = 219
export const FIRST_MINUTE = 20

/** Who wrote a bubble: the customer, or the shop. */
export type Side = 'c' | 's'

/** A message bubble. Words wrapped in [[double brackets]] were picked out into the order slip. */
export interface Bubble {
  id: string
  side: Side
  time: string
  text: string
}

export interface Message {
  id: string
  who: string
  channel: Channel
  time: string
  /** What the order slip was filled with; a question has none. */
  item?: ProductId
  qty?: number
  addr?: [string, string]
  note: string
  excerpt: string
  thread: Bubble[]
  /** Set once the message has been made into an order. */
  order?: string
  at?: string
}

const b = (id: string, side: Side, time: string, text: string): Bubble => ({ id, side, time, text })

export const MESSAGES: Message[] = [
  {
    id: 'wren',
    who: 'Wren Castillo',
    channel: 'chat',
    time: '9:24',
    item: 'mug',
    qty: 2,
    addr: ['14 Alder Row', 'Linwick'],
    note: 'Bought a salt plate in April',
    excerpt: 'Please send to 14 Alder Row, Linwick. Happy to pay now.',
    thread: [
      b(
        'w1',
        'c',
        '9:12',
        'Hi! Could I get [[two]] of the [[speckled mugs]]? They are a birthday present for my sister.',
      ),
      b(
        'w2',
        's',
        '9:20, Tamsin',
        'Hello Wren, yes, we have them on the shelf. Where should they go?',
      ),
      b('w3', 'c', '9:24', 'Please send to [[14 Alder Row, Linwick]]. Happy to pay now.'),
    ],
  },
  {
    id: 'hollis',
    who: 'Hollis Grant',
    channel: 'market',
    time: '9:40',
    item: 'vase',
    qty: 1,
    addr: ['3 Quarry Lane', 'Elmsby'],
    note: 'First order',
    excerpt: 'Is the ash glaze vase still available? I would like to buy it.',
    thread: [
      b(
        'h1',
        'c',
        '9:38',
        'Is the [[ash glaze vase]] in your listing still available? I would like to buy it.',
      ),
      b('h2', 'c', '9:40', 'My address is [[3 Quarry Lane, Elmsby]].'),
    ],
  },
  {
    id: 'june',
    who: 'June Farrow',
    channel: 'photo',
    time: '10:05',
    item: 'bowl',
    qty: 1,
    addr: ['52 Ferry Road', 'Calder'],
    note: 'Bought 2 mugs in May',
    excerpt: "Love the moss bowls in today's post. I will take one set.",
    thread: [
      b('j1', 'c', '10:02', "Love the [[moss bowl set]] in today's post. I will take [[one set]]."),
      b('j2', 'c', '10:05', 'Can it go to [[52 Ferry Road, Calder]]? Thank you!'),
    ],
  },
  {
    id: 'dana',
    who: 'Dana Whitfield',
    channel: 'photo',
    time: '10:31',
    item: 'vase',
    qty: 1,
    addr: ['9 Wick Street', 'Harlow Fen'],
    note: 'First order',
    excerpt: 'Saw the ash vase in your post. I will take it! Where do I pay?',
    thread: [
      b('d1', 'c', '10:29', 'Saw the [[ash glaze vase]] in your post. I will take it!'),
      b('d2', 'c', '10:31', 'Send it to [[9 Wick Street, Harlow Fen]]. Where do I pay?'),
    ],
  },
  {
    id: 'ama',
    who: 'Ama Boateng',
    channel: 'chat',
    time: '10:48',
    item: 'plate',
    qty: 2,
    addr: ['Flat 2, 61 Mill Road', 'Linwick'],
    note: 'Third order',
    excerpt: 'Do you still have the salt plates? I would like two.',
    thread: [
      b(
        'a1',
        'c',
        '10:48',
        'Do you still have the [[salt plates]]? I would like [[two]], sent to [[Flat 2, 61 Mill Road, Linwick]].',
      ),
    ],
  },
  {
    id: 'rafael',
    who: 'Rafael Duarte',
    channel: 'market',
    time: '11:02',
    note: 'No orders yet',
    excerpt: 'Do you post overseas, and how long does it take?',
    thread: [
      b(
        'r1',
        'c',
        '11:02',
        'Do you post overseas, and how long does it take? Thinking about the moss bowls.',
      ),
    ],
  },
  {
    id: 'mei',
    who: 'Mei Lin Ota',
    channel: 'chat',
    time: '8:47',
    item: 'mug',
    qty: 1,
    addr: ['7 Rope Walk', 'Calder'],
    note: 'Second order',
    order: 'K-0218',
    at: '8:50',
    excerpt: 'Paid, thank you!',
    thread: [
      b('m1', 'c', '8:41', 'One [[speckled mug]] please, to [[7 Rope Walk, Calder]].'),
      b('m2', 's', '8:44, Bram', 'Done, here is your payment link.'),
      b('m3', 'c', '8:47', 'Paid, thank you!'),
    ],
  },
]

/** Orders made today are packed tomorrow. */
export const PACK_BY = `${daysFromToday(1).toLocaleDateString('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'long',
})}, Bram packs`

export const money = (n: number) => `$${n.toFixed(2)}`

/** "2 speckled mugs", "1 ash glaze vase". */
export function what(item: ProductId, qty: number): string {
  const p = PRODUCTS[item]
  return `${qty} ${qty > 1 ? p.many : p.name.toLowerCase()}`
}

export const firstName = (who: string) => who.split(' ')[0] ?? who

export const totalFor = (item: ProductId, qty: number) => PRODUCTS[item].price * qty + POSTAGE

/** Splits "[[word]]" markers into plain and picked-out parts. */
export function parts(text: string): { id: string; text: string; picked: boolean }[] {
  return text.split(/\[\[|\]\]/).map((t, i) => ({ id: `p${i}`, text: t, picked: i % 2 === 1 }))
}
