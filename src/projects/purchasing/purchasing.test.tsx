import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { purchasingProject } from '.'

async function demo() {
  const { Demo } = await purchasingProject.load()
  render(<Demo />)
}

const departments = () => screen.getByRole('group', { name: 'Departments' })
const row = (name: string) =>
  within(departments()).getByRole('button', { name: new RegExp(`^${name} `) })

describe('Halden School budget year', () => {
  test('is listed as a concept project with its brand', () => {
    expect(purchasingProject).toMatchObject({
      number: 10,
      slug: 'purchasing',
      client: 'Halden School',
      status: 'concept',
      brand: 'purchasing',
    })
  })

  test('shows the year, the school totals and one row per department', async () => {
    await demo()
    expect(screen.getByRole('heading', { name: 'Budget year 2025 to 2026' })).toBeInTheDocument()
    expect(screen.getByText(/Monday 15 June, week 42 of 52, term 3\./)).toBeInTheDocument()
    expect(screen.getByText('$38,670 spent of $59,000.')).toBeInTheDocument()
    expect(
      screen.getByText(/\$8,380 ordered and not yet paid, \$2,317\.74 waiting for approval\./),
    ).toBeInTheDocument()
    expect(screen.getByText(/Two departments are heading over\./)).toBeInTheDocument()
    expect(within(departments()).getAllByRole('button')).toHaveLength(5)
    for (const name of ['Arts', 'Science', 'PE', 'English', 'Maths']) {
      expect(row(name)).toBeInTheDocument()
    }
  })

  test('each row stacks spent, ordered and waiting, with a warning or what is free', async () => {
    await demo()
    const arts = row('Arts')
    expect(within(arts).getByText('$9,870')).toBeInTheDocument()
    expect(within(arts).getByText('$1,150')).toBeInTheDocument()
    expect(within(arts).getByText('$420')).toBeInTheDocument()
    expect(within(arts).getByText('Over by $440 if approved')).toBeInTheDocument()
    expect(within(arts).getByText('$12,300')).toBeInTheDocument()

    const science = row('Science')
    expect(within(science).getByText('$1,257.74')).toBeInTheDocument()
    expect(within(science).getByText('Heading over by $900')).toBeInTheDocument()

    expect(within(row('PE')).getByText('none')).toBeInTheDocument()
    expect(within(row('PE')).getByText('$2,320 free')).toBeInTheDocument()
    expect(within(row('English')).getByText('$3,270 free')).toBeInTheDocument()
    expect(within(row('Maths')).getByText('$4,140 free')).toBeInTheDocument()
  })

  test('opens on Science, with its year chart and why it is heading over', async () => {
    await demo()
    expect(row('Science')).toHaveAttribute('aria-pressed', 'true')
    expect(row('Arts')).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('heading', { name: /^Science across the year/ })).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: 'Science spending by month: $12,460 so far, forecast $18,900 against the $18,000 budget',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Heading over.')).toBeInTheDocument()
    expect(screen.getByText(/The circuit kits fit, with \$342\.26 to spare\./)).toBeInTheDocument()
  })

  test('clicking a row moves the chart and the note beside it to that department', async () => {
    await demo()
    await userEvent.click(row('Maths'))
    expect(row('Maths')).toHaveAttribute('aria-pressed', 'true')
    expect(row('Science')).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('heading', { name: /^Maths across the year/ })).toBeInTheDocument()
    expect(screen.getByText('Spent so far against the $8,000 budget, by month')).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: 'Maths spending by month: $3,150 so far, forecast $5,400 against the $8,000 budget',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('On track.')).toBeInTheDocument()
    expect(screen.queryByText('Heading over.')).not.toBeInTheDocument()

    await userEvent.click(row('Arts'))
    expect(screen.getByRole('heading', { name: /^Arts across the year/ })).toBeInTheDocument()
    expect(screen.getByText('Heading over.')).toBeInTheDocument()
    expect(screen.getByText(/exhibition framing would take it to \$12,300/)).toBeInTheDocument()
  })

  test('a row can be picked from the keyboard', async () => {
    await demo()
    row('PE').focus()
    await userEvent.keyboard('{Enter}')
    expect(row('PE')).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { name: /^PE across the year/ })).toBeInTheDocument()
  })

  test('lists the four requests waiting for approval, flagging the ones that push over', async () => {
    await demo()
    const list = screen.getByRole('list', { name: 'Waiting for your approval' })
    const items = within(list).getAllByRole('listitem')
    expect(items).toHaveLength(4)
    expect(screen.getByText('4 requests')).toBeInTheDocument()
    expect(within(items[0] as HTMLElement).getByText('Science, circuit kits')).toBeInTheDocument()
    expect(within(items[0] as HTMLElement).getByText('$1,257.74')).toBeInTheDocument()
    expect(within(items[0] as HTMLElement).getByText('Heading over')).toBeInTheDocument()
    expect(within(items[3] as HTMLElement).getByText('Maths, geometry sets')).toBeInTheDocument()
    expect(within(items[3] as HTMLElement).queryByText('Heading over')).not.toBeInTheDocument()
  })

  test('the before shows the email thread and the spreadsheet that no longer adds up', async () => {
    const { Before } = await purchasingProject.load()
    render(<Before />)
    expect(screen.getAllByText(/Re: Re: Fwd:/).length).toBeGreaterThan(0)
    expect(screen.getByText('Budgets 2025-26 FINAL v3.xlsx')).toBeInTheDocument()
  })
})
