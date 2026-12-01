import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { assetsProject } from '.'

async function demo() {
  const { Demo } = await assetsProject.load()
  return render(<Demo />)
}

const shelf = (name: string) => screen.getByRole('region', { name })
const shelfA = () => shelf('Shelf A, laptops and tablets')
const slot = (code: string) => screen.getByRole('listitem', { name: new RegExp(`^${code},`) })
const panel = (name: string) => screen.getByRole('region', { name: new RegExp(`^${name}`) })
const checkIn = (item: string) =>
  within(panel('Due back today')).getByRole('button', { name: `Check in ${item}` })
const log = () => screen.getByRole('list', { name: 'Today at the cage' })

describe('Atlas Field Labs equipment cage', () => {
  test('is listed as a concept project with its brand', () => {
    expect(assetsProject).toMatchObject({
      number: 12,
      slug: 'assets',
      client: 'Atlas Field Labs',
      status: 'concept',
      brand: 'assets',
    })
  })

  test('shows the cage as 28 labelled slots on four shelves', async () => {
    await demo()
    expect(screen.getByRole('heading', { name: 'Equipment cage, room B04' })).toBeInTheDocument()
    expect(screen.getByText('Monday 15 June')).toBeInTheDocument()
    expect(
      screen.getByText('28 slots. 16 in, 12 out with 7 people, 3 overdue.'),
    ).toBeInTheDocument()
    for (const name of [
      'Shelf A, laptops and tablets',
      'Shelf B, water sampling',
      'Shelf C, soil and air',
      'Shelf D, navigation and survey',
    ]) {
      expect(within(shelf(name)).getAllByRole('listitem')).toHaveLength(7)
    }
    expect(within(shelfA()).getByText('3 in, 4 out')).toBeInTheDocument()
  })

  test('a full slot shows its item, an empty one who has it and when it is due', async () => {
    await demo()
    expect(slot('A1')).toHaveAccessibleName('A1, Rugged laptop LT-01, in its slot')
    expect(slot('A2')).toHaveAccessibleName(
      'A2, Rugged laptop LT-02, out with Kwame Asante, due Wed 17 Jun',
    )
    expect(within(slot('A2')).getByText('Kwame Asante')).toBeInTheDocument()
    expect(within(slot('A2')).getByText('Due Wed 17 Jun')).toBeInTheDocument()
    expect(slot('A5')).toHaveAccessibleName(
      'A5, Field tablet TB-01, out with Isla Moreau, due back today',
    )
    expect(slot('D2')).toHaveAccessibleName('D2, GPS receiver GP-02, back 9:12')
  })

  test('overdue slots and the overdue list show how late each item is', async () => {
    await demo()
    expect(slot('C4')).toHaveAccessibleName(
      'C4, Soil auger AU-02, overdue with Mateo Rivas, 7 days late',
    )
    expect(within(slot('B2')).getByText('3 days late')).toBeInTheDocument()
    const overdue = panel('Overdue')
    expect(within(overdue).getByText('Mateo Rivas, due Mon 8 Jun')).toBeInTheDocument()
    expect(within(overdue).getByText('Tomasz Wierzba, due Wed 10 Jun')).toBeInTheDocument()
    expect(within(overdue).getByText('3 days late, leaves Fri 26 Jun')).toBeInTheDocument()
  })

  test('check in drops the item into its slot and updates every count', async () => {
    await demo()
    expect(within(panel('Due back today')).getByText('2')).toBeInTheDocument()
    await userEvent.click(checkIn('Field tablet TB-01'))

    expect(slot('A5')).toHaveAccessibleName('A5, Field tablet TB-01, back now')
    expect(within(slot('A5')).getByText('Back now')).toBeInTheDocument()
    expect(within(slot('A5')).queryByText('Isla Moreau')).not.toBeInTheDocument()
    // GP-02 is no longer the newest return.
    expect(slot('D2')).toHaveAccessibleName('D2, GPS receiver GP-02, in its slot')
    expect(within(shelfA()).getByText('4 in, 3 out')).toBeInTheDocument()
    expect(
      screen.getByText('28 slots. 17 in, 11 out with 6 people, 3 overdue.'),
    ).toBeInTheDocument()
    expect(within(panel('Due back today')).getByText('1')).toBeInTheDocument()
    expect(within(panel('Due back today')).getByText('Back in A5')).toBeInTheDocument()
    expect(
      within(panel('Due back today')).queryByRole('button', { name: /TB-01/ }),
    ).not.toBeInTheDocument()

    const entries = within(log()).getAllByRole('listitem')
    expect(entries).toHaveLength(3)
    expect(entries[0]).toHaveTextContent('NowField tablet TB-01 back from Isla Moreau')
    expect(entries.at(-1)).toHaveTextContent('Soil core kit SK-02 out to Kwame Asante')

    await userEvent.click(checkIn('Air pump kit AP-02'))
    expect(slot('C6')).toHaveAccessibleName('C6, Air pump kit AP-02, back now')
    expect(slot('A5')).toHaveAccessibleName('A5, Field tablet TB-01, in its slot')
    expect(within(shelf('Shelf C, soil and air')).getByText('5 in, 2 out')).toBeInTheDocument()
    expect(
      screen.getByText('28 slots. 18 in, 10 out with 5 people, 3 overdue.'),
    ).toBeInTheDocument()
    expect(within(panel('Due back today')).getByText('0')).toBeInTheDocument()
    expect(within(log()).getAllByRole('listitem')[0]).toHaveTextContent(
      'NowAir pump kit AP-02 back from Hana Sato',
    )
  })

  test('send reminders confirms the three reminders and logs them', async () => {
    await demo()
    await userEvent.click(screen.getByRole('button', { name: 'Send 3 reminders' }))
    expect(screen.queryByRole('button', { name: 'Send 3 reminders' })).not.toBeInTheDocument()
    expect(within(panel('Overdue')).getByText('3 reminders sent')).toBeInTheDocument()
    expect(within(log()).getAllByRole('listitem')[0]).toHaveTextContent(
      'NowReminders sent to Mateo, Tomasz and Lena',
    )
  })

  test('starts fresh every time the demo is opened', async () => {
    const first = await demo()
    await userEvent.click(checkIn('Field tablet TB-01'))
    first.unmount()
    await demo()
    expect(slot('A5')).toHaveAccessibleName(
      'A5, Field tablet TB-01, out with Isla Moreau, due back today',
    )
  })

  test('the before shows the whiteboard by the cage door', async () => {
    const { Before } = await assetsProject.load()
    render(<Before />)
    expect(screen.getByText('Water sampler')).toBeInTheDocument()
    expect(screen.getByText('??')).toBeInTheDocument()
  })
})
