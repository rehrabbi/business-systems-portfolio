export type Stage = 'New' | 'Packed' | 'Shipped' | 'Delivered'
export const STAGES: Stage[] = ['New', 'Packed', 'Shipped', 'Delivered']

export type Channel = 'Shop chat' | 'Photo app' | 'Market page'

export interface Order {
  id: string
  customer: string
  items: string
  total: number
  channel: Channel
  stage: Stage
}

export interface Message {
  id: string
  customer: string
  channel: Channel
  text: string
  product: string
  price: number
}

export const STOCK: Record<string, number> = {
  'Speckled mug': 14,
  'Ash glaze vase': 1,
  'Moss bowl set': 6,
  'Salt plate': 9,
}

export const ORDERS: Order[] = [
  {
    id: 'KC-1042',
    customer: 'Dana Whitfield',
    items: 'Speckled mug x2',
    total: 64,
    channel: 'Shop chat',
    stage: 'New',
  },
  {
    id: 'KC-1043',
    customer: 'Lio Brandt',
    items: 'Moss bowl set',
    total: 118,
    channel: 'Photo app',
    stage: 'New',
  },
  {
    id: 'KC-1044',
    customer: 'Ruth Abara',
    items: 'Salt plate x3',
    total: 87,
    channel: 'Market page',
    stage: 'New',
  },
  {
    id: 'KC-1039',
    customer: 'Nico Valdes',
    items: 'Speckled mug',
    total: 32,
    channel: 'Photo app',
    stage: 'Packed',
  },
  {
    id: 'KC-1036',
    customer: 'Elsa Moreau',
    items: 'Moss bowl set',
    total: 118,
    channel: 'Shop chat',
    stage: 'Shipped',
  },
  {
    id: 'KC-1031',
    customer: 'Tomas Reyna',
    items: 'Salt plate',
    total: 29,
    channel: 'Market page',
    stage: 'Delivered',
  },
  {
    id: 'KC-1030',
    customer: 'Ama Boateng',
    items: 'Speckled mug x4',
    total: 128,
    channel: 'Shop chat',
    stage: 'Delivered',
  },
]

export const MESSAGES: Message[] = [
  {
    id: 'm1',
    customer: 'Wren Castillo',
    channel: 'Photo app',
    text: 'Is the ash glaze vase still available? I will take it',
    product: 'Ash glaze vase',
    price: 96,
  },
  {
    id: 'm2',
    customer: 'Hollis Grant',
    channel: 'Market page',
    text: 'Hi! One ash glaze vase please, can pay today',
    product: 'Ash glaze vase',
    price: 96,
  },
  {
    id: 'm3',
    customer: 'June Farrow',
    channel: 'Shop chat',
    text: 'Two speckled mugs for my sister',
    product: 'Speckled mug',
    price: 32,
  },
]

export const money = (n: number) => `$${n.toFixed(0)}`
