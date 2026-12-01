import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { rsvpProject } from '.'

async function demo() {
  const { Demo } = await rsvpProject.load()
  render(<Demo />)
}

/** Radios are styled cards: the input is hidden and the guest clicks its label. */
async function pick(radio: HTMLElement) {
  const label = radio.closest('label')
  if (!label) throw new Error('radio has no label')
  await userEvent.click(label)
}

const sendButton = () => screen.getByRole('button', { name: /^Send/ })
const mealGroup = (name: string) =>
  screen.getByRole('radiogroup', { name: `${name}'s main course` })

describe('Lantern Events reply card', () => {
  test('is listed as a real project with its brand', () => {
    expect(rsvpProject).toMatchObject({
      number: 4,
      slug: 'rsvp',
      client: 'Lantern Events',
      status: 'real',
      brand: 'rsvp',
    })
  })

  test('has two slides: before and after, then the invitation', async () => {
    const { slides } = await rsvpProject.load()
    expect(slides.map((s) => s.id)).toEqual(['before-after', 'screen'])
    expect(slides[1]?.title).toBe('The invitation')
  })

  test('shows the invitation beside a reply card filled in for Mira and Daniel', async () => {
    await demo()
    expect(screen.getByRole('heading', { name: /Ana Ferreira.*Leo Hartmann/ })).toBeInTheDocument()
    expect(screen.getByText('Saturday 27 June 2026')).toBeInTheDocument()
    expect(
      screen.getByText('Please reply by Friday 19 June, 4 days from today'),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Will you be there?' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: "Yes, I'll be there" })).toBeChecked()
    expect(screen.getByRole('textbox', { name: /Your guest/ })).toHaveValue('Daniel Osei')
    expect(within(mealGroup('Mira')).getByRole('radio', { name: /Fish/ })).toBeChecked()
    expect(within(mealGroup('Daniel')).getByRole('radio', { name: /Vegetarian/ })).toBeChecked()
    expect(screen.getByRole('textbox', { name: /Allergies or dietary needs/ })).toHaveValue(
      'Daniel has a nut allergy.',
    )
    expect(sendButton()).toHaveTextContent('Send reply for 2 people')
  })

  test('clearing the guest removes their meal and counts one person', async () => {
    await demo()
    await userEvent.clear(screen.getByRole('textbox', { name: /Your guest/ }))
    expect(screen.queryByRole('radiogroup', { name: "Daniel's main course" })).toBeNull()
    expect(sendButton()).toHaveTextContent('Send reply for 1 person')
  })

  test('a new guest name gets its own meal row', async () => {
    await demo()
    const guest = screen.getByRole('textbox', { name: /Your guest/ })
    await userEvent.clear(guest)
    await userEvent.type(guest, 'Priya Raman')
    expect(mealGroup('Priya')).toBeInTheDocument()
    expect(sendButton()).toHaveTextContent('Send reply for 2 people')
  })

  test('saying no hides the guest and dinner and changes the note', async () => {
    await demo()
    await pick(screen.getByRole('radio', { name: "Sorry, I can't come" }))
    expect(screen.queryByRole('textbox', { name: /Your guest/ })).toBeNull()
    expect(screen.queryByRole('radiogroup', { name: "Mira's main course" })).toBeNull()
    expect(screen.getByRole('textbox', { name: /A note for Ana and Leo/ })).toBeInTheDocument()
    expect(sendButton()).toHaveTextContent('Send my reply')
  })

  test('sending puts the chosen meals and the note in the summary', async () => {
    await demo()
    await pick(within(mealGroup('Mira')).getByRole('radio', { name: /Beef/ }))
    expect(within(mealGroup('Mira')).getByRole('radio', { name: /Beef/ })).toBeChecked()
    await userEvent.click(sendButton())
    expect(screen.getByRole('heading', { name: 'Your reply is on its way' })).toBeInTheDocument()
    const summary = screen.getByTestId('reply-summary')
    expect(summary).toHaveTextContent(
      'Ana and Leo now have 2 places for you: Mira, beef, and Daniel Osei, vegetarian.',
    )
    expect(summary).toHaveTextContent(
      'Your note has gone to the caterer: "Daniel has a nut allergy."',
    )
  })

  test('sending a no tells them no meal will be ordered', async () => {
    await demo()
    await pick(screen.getByRole('radio', { name: "Sorry, I can't come" }))
    await userEvent.click(sendButton())
    expect(screen.getByTestId('reply-summary')).toHaveTextContent(
      "Ana and Leo know you can't come, and no meal will be ordered for you.",
    )
  })

  test('changing the reply brings the card back with its answers', async () => {
    await demo()
    await userEvent.clear(screen.getByRole('textbox', { name: /Your guest/ }))
    await userEvent.click(sendButton())
    expect(screen.getByTestId('reply-summary')).toHaveTextContent(
      'Ana and Leo now have 1 place for you: Mira, fish.',
    )
    await userEvent.click(screen.getByRole('button', { name: 'Change my reply' }))
    expect(screen.queryByRole('heading', { name: 'Your reply is on its way' })).toBeNull()
    expect(sendButton()).toHaveTextContent('Send reply for 1 person')
  })
})
