import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { leaveProject } from '.'

async function demo() {
  const { Demo } = await leaveProject.load()
  render(<Demo />)
}

const sheet = (name: string) => screen.getByRole('article', { name: `Request from ${name}` })
const button = (name: string) => screen.getByRole('button', { name })
/** The "In" row of a table: one number per column. */
const inRow = (table: HTMLElement) => {
  const header = within(table).getByRole('rowheader', { name: 'In' })
  const row = header.closest('tr') as HTMLElement
  return within(row)
    .getAllByRole('cell')
    .map((c) => c.textContent)
}
/** One person's fifteen weeks in a team's coverage grid. */
const weeksFor = (team: string, person: string) => {
  const header = within(coverage(team)).getByRole('rowheader', { name: person })
  const row = header.closest('tr') as HTMLElement
  return within(row)
    .getAllByRole('cell')
    .map((c) => c.textContent)
}
const coverage = (team: string) => screen.getByRole('table', { name: `${team}, week by week` })
const log = () =>
  within(screen.getByRole('list', { name: 'Decided today' }))
    .getAllByRole('listitem')
    .map((li) => li.textContent)

describe('Quarry Studio approver’s desk', () => {
  test('is listed as a concept project with its brand', () => {
    expect(leaveProject).toMatchObject({
      number: 7,
      slug: 'leave',
      client: 'Quarry Studio',
      status: 'concept',
      brand: 'leave',
    })
  })

  test('shows the top request sheet with its days, team grid and deadline risk', async () => {
    await demo()
    expect(screen.getByRole('heading', { level: 2, name: '4 requests to decide' })).toBeVisible()
    expect(screen.getByRole('navigation')).toHaveTextContent('Requests 4')
    const top = within(sheet('Kenji Moreau'))
    expect(top.getByRole('heading', { level: 2, name: 'Mon 6 Jul to Fri 17 Jul' })).toBeVisible()
    expect(top.getByText('1 of 4 on the stack', { exact: false })).toBeVisible()
    expect(top.getByText(/Kenji has 18 days left, 8 after this/)).toBeVisible()
    expect(top.getByText(/Family visit/)).toBeVisible()
    const days = top.getByRole('table', { name: 'Harbour Library on those days' })
    // Monday 6 to Friday 17 July.
    const heads = within(days)
      .getAllByRole('columnheader')
      .map((h) => h.textContent)
    expect(heads).toHaveLength(10)
    expect(heads.at(-1)).toBe('Fri17 Jul')
    expect(inRow(days)).toEqual(['4', '4', '4', '4', '4', '3', '3', '3', '3', '3'])
    expect(top.getByText(/Harbour Library at risk\./)).toBeVisible()
    expect(top.getByText(/Planning submission is due Fri 17 Jul with 3 of 5/)).toBeVisible()
    expect(top.getByRole('textbox', { name: 'Reason, sent to Kenji' })).toHaveValue(
      'Planning submission is Fri 17 Jul and Aiyana is away that week. Could you take 20 to 31 Jul instead?',
    )
    expect(top.getByRole('button', { name: 'Approve 10 days' })).toBeVisible()
    const next = within(screen.getByRole('list', { name: 'Next on the stack' }))
    expect(next.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Dev Raman, 17 to 21 AugElm Street Housing',
      'Clementine Oduya, 29 Jun to 3 JulElm Street Housing',
      'Lucia Ferraro, 24 to 25 SepHarbour Library',
    ])
  })

  test('shows team coverage for fifteen weeks and the log of today', async () => {
    await demo()
    expect(inRow(coverage('Harbour Library'))).toEqual('5 5 5 4 3 5 5 5 4 4 5 4 5 5 4'.split(' '))
    expect(inRow(coverage('Elm Street Housing'))).toEqual(
      '3 4 3 4 4 4 4 3 3 2 3 4 4 4 4'.split(' '),
    )
    expect(
      screen.getAllByText('Deadlines:', { exact: false, selector: 'p' }).map((p) => p.textContent),
    ).toEqual([
      'Deadlines: Planning submission 17 Jul',
      'Deadlines: Design freeze 26 Jun, Consent drawings 21 Aug',
    ])
    expect(weeksFor('Harbour Library', 'Kenji Moreau').slice(3, 5)).toEqual([
      'Asked, not decided',
      'Asked, not decided',
    ])
    expect(log()).toEqual(['8:40 Approved Rafe Okonkwo, 21 to 24 Dec'])
  })

  test('approving the top sheet sends it off, books the weeks and logs it', async () => {
    await demo()
    await userEvent.click(button('Approve 10 days'))
    expect(screen.getByRole('heading', { level: 2, name: '3 requests to decide' })).toBeVisible()
    expect(screen.getByRole('navigation')).toHaveTextContent('Requests 3')
    expect(log()).toEqual([
      '10:12 Approved Kenji Moreau, 6 to 17 Jul',
      '8:40 Approved Rafe Okonkwo, 21 to 24 Dec',
    ])
    // Asked weeks were never counted as in, so the numbers hold and the squares turn hollow.
    expect(inRow(coverage('Harbour Library'))).toEqual('5 5 5 4 3 5 5 5 4 4 5 4 5 5 4'.split(' '))
    expect(weeksFor('Harbour Library', 'Kenji Moreau').slice(3, 5)).toEqual(['Away', 'Away'])
    const top = within(sheet('Dev Raman'))
    expect(top.getByText('2 of 4 on the stack', { exact: false })).toBeVisible()
    expect(top.getByText(/Dev has 15 days left, 10 after this/)).toBeVisible()
    expect(top.getByText(/Elm Street Housing at risk\./)).toBeVisible()
    expect(top.getByText(/Consent drawings is due Fri 21 Aug with 2 of 4/)).toBeVisible()
  })

  test('declining frees the weeks, and a decline needs a reason first', async () => {
    await demo()
    await userEvent.click(button('Decline'))
    expect(log()[0]).toBe('10:12 Declined Kenji Moreau, 6 to 17 Jul')
    expect(inRow(coverage('Harbour Library'))).toEqual('5 5 5 5 4 5 5 5 4 4 5 4 5 5 4'.split(' '))
    await userEvent.click(button('Approve 5 days'))
    expect(log()[0]).toBe('10:15 Approved Dev Raman, 17 to 21 Aug')

    const top = within(sheet('Clementine Oduya'))
    expect(top.getByText(/No Elm Street Housing deadline in these dates/)).toBeVisible()
    expect(top.getByText(/Design freeze is Fri 26 Jun, the Friday before/)).toBeVisible()
    const reason = top.getByRole('textbox', { name: 'Reason, sent to Clementine' })
    expect(reason).toHaveValue('')
    await userEvent.click(button('Decline'))
    expect(reason).toHaveAttribute('aria-invalid', 'true')
    expect(reason).toHaveAttribute('placeholder', 'Write a reason for Clementine first')
    expect(reason).toHaveFocus()
    expect(screen.getByRole('heading', { level: 2, name: '2 requests to decide' })).toBeVisible()

    await userEvent.type(reason, 'We need you at the design freeze review.')
    await userEvent.click(button('Decline'))
    expect(log()[0]).toBe('10:18 Declined Clementine Oduya, 29 Jun to 3 Jul')
    expect(inRow(coverage('Elm Street Housing'))).toEqual(
      '3 4 4 4 4 4 4 3 3 2 3 4 4 4 4'.split(' '),
    )
  })

  test('clearing the stack leaves an empty desk', async () => {
    await demo()
    await userEvent.click(button('Approve 10 days'))
    await userEvent.click(button('Approve 5 days'))
    await userEvent.click(button('Approve 5 days'))
    expect(screen.getByText(/At least 4 of 5 in every day/)).toBeVisible()
    await userEvent.click(button('Approve 2 days'))
    expect(screen.getByRole('heading', { level: 2, name: 'Nothing left to decide' })).toBeVisible()
    expect(screen.getByRole('navigation')).toHaveTextContent('Requests 0')
    expect(screen.getByText('All decided')).toBeVisible()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expect(log()).toHaveLength(5)
  })
})
