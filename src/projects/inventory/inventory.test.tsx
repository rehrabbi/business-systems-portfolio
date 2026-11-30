import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { inventoryProject } from '.'

async function demo() {
  const { Demo } = await inventoryProject.load()
  render(<Demo />)
}

const row = (batch: string) => screen.getByRole('row', { name: new RegExp(batch) })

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

describe('Vialine Pharmacy inventory', () => {
  test('is listed as a real project with its brand', () => {
    expect(inventoryProject).toMatchObject({
      number: 1,
      slug: 'inventory',
      client: 'Vialine Pharmacy',
      status: 'real',
      brand: 'inventory',
    })
  })

  test('receiving 24 units of a batch raises its stock from 12 to 36', async () => {
    await demo()
    expect(within(row('AMX-2405')).getByTestId('on-hand')).toHaveTextContent('12')
    await userEvent.selectOptions(screen.getByLabelText('Batch'), 'AMX-2405')
    await userEvent.clear(screen.getByLabelText('Quantity'))
    await userEvent.type(screen.getByLabelText('Quantity'), '24')
    await userEvent.click(screen.getByRole('button', { name: 'Receive stock' }))
    expect(
      await within(row('AMX-2405')).findByText('36', {}, { timeout: 2000 }),
    ).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(
      'Received 24 of Amoxicillin 500 mg, batch AMX-2405',
    )
  })

  test('a batch expiring within 30 days of the demo date shows the near-expiry alert', async () => {
    await demo()
    const alerts = screen.getByRole('region', { name: 'Needs attention' })
    expect(within(alerts).getByText(/PCM-2311/)).toBeInTheDocument()
    expect(within(alerts).getByText('Expires in 12 days')).toBeInTheDocument()
    expect(within(alerts).queryByText(/PCM-2404/)).toBeNull()
  })

  test('a receipt with no quantity is refused with a reason', async () => {
    await demo()
    await userEvent.clear(screen.getByLabelText('Quantity'))
    await userEvent.click(screen.getByRole('button', { name: 'Receive stock' }))
    expect(screen.getByText('Enter how many units arrived.')).toBeInTheDocument()
  })

  test('with reduced motion the new count shows at once, with no counting', async () => {
    preferReducedMotion()
    await demo()
    await userEvent.selectOptions(screen.getByLabelText('Batch'), 'AMX-2405')
    await userEvent.clear(screen.getByLabelText('Quantity'))
    await userEvent.type(screen.getByLabelText('Quantity'), '24')
    await userEvent.click(screen.getByRole('button', { name: 'Receive stock' }))
    expect(within(row('AMX-2405')).getByTestId('on-hand')).toHaveTextContent('36')
  })
})
