import { DEMO_TODAY, daysFromToday } from '../demoDate'

export interface Batch {
  batch: string
  product: string
  form: string
  onHand: number
  /** Units below which the product needs reordering. */
  reorderAt: number
  expires: Date
  /** Days of shelf life the batch had when it arrived, for the expiry bar. */
  shelfDays: number
}

export const NEAR_EXPIRY_DAYS = 30

export const SEED: Batch[] = [
  {
    batch: 'AMX-2405',
    product: 'Amoxicillin 500 mg',
    form: 'capsules',
    onHand: 12,
    reorderAt: 20,
    expires: daysFromToday(210),
    shelfDays: 540,
  },
  {
    batch: 'PCM-2311',
    product: 'Paracetamol 500 mg',
    form: 'tablets',
    onHand: 340,
    reorderAt: 120,
    expires: daysFromToday(12),
    shelfDays: 730,
  },
  {
    batch: 'PCM-2404',
    product: 'Paracetamol 500 mg',
    form: 'tablets',
    onHand: 200,
    reorderAt: 120,
    expires: daysFromToday(400),
    shelfDays: 730,
  },
  {
    batch: 'CTZ-2402',
    product: 'Cetirizine 10 mg',
    form: 'tablets',
    onHand: 96,
    reorderAt: 40,
    expires: daysFromToday(150),
    shelfDays: 540,
  },
  {
    batch: 'ORS-2312',
    product: 'Oral rehydration salts',
    form: 'sachets',
    onHand: 48,
    reorderAt: 30,
    expires: daysFromToday(26),
    shelfDays: 365,
  },
  {
    batch: 'SNS-2403',
    product: 'Saline nasal spray 30 ml',
    form: 'bottles',
    onHand: 9,
    reorderAt: 15,
    expires: daysFromToday(300),
    shelfDays: 730,
  },
  {
    batch: 'VTC-2401',
    product: 'Vitamin C 500 mg',
    form: 'tablets',
    onHand: 150,
    reorderAt: 60,
    expires: daysFromToday(75),
    shelfDays: 540,
  },
]

export function daysLeft(b: Batch): number {
  return Math.round((b.expires.getTime() - DEMO_TODAY.getTime()) / 86_400_000)
}

/** Share of the batch's shelf life already used, 0 (fresh) to 1 (expired). */
export function lifeUsed(b: Batch): number {
  return Math.min(1, Math.max(0, 1 - daysLeft(b) / b.shelfDays))
}

export const isNearExpiry = (b: Batch) => daysLeft(b) <= NEAR_EXPIRY_DAYS
export const isLow = (b: Batch) => b.onHand < b.reorderAt

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
