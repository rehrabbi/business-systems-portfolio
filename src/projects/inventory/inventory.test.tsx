import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { inventoryProject } from '.'

async function demo() {
  const module = await inventoryProject.load()
  render(<module.Demo />)
  return module
}

/** The pill for one batch, found inside its product's lane. */
function pill(product: string, batch: string) {
  const lane = screen.getByRole('list', { name: `${product} batches` })
  const item = within(lane).getByText(batch).closest('li')
  if (!item) throw new Error(`No pill for ${batch}`)
  return item
}

const jump = () => userEvent.click(screen.getByRole('button', { name: 'Jump a month' }))
const summary = () => screen.getByTestId('runway-summary')

function preferReducedMotion() {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduce'),
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    onchange: null,
    dispatchEvent: () => false,
  }))
}

afterEach(() => vi.unstubAllGlobals())

describe('Vialine Pharmacy expiry runway', () => {
  test('is listed as a real project with its brand', () => {
    expect(inventoryProject).toMatchObject({
      number: 1,
      slug: 'inventory',
      client: 'Vialine Pharmacy',
      status: 'real',
      brand: 'inventory',
    })
  })

  test('the module has the before-and-after and screen slides', async () => {
    const module = await inventoryProject.load()
    expect(module.slides.map((s) => s.id)).toEqual(['before-after', 'screen'])
    expect(module.slides[1]?.title).toBe('The runway')
  })

  test('shows every batch on the runway from today', async () => {
    await demo()
    expect(screen.getByRole('heading', { name: /Expiry runway/ })).toBeInTheDocument()
    expect(screen.getByText('7 batches across 6 products')).toBeInTheDocument()
    expect(screen.getByText('15 Jun 2026 to 20 Jul 2027')).toBeInTheDocument()
    expect(screen.getByText('Today')).toBeInTheDocument()
    expect(screen.getByText('Sell first', { selector: 'b' })).toBeInTheDocument()
    expect(screen.getByText('Next 90 days')).toBeInTheDocument()
    expect(screen.getAllByRole('list', { name: / batches$/ })).toHaveLength(6)
    expect(screen.getByText('448 packs in 2 batches')).toBeInTheDocument()
    expect(screen.getByText('9 left, reorder at 15')).toBeInTheDocument()
    expect(pill('Paracetamol 500 mg', 'PCM-2311')).toHaveTextContent('148')
    expect(pill('Paracetamol 500 mg', 'PCM-2311')).toHaveTextContent('Sell first')
    expect(pill('Oral rehydration salts', 'ORS-2312')).toHaveTextContent('expires 11 Jul 2026')
    expect(pill('Cetirizine 10 mg', 'CTZ-2402')).toHaveTextContent('Later')
  })

  test('the footer sums what to sell first and what is below reorder level', async () => {
    await demo()
    expect(summary()).toHaveTextContent(
      'Sell first: 2 batches, 188 units. Nothing expired on the shelf.',
    )
    expect(screen.getByText(/Below reorder level:/).closest('p')).toHaveTextContent(
      'Below reorder level: Amoxicillin and Salbutamol.',
    )
  })

  test('jumping a month moves today on, and batches that pass it turn expired', async () => {
    await demo()
    await jump()
    expect(screen.getByText('15 Jul 2026 to 19 Aug 2027')).toBeInTheDocument()
    expect(screen.getByText('15 Jul 2026', { selector: '.vr-today-label' })).toBeInTheDocument()
    expect(pill('Paracetamol 500 mg', 'PCM-2311')).toHaveTextContent('Expired')
    expect(pill('Oral rehydration salts', 'ORS-2312')).toHaveTextContent('Expired')
    expect(pill('Paracetamol 500 mg', 'PCM-2404')).toHaveTextContent('Later')
    expect(summary()).toHaveTextContent('Sell first: 0 batches, 0 units. 2 expired on the shelf.')
  })

  test('batches move into the next 90 days, then into sell first', async () => {
    await demo()
    for (let i = 0; i < 5; i++) await jump()
    expect(pill('Cetirizine 10 mg', 'CTZ-2402')).toHaveTextContent('Next 90 days')
    await jump()
    expect(pill('Cetirizine 10 mg', 'CTZ-2402')).toHaveTextContent('Sell first')
    expect(summary()).toHaveTextContent('Sell first: 1 batch, 64 units. 2 expired on the shelf.')
  })

  test('back to today puts every batch where it started', async () => {
    await demo()
    await jump()
    await jump()
    await userEvent.click(screen.getByRole('button', { name: 'Back to today' }))
    expect(screen.getByText('15 Jun 2026 to 20 Jul 2027')).toBeInTheDocument()
    expect(screen.getByText('Today')).toBeInTheDocument()
    expect(pill('Paracetamol 500 mg', 'PCM-2311')).toHaveTextContent('Sell first')
    expect(summary()).toHaveTextContent('Sell first: 2 batches, 188 units.')
  })

  test('the runway stops ten months ahead', async () => {
    await demo()
    for (let i = 0; i < 10; i++) await jump()
    expect(screen.getByRole('button', { name: 'Jump a month' })).toBeDisabled()
    expect(screen.getByText('11 Apr 2027 to 15 May 2028')).toBeInTheDocument()
    expect(pill('Amoxicillin 500 mg', 'AMX-2405')).toHaveTextContent('Expired')
    expect(pill('Paracetamol 500 mg', 'PCM-2404')).toHaveTextContent('Sell first')
  })

  test('drafting the order confirms it on the button', async () => {
    await demo()
    await userEvent.click(screen.getByRole('button', { name: 'Draft the order' }))
    expect(screen.getByRole('button', { name: 'Order drafted, 2 items' })).toBeInTheDocument()
  })

  test('batches arrive with a slide-in, skipped with reduced motion', async () => {
    await demo()
    expect(pill('Cetirizine 10 mg', 'CTZ-2402')).toHaveClass('vr-pill-enter')
    await jump()
    expect(pill('Cetirizine 10 mg', 'CTZ-2402')).not.toHaveClass('vr-pill-enter')
  })

  test('with reduced motion the batches are placed at once', async () => {
    preferReducedMotion()
    await demo()
    expect(pill('Cetirizine 10 mg', 'CTZ-2402')).not.toHaveClass('vr-pill-enter')
  })

  test('the before view is the shared stock spreadsheet', async () => {
    const { Before } = await inventoryProject.load()
    render(<Before />)
    expect(
      screen.getByRole('figure', { name: 'A shared stock spreadsheet with conflicting counts' }),
    ).toBeInTheDocument()
    expect(screen.getByText('#REF!')).toBeInTheDocument()
  })
})
