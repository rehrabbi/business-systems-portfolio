import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { bookingProject } from '.'

async function demo() {
  const { Demo } = await bookingProject.load()
  render(<Demo />)
}

const chair = (name: string) => screen.getByRole('list', { name: `${name}, today` })
/** The block in a chair's column that holds this text. */
const block = (name: string, text: string) => {
  const li = within(chair(name)).getByText(text).closest('li')
  if (!li) throw new Error(`No block for ${text}`)
  return li
}
const summary = () => screen.getByTestId('day-summary')
const head = (name: string) => screen.getByRole('heading', { name }).parentElement
const waitlist = () => screen.getByRole('complementary', { name: /Waitlist/ })
const book = (who: string) => screen.getByRole('button', { name: new RegExp(` for ${who}$`) })

describe('Fernleaf Dental day book', () => {
  test('is listed as a concept project with its brand', () => {
    expect(bookingProject).toMatchObject({
      number: 6,
      slug: 'booking',
      client: 'Fernleaf Dental',
      status: 'concept',
      brand: 'booking',
    })
  })

  test('shows today with three chairs, the time now and the day so far', async () => {
    await demo()
    expect(screen.getByText('Monday 15 June')).toBeInTheDocument()
    expect(screen.getByText('Day book')).toHaveAttribute('aria-current', 'page')
    expect(summary()).toHaveTextContent('31 booked, 1 no-show, 1 h 30 min free')
    expect(head('Dr Amara Osei')).toHaveTextContent('Dentist, 9 booked, 90 min free')
    expect(head('Dr Felix Lund')).toHaveTextContent('Dentist, 11 booked, full')
    expect(head('Noor Haddad')).toHaveTextContent('Hygienist, 11 booked, full')
    expect(screen.getByText('Time now')).toBeInTheDocument()
    expect(screen.getAllByText('10:58').length).toBeGreaterThan(0)
  })

  test('marks visits done, in the chair, no-show, open and freed', async () => {
    await demo()
    expect(block('Dr Amara Osei', 'Hana Petrov')).toHaveTextContent('Done')
    expect(block('Dr Amara Osei', 'Daniel Achebe')).toHaveTextContent('In the chair')
    expect(block('Noor Haddad', 'Sofia Lindqvist')).toHaveTextContent('In the chair')
    expect(block('Dr Felix Lund', 'Callum Reid')).toHaveTextContent('No-show, $20 kept')
    expect(block('Dr Amara Osei', 'Open, 30 min')).toHaveTextContent('16:30 to 17:00')
    expect(block('Dr Amara Osei', 'Free 13:30 to 14:30')).toHaveTextContent(
      'Beatriz Lowe cancelled at 10:32. 2 on the waitlist fit.',
    )
    expect(block('Dr Felix Lund', 'Kept for emergencies')).toHaveTextContent('8:00 to 8:30')
    expect(within(chair('Noor Haddad')).getAllByText('Lunch')).toHaveLength(1)
  })

  test('lists the waitlist with the patients who fit a free slot first', async () => {
    await demo()
    expect(within(waitlist()).getByText('5 waiting')).toBeInTheDocument()
    const names = within(waitlist())
      .getAllByRole('listitem')
      .map((li) => li.querySelector('b')?.textContent)
    expect(names).toEqual([
      'Tomasz Brennan',
      'Leila Marsh',
      'Ravi Anand',
      'Greta Holm',
      'Kofi Mensah',
    ])
    expect(book('Tomasz Brennan')).toHaveTextContent('Book into 13:30 with Dr Osei')
    expect(book('Leila Marsh')).toHaveTextContent('Book into 13:30 with Dr Osei')
    expect(screen.queryByRole('button', { name: /Ravi Anand/ })).not.toBeInTheDocument()
    expect(within(waitlist()).getByText('After 15:00. Nothing free yet that fits.')).toBeVisible()
    expect(within(waitlist()).getByText('Earlier today')).toBeInTheDocument()
  })

  test("freeing Patrick Doyle's slot opens it to the waitlist and updates the counts", async () => {
    await demo()
    expect(block('Noor Haddad', 'Patrick Doyle')).toHaveTextContent('Rang to cancel')
    await userEvent.click(screen.getByRole('button', { name: 'Free this slot for Patrick Doyle' }))

    expect(within(chair('Noor Haddad')).queryByText('Patrick Doyle')).not.toBeInTheDocument()
    expect(block('Noor Haddad', 'Free 15:30 to 16:15')).toHaveTextContent('1 on the waitlist fits.')
    expect(summary()).toHaveTextContent('30 booked, 1 no-show, 2 h 15 min free')
    expect(head('Noor Haddad')).toHaveTextContent('Hygienist, 10 booked, 45 min free')
    expect(book('Ravi Anand')).toHaveTextContent('Book into 15:30 with Noor Haddad')
    expect(
      within(waitlist()).getByText(
        "Freed 15:30 with Noor Haddad. Patrick Doyle's $20 deposit moves to their next visit.",
      ),
    ).toBeInTheDocument()

    await userEvent.click(book('Ravi Anand'))
    expect(block('Noor Haddad', 'Ravi Anand')).toHaveTextContent('15:30 to 16:15')
    expect(summary()).toHaveTextContent('31 booked, 1 no-show, 1 h 30 min free')
    expect(head('Noor Haddad')).toHaveTextContent('Hygienist, 11 booked, full')
    expect(within(waitlist()).getByText('4 waiting')).toBeInTheDocument()
    expect(
      within(waitlist()).getByText('Ravi Anand booked into 15:30 with Noor Haddad.', {
        exact: false,
      }),
    ).toBeInTheDocument()
  })

  test('booking a waitlist patient into the freed hour fills it and moves them off the list', async () => {
    await demo()
    await userEvent.click(book('Tomasz Brennan'))

    const tomasz = block('Dr Amara Osei', 'Tomasz Brennan')
    expect(tomasz).toHaveTextContent('Crown fit')
    expect(tomasz).toHaveTextContent('13:30 to 14:30')
    expect(within(chair('Dr Amara Osei')).queryByText(/^Free 13:30/)).not.toBeInTheDocument()
    expect(summary()).toHaveTextContent('32 booked, 1 no-show, 30 min free')
    expect(head('Dr Amara Osei')).toHaveTextContent('Dentist, 10 booked, 30 min free')
    expect(within(waitlist()).getByText('4 waiting')).toBeInTheDocument()
    expect(within(waitlist()).queryByText('Tomasz Brennan')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Leila Marsh/ })).not.toBeInTheDocument()
    expect(
      within(waitlist()).getByText('Afternoons until 16:00. Nothing free yet that fits.'),
    ).toBeInTheDocument()
    expect(
      within(waitlist()).getByText(
        'Tomasz Brennan booked into 13:30 with Dr Osei. Text sent to 555 0163.',
      ),
    ).toBeInTheDocument()
  })

  test('a shorter visit takes the start of the slot and leaves the rest open', async () => {
    await demo()
    await userEvent.click(book('Leila Marsh'))
    expect(block('Dr Amara Osei', 'Leila Marsh')).toHaveTextContent('13:30 to 14:00')
    expect(within(chair('Dr Amara Osei')).getAllByText(/^Open, 30 min$/)).toHaveLength(2)
    expect(summary()).toHaveTextContent('32 booked, 1 no-show, 1 h free')
    expect(head('Dr Amara Osei')).toHaveTextContent('Dentist, 10 booked, 60 min free')
    expect(screen.queryByRole('button', { name: /Tomasz Brennan/ })).not.toBeInTheDocument()
  })

  test('reset the day puts everything back', async () => {
    await demo()
    await userEvent.click(screen.getByRole('button', { name: 'Free this slot for Patrick Doyle' }))
    await userEvent.click(book('Tomasz Brennan'))
    await userEvent.click(screen.getByRole('button', { name: 'Reset the day' }))
    expect(summary()).toHaveTextContent('31 booked, 1 no-show, 1 h 30 min free')
    expect(block('Noor Haddad', 'Patrick Doyle')).toBeInTheDocument()
    expect(within(waitlist()).getByText('5 waiting')).toBeInTheDocument()
    expect(within(waitlist()).getByText('Earlier today')).toBeInTheDocument()
  })

  test('the before shows the paper appointment book', async () => {
    const { Before } = await bookingProject.load()
    render(<Before />)
    expect(screen.getByText('Monday 15 June')).toBeInTheDocument()
    expect(screen.getAllByText('Rosa Delgado').length).toBeGreaterThan(0)
  })
})
