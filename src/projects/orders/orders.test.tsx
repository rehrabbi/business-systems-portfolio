import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { ordersProject } from '.'
import { MESSAGES } from './data'
import { initialState, replyFor } from './inbox'

async function demo() {
  const { Demo } = await ordersProject.load()
  render(<Demo />)
}

const stream = () => screen.getByRole('region', { name: 'Messages from every channel' })
const slip = () => screen.getByRole('region', { name: 'Order slip' })
const shelfItem = (name: string) =>
  within(screen.getByRole('list', { name: 'Free to sell' })).getByText(name, { exact: false })
const open = (who: RegExp) => userEvent.click(within(stream()).getByRole('button', { name: who }))

describe('Kiln & Clay one inbox', () => {
  test('is listed as a real project with its brand', () => {
    expect(ordersProject).toMatchObject({
      number: 3,
      slug: 'orders',
      client: 'Kiln & Clay',
      status: 'real',
      brand: 'orders',
    })
  })

  test('shows the merged stream, the open conversation and its filled order slip', async () => {
    await demo()
    expect(within(stream()).getAllByRole('button')).toHaveLength(7)
    expect(within(stream()).getByRole('button', { name: /Wren Castillo/ })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(screen.getByRole('heading', { level: 2, name: 'Wren Castillo' })).toBeInTheDocument()
    const picked = screen.getAllByRole('mark').map((m) => m.textContent)
    expect(picked).toEqual(['two', 'speckled mugs', '14 Alder Row, Linwick'])
    expect(within(slip()).getByText('Speckled mug')).toBeInTheDocument()
    expect(within(slip()).getByText('$62.50')).toBeInTheDocument()
    expect(within(slip()).getByText('Tue 16 June, Bram packs')).toBeInTheDocument()
    expect(within(slip()).getByRole('button', { name: 'Make order K-0219' })).toBeEnabled()
    expect(shelfItem('Speckled mugs')).toHaveTextContent('Speckled mugs 14')
    expect(screen.getByText('Needs an answer').parentElement).toHaveTextContent('6')
  })

  test('quantity buttons change the slip total, the stock line and the reply', async () => {
    await demo()
    await userEvent.click(within(slip()).getByRole('button', { name: 'One more' }))
    expect(within(slip()).getByTestId('qty')).toHaveTextContent('3')
    expect(within(slip()).getByText('$90.50')).toBeInTheDocument()
    expect(within(slip()).getByTestId('stock-line')).toHaveTextContent(
      'Speckled mug free to sell: 14, then 11 after this order',
    )
    expect(screen.getByText(/3 speckled mugs for you, \$90\.50 with postage/)).toBeInTheDocument()
    await userEvent.click(within(slip()).getByRole('button', { name: 'One fewer' }))
    await userEvent.click(within(slip()).getByRole('button', { name: 'One fewer' }))
    await userEvent.click(within(slip()).getByRole('button', { name: 'One fewer' }))
    expect(within(slip()).getByTestId('qty')).toHaveTextContent('1')
    expect(within(slip()).getByText('$34.50')).toBeInTheDocument()
  })

  test('making an order lowers the stock and moves the message to the orders made today', async () => {
    await demo()
    await userEvent.click(within(slip()).getByRole('button', { name: 'Make order K-0219' }))
    expect(shelfItem('Speckled mugs')).toHaveTextContent('Speckled mugs 12')
    expect(within(slip()).getByText('Order K-0219 made at 11:20')).toBeInTheDocument()
    expect(screen.getByText('Needs an answer').parentElement).toHaveTextContent('5')
    expect(screen.getByText('Made into orders today').parentElement).toHaveTextContent('2')
    expect(
      within(stream()).getByRole('button', { name: /Order K-0219, 2 speckled mugs/ }),
    ).toBeInTheDocument()
    await userEvent.click(within(slip()).getByRole('button', { name: 'Open the next message' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Hollis Grant' })).toBeInTheDocument()
  })

  test('the second vase buyer sees it is sold out and cannot be given an order', async () => {
    await demo()
    await open(/Hollis Grant/)
    await userEvent.click(within(slip()).getByRole('button', { name: 'Make order K-0219' }))
    expect(shelfItem('Ash glaze vases')).toHaveTextContent('Ash glaze vases 0')
    await open(/Dana Whitfield/)
    expect(within(slip()).getByText('Sold out, offer another glaze')).toBeInTheDocument()
    expect(within(slip()).getByText(/went to Hollis Grant/)).toBeInTheDocument()
    expect(within(slip()).getByRole('button', { name: 'Make order' })).toBeDisabled()
    expect(screen.getByText(/the last ash glaze vase has just gone/)).toBeInTheDocument()
    expect(within(slip()).getByText(/from the 20 June firing/)).toBeInTheDocument()
  })

  test('the sold-out reply names the piece that ran out and the same next firing', () => {
    const state = initialState()
    state.stock.mug = 0
    const wren = MESSAGES.find((m) => m.id === 'wren')
    if (!wren) throw new Error('wren missing')
    const reply = replyFor(state, { ...wren, order: undefined })
    expect(reply).toMatch(/the last speckled mug has just gone/)
    expect(reply).not.toMatch(/vase/)
    state.stock.vase = 0
    const vase = MESSAGES.find((m) => m.item === 'vase' && !m.order)
    if (!vase) throw new Error('vase message missing')
    expect(replyFor(state, vase)).toMatch(/kiln on 20 June/)
  })

  test('a question leaves the slip empty', async () => {
    await demo()
    await open(/Rafael Duarte/)
    expect(within(slip()).getByText('Nothing to fill')).toBeInTheDocument()
    expect(within(slip()).getByRole('button', { name: 'Make order' })).toBeDisabled()
    expect(screen.queryAllByRole('mark')).toHaveLength(0)
  })

  test('sending the reply marks it as sent', async () => {
    await demo()
    await userEvent.click(screen.getByRole('button', { name: 'Send reply' }))
    expect(screen.getByRole('button', { name: 'Sent' })).toBeDisabled()
    expect(screen.getByText('Sent on Shop chat')).toBeInTheDocument()
  })
})
