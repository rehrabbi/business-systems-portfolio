import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { attendanceProject } from '.'

async function demo() {
  const { Demo } = await attendanceProject.load()
  render(<Demo />)
}

afterEach(() => vi.unstubAllGlobals())

describe('Harbor & Hearth attendance', () => {
  test('is listed as a real project with its brand', () => {
    expect(attendanceProject).toMatchObject({
      number: 2,
      slug: 'attendance',
      client: 'Harbor & Hearth Cafes',
      status: 'real',
    })
  })

  test('clocking in 9 minutes after the shift starts shows 9 minutes late', async () => {
    await demo()
    await userEvent.selectOptions(screen.getByLabelText('Who is clocking in'), 'Mara Okafor')
    await userEvent.click(screen.getByRole('button', { name: 'Move the clock forward 1 minute' }))
    for (let i = 0; i < 8; i++) {
      await userEvent.click(screen.getByRole('button', { name: 'Move the clock forward 1 minute' }))
    }
    expect(screen.getByTestId('demo-clock')).toHaveTextContent('7:09 AM')
    await userEvent.click(screen.getByRole('button', { name: 'Clock in' }))
    const mara = screen.getByRole('listitem', { name: /Mara Okafor/ })
    expect(within(mara).getByText('9 m late')).toBeInTheDocument()
  })

  test('a missing clock out can be corrected, then approved by the manager', async () => {
    await demo()
    const fixes = screen.getByRole('region', { name: 'Corrections' })
    const day = within(fixes).getByRole('listitem', { name: /Jonah Pike/ })
    expect(within(day).getByText('Missing clock out')).toBeInTheDocument()
    await userEvent.type(within(day).getByLabelText('Clock out time'), '15:30')
    await userEvent.click(within(day).getByRole('button', { name: 'Send for approval' }))
    expect(within(day).getByText('Waiting for the manager')).toBeInTheDocument()
    await userEvent.click(within(day).getByRole('button', { name: 'Approve' }))
    expect(within(day).getByText('Approved: 8 h 30 m worked')).toBeInTheDocument()
  })

  test('with reduced motion the clock hand jumps to the time, with no sweep', async () => {
    vi.stubGlobal('matchMedia', (q: string) => ({
      matches: q.includes('reduce'),
      media: q,
      addEventListener() {},
      removeEventListener() {},
    }))
    await demo()
    expect(screen.getByTestId('clock-hand')).toHaveAttribute('data-sweep', 'off')
  })
})
