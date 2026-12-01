import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { attendanceProject } from '.'

async function demo() {
  const { Demo } = await attendanceProject.load()
  render(<Demo />)
}

const details = () => screen.getByRole('region', { name: 'Shift details' })

/** The value under one of the detail strip's labels, for example "Total". */
function fact(label: string) {
  const term = within(details()).getByText(label, { selector: 'dt' })
  return term.nextElementSibling?.textContent ?? ''
}

/** A rota cell's button, by the label read out before its times ("Priya Nair, Monday 8 June:"). */
const cell = (name: RegExp | string) =>
  screen.getByRole('button', {
    name:
      typeof name === 'string' ? (accessible: string) => accessible.startsWith(`${name}:`) : name,
  })
const row = (name: string) => screen.getByRole('rowheader', { name: new RegExp(name) })

afterEach(() => vi.unstubAllGlobals())

describe('Harbor & Hearth rota wall', () => {
  test('is listed as a real project with its brand', () => {
    expect(attendanceProject).toMatchObject({
      number: 2,
      slug: 'attendance',
      client: 'Harbor & Hearth Cafes',
      status: 'real',
      brand: 'attendance',
    })
  })

  test('shows last week with planned and actual shifts, and three correction requests', async () => {
    await demo()
    expect(
      screen.getByRole('heading', { level: 1, name: /Last week, all three cafés/ }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Harbor St, Mill Lane and Quayside. 30 shifts, 3 correction requests waiting.',
      ),
    ).toBeInTheDocument()
    for (const name of [
      'Priya Nair',
      'Theo Brandt',
      'Mara Okafor',
      'Sol Reyes',
      'Ines Duarte',
      'Jonah Pike',
    ]) {
      expect(row(name)).toBeInTheDocument()
    }
    expect(row('Theo Brandt')).toHaveTextContent('5 shifts, 45 h planned')
    expect(row('Theo Brandt')).toHaveTextContent('44 h 40 clocked')
    expect(row('Jonah Pike')).toHaveTextContent('37 h 46 clocked, 1 open')
    expect(screen.getAllByRole('button', { name: /correction request/ })).toHaveLength(3)
    expect(cell('Theo Brandt, Saturday 13 June, correction request')).toHaveTextContent(
      '7:35 to 16:00',
    )
  })

  test('opens on Theo Brandt on Saturday with Total, Break and Worked', async () => {
    await demo()
    expect(within(details()).getByRole('heading', { name: /Theo Brandt/ })).toHaveTextContent(
      'Sat 13 June, Mill Lane, 7:00 to 16:00',
    )
    expect(fact('Clocked')).toBe('7:35 to 16:00')
    expect(fact('Total')).toBe('8 h 25')
    expect(fact('Break')).toBe('1 h')
    expect(fact('Worked')).toBe('7 h 25')
    expect(within(details()).getByText(/35 min late\. Their note:/)).toBeInTheDocument()
  })

  test('clicking a shift shows its Total, Break and Worked', async () => {
    await demo()
    const priya = cell('Priya Nair, Monday 8 June')
    await userEvent.click(priya)
    expect(priya).toHaveAttribute('aria-pressed', 'true')
    expect(within(details()).getByRole('heading', { name: /Priya Nair/ })).toHaveTextContent(
      'Mon 8 June, Harbor St, 6:30 to 15:30',
    )
    expect(fact('Clocked')).toBe('6:27 to 15:31')
    expect(fact('Total')).toBe('9 h 04')
    expect(fact('Break')).toBe('1 h')
    expect(fact('Worked')).toBe('8 h 04')
    expect(fact('Against the plan')).toBe('On plan')
    expect(within(details()).queryByRole('button')).not.toBeInTheDocument()
  })

  test('accepting a correction moves the clock-in and redraws the line and totals', async () => {
    await demo()
    await userEvent.click(within(details()).getByRole('button', { name: 'Accept in at 6:55' }))

    expect(cell('Theo Brandt, Saturday 13 June')).toHaveTextContent('6:55 to 16:00')
    expect(fact('Clocked')).toBe('6:55 to 16:00')
    expect(fact('Total')).toBe('9 h 05')
    expect(fact('Worked')).toBe('8 h 05')
    expect(fact('Against the plan')).toBe('Correction accepted, in at 6:55')
    expect(row('Theo Brandt')).toHaveTextContent('45 h 20 clocked')
    expect(screen.getByTestId('day-total-5')).toHaveTextContent('43 h 54 of 42 h')
    expect(screen.getByText(/2 correction requests waiting/)).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /correction request/ })).toHaveLength(2)
  })

  test('setting a missing clock-out closes the open shift', async () => {
    await demo()
    expect(screen.getByTestId('day-total-6')).toHaveTextContent('17 h 46, 1 open')
    await userEvent.click(cell('Jonah Pike, Sunday 14 June, correction request'))
    expect(fact('Total')).toBe('?')
    expect(within(details()).getByText(/No clock-out recorded\. Their note:/)).toBeInTheDocument()

    await userEvent.click(within(details()).getByRole('button', { name: 'Set out to 20:05' }))
    expect(cell('Jonah Pike, Sunday 14 June')).toHaveTextContent('10:57 to 20:05')
    expect(fact('Total')).toBe('9 h 08')
    expect(fact('Break')).toBe('1 h')
    expect(fact('Worked')).toBe('8 h 08')
    expect(row('Jonah Pike')).toHaveTextContent('46 h 54 clocked')
    expect(row('Jonah Pike')).not.toHaveTextContent('open')
    expect(screen.getByTestId('day-total-6')).toHaveTextContent('26 h 54 of 27 h')
  })

  test('keeping the record declines the request and keeps the times', async () => {
    await demo()
    await userEvent.click(cell('Mara Okafor, Thursday 11 June, correction request'))
    expect(within(details()).getByText(/1 h 15 over plan\. Their note:/)).toBeInTheDocument()
    await userEvent.click(within(details()).getByRole('button', { name: 'Keep the record' }))
    expect(fact('Against the plan')).toBe('Request declined, record kept')
    expect(cell('Mara Okafor, Thursday 11 June')).toHaveTextContent('6:55 to 17:15')
    expect(fact('Total')).toBe('10 h 20')
    expect(screen.getByText(/2 correction requests waiting/)).toBeInTheDocument()
  })

  test('with reduced motion the lines are drawn at once', async () => {
    vi.stubGlobal('matchMedia', (q: string) => ({
      matches: q.includes('reduce'),
      media: q,
      addEventListener() {},
      removeEventListener() {},
    }))
    await demo()
    const line = cell('Priya Nair, Monday 8 June').querySelector('[data-draw]')
    expect(line).toHaveAttribute('data-draw', 'off')
  })
})
