import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { quotesProject } from '.'

async function demo() {
  const { Demo } = await quotesProject.load()
  render(<Demo />)
}

const table = () => screen.getByRole('table', { name: 'Quotes' })
const row = (no: string) => within(table()).getByRole('row', { name: new RegExp(no) })
const bodyRows = () => within(table()).getAllByRole('row').slice(1)
const tab = (name: RegExp) =>
  within(screen.getByRole('group', { name: 'Filter by status' })).getByRole('button', { name })
const summary = () => screen.getByText(/since 1 June, no number used twice/)
const sideSummary = () => screen.getByText(/Mon 15 to Fri 19 June/)
const followUps = () => screen.getByRole('complementary', { name: 'Follow-ups this week' })
const box = (name: RegExp) => within(followUps()).getByRole('checkbox', { name })

describe('Ironclad Roofing quote book', () => {
  test('is listed as a concept project with its brand', () => {
    expect(quotesProject).toMatchObject({
      number: 8,
      slug: 'quotes',
      client: 'Ironclad Roofing',
      status: 'concept',
      brand: 'quotes',
    })
  })

  test('shows the book with eleven numbered quotes and the totals', async () => {
    await demo()
    expect(screen.getByRole('heading', { name: 'Quote book, June' })).toBeInTheDocument()
    expect(bodyRows()).toHaveLength(11)
    const numbers = bodyRows().map((r) => within(r).getAllByRole('cell')[0]?.textContent)
    expect(numbers[0]).toBe('Q-2026-0152')
    expect(numbers.at(-1)).toBe('Q-2026-0142')
    expect(new Set(numbers).size).toBe(11)
    expect(summary()).toHaveTextContent(
      '11 quotes since 1 June, no number used twice. $67,687 waiting on a yes, $27,740 accepted.',
    )
    expect(screen.getByText('Next number Q-2026-0153')).toBeInTheDocument()
  })

  test('each row shows status, how often it was viewed and the next follow-up', async () => {
    await demo()
    const kessler = row('Q-2026-0147')
    expect(within(kessler).getByText('Marion Kessler')).toBeInTheDocument()
    expect(within(kessler).getByText('$23,347')).toBeInTheDocument()
    expect(within(kessler).getByText('lowest of 3')).toBeInTheDocument()
    expect(within(kessler).getAllByText('Viewed').length).toBeGreaterThan(0)
    expect(within(kessler).getAllByText('1 time').length).toBeGreaterThan(0)
    expect(within(kessler).getByText('Call, Thu 18 Jun')).toBeInTheDocument()

    const holm = row('Q-2026-0148')
    expect(within(holm).getByText('0 times')).toBeInTheDocument()
    expect(within(holm).getByText('Not opened')).toBeInTheDocument()
    expect(within(holm).getByText('Call, Fri 12 Jun')).toBeInTheDocument()
    expect(within(holm).getByText('3 days overdue')).toBeInTheDocument()

    expect(within(row('Q-2026-0149')).getByText('4 times')).toBeInTheDocument()
    expect(within(row('Q-2026-0145')).getByText('5 days overdue')).toBeInTheDocument()
    expect(within(row('Q-2026-0151')).getByText('Not sent')).toBeInTheDocument()
    expect(within(row('Q-2026-0151')).getByText('Due today')).toBeInTheDocument()
    expect(within(row('Q-2026-0143')).getByText('Starts Mon 22 Jun')).toBeInTheDocument()
  })

  test('the status tabs show counts and filter the book', async () => {
    await demo()
    expect(tab(/^All 11$/)).toHaveAttribute('aria-pressed', 'true')
    for (const name of [/^Draft 2$/, /^Sent 3$/, /^Viewed 3$/, /^Accepted 2$/, /^Expired 1$/]) {
      expect(tab(name)).toHaveAttribute('aria-pressed', 'false')
    }
    await userEvent.click(tab(/^Sent 3$/))
    expect(tab(/^Sent 3$/)).toHaveAttribute('aria-pressed', 'true')
    expect(tab(/^All 11$/)).toHaveAttribute('aria-pressed', 'false')
    expect(bodyRows()).toHaveLength(3)
    expect(row('Q-2026-0150')).toBeInTheDocument()
    expect(within(table()).queryByRole('row', { name: /Q-2026-0149/ })).toBeNull()

    await userEvent.click(tab(/^Accepted 2$/))
    expect(bodyRows().map((r) => within(r).getAllByRole('cell')[0]?.textContent)).toEqual([
      'Q-2026-0146',
      'Q-2026-0143',
    ])
    await userEvent.click(tab(/^All 11$/))
    expect(bodyRows()).toHaveLength(11)
  })

  test('the week lists ten follow-ups, two of them overdue, by day', async () => {
    await demo()
    expect(sideSummary()).toHaveTextContent('Mon 15 to Fri 19 June. 10 to do, 2 overdue.')
    expect(within(followUps()).getAllByRole('checkbox')).toHaveLength(10)
    const overdue = within(followUps()).getByRole('list', { name: 'Overdue' })
    expect(within(overdue).getAllByRole('checkbox')).toHaveLength(2)
    expect(within(overdue).getByText('Call Gareth Holm')).toBeInTheDocument()
    expect(within(overdue).getByText('Q-2026-0145, opened twice')).toBeInTheDocument()
    const today = within(followUps()).getByRole('list', { name: 'Today, Mon 15 Jun' })
    expect(within(today).getAllByRole('checkbox')).toHaveLength(2)
    const friday = within(followUps()).getByRole('list', { name: 'Friday, 19 Jun' })
    expect(within(friday).getByText('Re-quote Bernadette Lowe')).toBeInTheDocument()
  })

  test('marking a follow-up done updates the book and the counts, and can be undone', async () => {
    await demo()
    await userEvent.click(box(/Call Gareth Holm/))
    expect(box(/Call Gareth Holm/)).toBeChecked()
    expect(sideSummary()).toHaveTextContent('9 to do, 1 overdue.')
    expect(within(row('Q-2026-0148')).getByText('Done today')).toBeInTheDocument()
    expect(within(row('Q-2026-0148')).getByText('Call, by Joy')).toBeInTheDocument()
    expect(within(row('Q-2026-0148')).queryByText('3 days overdue')).toBeNull()

    await userEvent.click(box(/Call Owen Castellanos/))
    expect(sideSummary()).toHaveTextContent('8 to do, nothing overdue.')

    await userEvent.click(box(/Call Gareth Holm/))
    expect(box(/Call Gareth Holm/)).not.toBeChecked()
    expect(sideSummary()).toHaveTextContent('9 to do, 1 overdue.')
    expect(within(row('Q-2026-0148')).getByText('3 days overdue')).toBeInTheDocument()
  })

  test('a new quote takes the next number from the book', async () => {
    await demo()
    await userEvent.click(screen.getByRole('button', { name: 'New quote' }))
    const fresh = row('Q-2026-0153')
    expect(within(fresh).getByText('Draft')).toBeInTheDocument()
    expect(within(fresh).getByText('Not sent')).toBeInTheDocument()
    expect(screen.getByText('Next number Q-2026-0154')).toBeInTheDocument()
    expect(tab(/^All 12$/)).toBeInTheDocument()
    expect(tab(/^Draft 3$/)).toBeInTheDocument()
    expect(summary()).toHaveTextContent('12 quotes since 1 June, no number used twice.')
    expect(sideSummary()).toHaveTextContent('11 to do, 2 overdue.')

    await userEvent.click(screen.getByRole('button', { name: 'New quote' }))
    expect(row('Q-2026-0154')).toBeInTheDocument()
    expect(screen.getByText('Next number Q-2026-0155')).toBeInTheDocument()
  })

  test('the before shows the retyped quote with the reused number and the old price', async () => {
    const { Before } = await quotesProject.load()
    render(<Before />)
    expect(screen.getAllByText('quote FINAL (3).docx')).toHaveLength(2)
    expect(screen.getAllByText(/Q-2026-0147/).length).toBeGreaterThan(1)
    expect(screen.getByText(/last year’s price/)).toBeInTheDocument()
  })
})
