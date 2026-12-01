import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { ticketsProject } from '.'

async function demo() {
  const { Demo } = await ticketsProject.load()
  render(<Demo />)
}

const group = (name: string) => screen.getByRole('list', { name })
const queue = () => screen.getByRole('region', { name: 'Shared queue' })
const mine = () => screen.getByRole('complementary', { name: /Mine/ })
const filter = (name: RegExp) =>
  within(screen.getByRole('group', { name: 'Show tickets for' })).getByRole('button', { name })
const takeButtons = () => within(queue()).queryAllByRole('button', { name: /^Take it/ })
const ticketRow = (id: string) =>
  within(queue())
    .getAllByRole('listitem')
    .find((li) => li.textContent?.includes(id))
const whoCount = (name: string) =>
  within(screen.getByRole('list', { name: 'Who has what in the queue' }))
    .getByText(name)
    .closest('li')
const logItems = () =>
  within(screen.getByRole('list', { name: 'Lock log' })).getAllByRole('listitem')

describe('Loop Internet shared queue', () => {
  test('is listed as a concept project with its brand', () => {
    expect(ticketsProject).toMatchObject({
      number: 11,
      slug: 'tickets',
      client: 'Loop Internet',
      status: 'concept',
      brand: 'tickets',
    })
  })

  test('shows the queue grouped by reply deadline at the fixed demo clock', async () => {
    await demo()
    expect(screen.getByRole('heading', { level: 2, name: 'Shared queue' })).toBeInTheDocument()
    expect(screen.getByText('10:42:00')).toBeInTheDocument()
    expect(within(group('Past the deadline')).getAllByRole('listitem')).toHaveLength(1)
    expect(within(group('Due in the next 30 minutes')).getAllByRole('listitem')).toHaveLength(4)
    expect(within(group('Due later')).getAllByRole('listitem')).toHaveLength(3)
    expect(ticketRow('LP-20388')).toHaveTextContent('Charged twice for May')
    expect(ticketRow('LP-20388')).toHaveTextContent('11:00 over')
    expect(ticketRow('LP-20394')).toHaveTextContent('7:00 left')
    expect(ticketRow('LP-20394')).toHaveTextContent('Ade Lindqvist')
    expect(ticketRow('LP-20391')).toHaveTextContent('Internet cuts out every evening')
    expect(ticketRow('LP-20391')).toHaveTextContent('9:00 left')
    expect(ticketRow('LP-20391')).toHaveTextContent('Rosa Delgado')
    expect(ticketRow('LP-20405')).toHaveTextContent('49 min left')
    expect(ticketRow('LP-20412')).toHaveTextContent('1 h 34 min left')
    expect(takeButtons()).toHaveLength(4)
    expect(screen.getByText(/^12 more tickets, due between 12:24 and 12:40./)).toBeInTheDocument()
    expect(filter(/Everyone/)).toHaveTextContent('20')
    expect(filter(/Nobody yet/)).toHaveTextContent('9')
    expect(filter(/Taken/)).toHaveTextContent('11')
    expect(screen.getByText(/37 Kestrel Hill tickets are held as a possible outage/)).toBeVisible()
  })

  test('the Mine panel lists the tickets locked to you, who has what and the lock log', async () => {
    await demo()
    expect(within(mine()).getByRole('heading', { name: 'Mine, 3' })).toBeInTheDocument()
    const cards = within(screen.getByRole('list', { name: 'Locked to you' })).getAllByRole(
      'listitem',
    )
    expect(cards).toHaveLength(3)
    expect(cards[0]).toHaveTextContent('Sam Okoro has it open as well')
    expect(whoCount('Rosa (you)')).toHaveTextContent('1')
    expect(whoCount('Sam Okoro')).toHaveTextContent('3')
    expect(whoCount('Nobody yet')).toHaveTextContent('9')
    // Everyone in the queue is counted once: the rows add up to the 20 the filters show.
    const rows = within(screen.getByRole('list', { name: 'Who has what in the queue' }))
      .getAllByRole('listitem')
      .map((li) => Number(li.textContent?.match(/(\d+)$/)?.[1] ?? Number.NaN))
    expect(rows.reduce((a, b) => a + b, 0)).toBe(20)
    expect(logItems()).toHaveLength(3)
    expect(logItems()[0]).toHaveTextContent('10:40Sam Okoro opened LP-20391. You were told.')
  })

  test('taking a ticket locks it to Rosa and updates Mine, the counts and the lock log', async () => {
    await demo()
    const row = ticketRow('LP-20397')
    if (!row) throw new Error('row missing')
    await userEvent.click(within(row).getByRole('button', { name: 'Take it, LP-20397' }))

    expect(within(row).queryByRole('button')).not.toBeInTheDocument()
    expect(row).toHaveTextContent('Rosa Delgado')
    expect(within(row).getByRole('img', { name: 'Locked' })).toBeInTheDocument()
    expect(takeButtons()).toHaveLength(3)

    expect(within(mine()).getByRole('heading', { name: 'Mine, 4' })).toBeInTheDocument()
    const first = within(screen.getByRole('list', { name: 'Locked to you' })).getAllByRole(
      'listitem',
    )[0]
    expect(first).toHaveTextContent('Paying for 300, getting about 90')
    expect(first).toHaveTextContent('LP-20397, Teodor Kask')
    expect(first).toHaveTextContent('Reply by 10:58')

    expect(filter(/Nobody yet/)).toHaveTextContent('8')
    expect(filter(/Taken/)).toHaveTextContent('12')
    expect(whoCount('Rosa (you)')).toHaveTextContent('2')
    expect(whoCount('Nobody yet')).toHaveTextContent('8')

    expect(logItems()).toHaveLength(3)
    expect(logItems()[0]).toHaveTextContent(
      '10:42You took LP-20397. Sam, Ade and Mei now see your name on it.',
    )
  })

  test('taking every free ticket empties the Take it buttons', async () => {
    await demo()
    while (takeButtons().length > 0) {
      const next = takeButtons()[0]
      if (!next) break
      await userEvent.click(next)
    }
    expect(within(mine()).getByRole('heading', { name: 'Mine, 7' })).toBeInTheDocument()
    expect(filter(/Nobody yet/)).toHaveTextContent('5')
    expect(filter(/Taken/)).toHaveTextContent('15')
  })

  test('the filters show only free or only taken tickets', async () => {
    await demo()
    await userEvent.click(filter(/Nobody yet/))
    expect(filter(/Nobody yet/)).toHaveAttribute('aria-pressed', 'true')
    expect(filter(/Everyone/)).toHaveAttribute('aria-pressed', 'false')
    expect(within(queue()).getAllByRole('listitem')).toHaveLength(4)
    expect(screen.getByText(/^5 more tickets nobody has yet/)).toBeInTheDocument()

    await userEvent.click(takeButtons()[0] as HTMLElement)
    expect(within(queue()).getAllByRole('listitem')).toHaveLength(3)

    await userEvent.click(filter(/Taken/))
    expect(within(queue()).getAllByRole('listitem')).toHaveLength(5)
    expect(takeButtons()).toHaveLength(0)
    expect(screen.queryByRole('list', { name: 'Past the deadline' })).toBeInTheDocument()

    await userEvent.click(filter(/Everyone/))
    expect(within(queue()).getAllByRole('listitem')).toHaveLength(8)
  })

  test('the held outage strip opens its details', async () => {
    await demo()
    const open = screen.getByRole('button', { name: 'Open outage board' })
    expect(open).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(open)
    expect(open).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/37 tickets in 49 minutes/)).toBeInTheDocument()
  })
})
