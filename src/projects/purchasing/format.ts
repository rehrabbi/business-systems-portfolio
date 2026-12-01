/** $1,257.74 */
export const money = (n: number) =>
  `$${n.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** $12,300 */
export const whole = (n: number) => `$${Math.round(n).toLocaleString('en')}`

/** Whole dollars when the amount is whole, cents when it is not. */
export const amount = (n: number) => (n % 1 ? money(n) : whole(n))

/** $18.9k, $18k */
export const thousands = (n: number) => `$${(n / 1000).toFixed(1).replace('.0', '')}k`

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five']

/** "Two departments are heading over." */
export function overLine(count: number) {
  const word = WORDS[count] ?? String(count)
  return count === 1 ? 'One department is heading over.' : `${word} departments are heading over.`
}
