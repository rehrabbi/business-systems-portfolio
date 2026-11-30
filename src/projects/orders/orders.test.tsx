import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { ordersProject } from '.'

async function demo() {
  const { Demo } = await ordersProject.load()
  render(<Demo />)
}

const column = (name: string) => screen.getByRole('region', { name: new RegExp(`^${name}`) })
const countOf = (name: string) => within(column(name)).getByTestId('column-count').textContent

describe('Kiln & Clay order board', () => {
  test('is listed as a real project with its brand', () => {
    expect(ordersProject).toMatchObject({
      number: 3,
      slug: 'orders',
      client: 'Kiln & Clay',
      status: 'real',
    })
  })

  test('moving an order from New to Packed updates both column counts', async () => {
    await demo()
    expect(countOf('New')).toBe('3')
    expect(countOf('Packed')).toBe('1')
    const card = within(column('New')).getByRole('article', { name: /KC-1042/ })
    await userEvent.click(within(card).getByRole('button', { name: 'Move to Packed' }))
    expect(countOf('New')).toBe('2')
    expect(countOf('Packed')).toBe('2')
    expect(within(column('Packed')).getByRole('article', { name: /KC-1042/ })).toBeInTheDocument()
  })

  test('selling the last unit marks it sold out and blocks a second order', async () => {
    await demo()
    const inbox = screen.getByRole('region', { name: 'Messages to turn into orders' })
    const first = within(inbox).getByRole('listitem', { name: /Wren Castillo/ })
    await userEvent.click(within(first).getByRole('button', { name: 'Make order' }))
    expect(screen.getByText('Ash glaze vase: sold out')).toBeInTheDocument()
    const second = within(inbox).getByRole('listitem', { name: /Hollis Grant/ })
    await userEvent.click(within(second).getByRole('button', { name: 'Make order' }))
    expect(
      within(second).getByText('Ash glaze vase is sold out. Offer a different glaze.'),
    ).toBeInTheDocument()
    expect(countOf('New')).toBe('4')
  })
})
