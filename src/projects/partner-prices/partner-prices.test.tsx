import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { partnerPricesProject } from '.'

async function demo() {
  const { Demo } = await partnerPricesProject.load()
  render(<Demo />)
}

const table = (name: string) => screen.getByRole('table', { name })
const row = (tableName: string, product: string) =>
  within(table(tableName)).getByRole('row', { name: new RegExp(product) })
/** The last cell of a row is the reseller's own price. */
const yourPrice = (tableName: string, product: string) =>
  within(row(tableName, product)).getAllByRole('cell').at(-1)?.textContent

const tierButton = (name: string) =>
  within(screen.getByRole('group', { name: 'Show prices for tier' })).getByRole('button', { name })

describe('Brightwell Supply live price sheet', () => {
  test('is listed as a real project with its brand', () => {
    expect(partnerPricesProject).toMatchObject({
      number: 5,
      slug: 'partner-prices',
      client: 'Brightwell Supply',
      status: 'real',
      brand: 'partner-prices',
    })
  })

  test('shows the sheet, dated today, with four categories of six products', async () => {
    await demo()
    expect(screen.getByRole('heading', { name: 'Brightwell price sheet' })).toBeInTheDocument()
    expect(screen.getByText('Prices as of today, 15 June')).toBeInTheDocument()
    expect(screen.getByText('Halvorsen Cleaning Supplies')).toBeInTheDocument()
    for (const name of [
      'Cleaning chemicals',
      'Paper and wipes',
      'Gloves and bags',
      'Catering disposables',
    ]) {
      // One header row and six product rows.
      expect(within(table(name)).getAllByRole('row')).toHaveLength(7)
    }
    expect(screen.getByText('Moved this month, 8 up and 3 down')).toBeInTheDocument()
  })

  test('opens on Silver, with moved prices marked and the old price struck through', async () => {
    await demo()
    expect(tierButton('Silver')).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Silver, 6% off list')).toBeInTheDocument()
    expect(yourPrice('Cleaning chemicals', 'Floor cleaner concentrate')).toBe('17.30')
    const floor = row('Cleaning chemicals', 'Floor cleaner concentrate')
    expect(within(floor).getByText('Price went up')).toBeInTheDocument()
    expect(within(floor).getByText('16.17').tagName).toBe('S')
    const wipes = row('Paper and wipes', 'Blue cleaning wipes')
    expect(within(wipes).getByText('Price went down')).toBeInTheDocument()
    const napkins = row('Paper and wipes', 'Paper napkins, 2-ply')
    expect(within(napkins).getByText('Change announced')).toBeInTheDocument()
  })

  test('switching tier recalculates every price, the old prices and the tier line', async () => {
    await demo()
    await userEvent.click(tierButton('Gold'))
    expect(tierButton('Gold')).toHaveAttribute('aria-pressed', 'true')
    expect(tierButton('Silver')).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('Gold, 12% off list')).toBeInTheDocument()
    expect(yourPrice('Cleaning chemicals', 'Floor cleaner concentrate')).toBe('16.19')
    expect(
      within(row('Cleaning chemicals', 'Floor cleaner concentrate')).getByText('15.14'),
    ).toBeInTheDocument()
    expect(yourPrice('Catering disposables', 'Hot cup 12 oz, double wall')).toBe('45.76')

    await userEvent.click(tierButton('Bronze'))
    expect(screen.getByText('Bronze, list price')).toBeInTheDocument()
    expect(yourPrice('Cleaning chemicals', 'Floor cleaner concentrate')).toBe('18.40')
    expect(yourPrice('Gloves and bags', 'Nitrile gloves, medium')).toBe('8.60')
  })

  test('the key follows the tier too', async () => {
    await demo()
    const key = screen.getByRole('list', { name: 'Key' })
    expect(within(key).getByText('8.08')).toBeInTheDocument()
    expect(within(key).getByText('7.47')).toBeInTheDocument()
    await userEvent.click(tierButton('Gold'))
    expect(within(key).getByText('7.57')).toBeInTheDocument()
    expect(within(key).getByText('7.00')).toBeInTheDocument()
  })

  test('the footer lists the announced changes and when prices moved', async () => {
    await demo()
    const foot = screen.getByRole('contentinfo')
    expect(within(foot).getByText('Announced, not yet in these prices')).toBeInTheDocument()
    expect(
      within(foot).getByText('From Mon 22 Jun, bin liners 120 L and 60 L go up 4%.'),
    ).toBeInTheDocument()
    expect(within(foot).getByText('Printed Monday 15 June 2026 at 9:12.')).toBeInTheDocument()
  })

  test('the before shows the old PDF price list', async () => {
    const { Before } = await partnerPricesProject.load()
    render(<Before />)
    expect(screen.getByText('Prices valid from 1 February')).toBeInTheDocument()
  })
})
