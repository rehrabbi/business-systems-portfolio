import {
  CHANNEL_NAME,
  FIRST_DRAFT,
  FIRST_MINUTE,
  firstName,
  MESSAGES,
  type Message,
  money,
  NEXT_FIRING,
  PRODUCTS,
  type ProductId,
  STOCK,
  totalFor,
  what,
} from './data'

export interface InboxState {
  messages: Message[]
  stock: Record<ProductId, number>
  /** The open message. */
  sel: string
  /** The next draft order number. */
  next: number
  /** The minute past 11 the next order is made at. */
  minute: number
  /** The message just made into an order, so the slip can play its landing. */
  justMade: string | null
  /** The shelf count that just changed, with a counter so the same count can bump twice. */
  bump: { item: ProductId; n: number } | null
  /** Messages whose drafted reply has been sent. */
  replied: string[]
}

export type InboxAction =
  | { type: 'select'; id: string }
  | { type: 'qty'; delta: 1 | -1 }
  | { type: 'make' }
  | { type: 'next' }
  | { type: 'reply' }

export function initialState(): InboxState {
  return {
    messages: MESSAGES.map((m) => ({ ...m })),
    stock: { ...STOCK },
    sel: 'wren',
    next: FIRST_DRAFT,
    minute: FIRST_MINUTE,
    justMade: null,
    bump: null,
    replied: [],
  }
}

export const draftNumber = (n: number) => `K-0${n}`

export function selected(s: InboxState): Message {
  const m = s.messages.find((x) => x.id === s.sel) ?? s.messages[0]
  if (!m) throw new Error('No messages')
  return m
}

/** An open order that asks for more than is free to sell. */
export function isSoldOut(s: InboxState, m: Message): boolean {
  return !!m.item && !m.order && s.stock[m.item] < (m.qty ?? 1)
}

/** Who was given the last order for a piece, so the sold-out note can say where it went. */
export function lastBuyer(s: InboxState, item: ProductId): string | undefined {
  const made = s.messages.filter((m) => m.item === item && m.order)
  made.sort((a, b) => (a.order ?? '').localeCompare(b.order ?? ''))
  return made.at(-1)?.who
}

/** The reply drafted for the open message, worded for where it stands. */
export function replyFor(s: InboxState, m: Message): string {
  const name = firstName(m.who)
  if (!m.item) {
    return `Hello ${name}, yes, we post overseas. It takes 4 to 6 working days and costs $14 for a bowl set.`
  }
  const qty = m.qty ?? 1
  const total = money(totalFor(m.item, qty))
  if (m.order) {
    return `Thanks ${name}, your order ${m.order} is made: ${what(m.item, qty)}, ${total} with postage. Here is your payment link.`
  }
  if (isSoldOut(s, m)) {
    const p = PRODUCTS[m.item]
    return `Sorry ${name}, the last ${p.name.toLowerCase()} has just gone. More come out of the kiln on ${NEXT_FIRING.day} and can post on ${NEXT_FIRING.posts}, or there is ${p.instead} today.`
  }
  return `Hello ${name}, ${what(m.item, qty)} for you, ${total} with postage. I will send the payment link once the order is made.`
}

export const channelLabel = (m: Message) => CHANNEL_NAME[m.channel]

const update = (s: InboxState, id: string, patch: Partial<Message>): Message[] =>
  s.messages.map((m) => (m.id === id ? { ...m, ...patch } : m))

const unreplied = (s: InboxState, id: string) => s.replied.filter((r) => r !== id)

export function reducer(s: InboxState, a: InboxAction): InboxState {
  const m = selected(s)
  switch (a.type) {
    case 'select':
      return { ...s, sel: a.id, justMade: null }
    case 'qty': {
      if (!m.item || m.order) return s
      const most = Math.max(s.stock[m.item], 1)
      const qty = Math.max(1, Math.min(most, (m.qty ?? 1) + a.delta))
      return {
        ...s,
        messages: update(s, m.id, { qty }),
        justMade: null,
        replied: unreplied(s, m.id),
      }
    }
    case 'make': {
      if (!m.item || m.order || isSoldOut(s, m)) return s
      const qty = m.qty ?? 1
      return {
        ...s,
        messages: update(s, m.id, { order: draftNumber(s.next), at: `11:${s.minute}` }),
        stock: { ...s.stock, [m.item]: s.stock[m.item] - qty },
        next: s.next + 1,
        minute: s.minute + 1,
        justMade: m.id,
        bump: { item: m.item, n: (s.bump?.n ?? 0) + 1 },
        replied: unreplied(s, m.id),
      }
    }
    case 'next': {
      const open = s.messages.filter((x) => !x.order)
      const o =
        open.find((x) => x.item && s.stock[x.item] >= (x.qty ?? 1)) ?? open.find((x) => !x.order)
      return o ? { ...s, sel: o.id, justMade: null } : s
    }
    case 'reply':
      return s.replied.includes(m.id) ? s : { ...s, replied: [...s.replied, m.id] }
  }
}
