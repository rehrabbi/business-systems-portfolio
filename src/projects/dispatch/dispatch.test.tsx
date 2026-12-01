import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { dispatchProject } from '.'

async function demo() {
  const { Demo } = await dispatchProject.load()
  render(<Demo />)
}

const nextStop = () => screen.getByRole('region', { name: 'Next stop' })
const proof = () => screen.getByRole('region', { name: 'Proof of delivery' })
const runList = () => screen.getByRole('list', { name: 'Stops left' })
const stops = () => within(runList()).getAllByRole('listitem')
const handedTo = () => screen.getByRole('group', { name: 'Handed to' })

async function markDone(times = 1) {
  for (let i = 0; i < times; i++) {
    await userEvent.click(screen.getByRole('button', { name: /^Mark (delivered|collected)$/ }))
  }
}

describe("Swiftbox Couriers rider's run", () => {
  test('is listed as a concept project with its brand', () => {
    expect(dispatchProject).toMatchObject({
      number: 9,
      slug: 'dispatch',
      client: 'Swiftbox Couriers',
      status: 'concept',
      brand: 'dispatch',
    })
  })

  test('has two slides: before and after, then the rider run', async () => {
    const { slides } = await dispatchProject.load()
    expect(slides.map((s) => s.id)).toEqual(['before-after', 'screen'])
    expect(slides[1]?.title).toBe("The rider's run")
  })

  test('the next stop shows one address large, the recipient, the note and the turn', async () => {
    await demo()
    const card = nextStop()
    expect(within(card).getByText('4 of 11 delivered')).toBeInTheDocument()
    expect(within(card).getByText('Next stop 5')).toBeInTheDocument()
    expect(within(card).getByText('0.6 km, arrive 2:22')).toBeInTheDocument()
    expect(within(card).getByRole('heading', { name: '41 Market Street' })).toBeInTheDocument()
    expect(within(card).getByText('Flat 2, side door')).toBeInTheDocument()
    expect(within(card).getByText('Hana Kobayashi')).toBeInTheDocument()
    expect(within(card).getByText('SB-4412, small box, 1.2 kg')).toBeInTheDocument()
    expect(
      within(card).getByText('Buzzer is broken. Knock twice at the side door.'),
    ).toBeInTheDocument()
    expect(within(card).getByText('Left onto Market Street in 200 m')).toBeInTheDocument()
    for (const name of ['Call', 'Navigate', 'Mark delivered']) {
      expect(within(card).getByRole('button', { name })).toBeInTheDocument()
    }
  })

  test('proof of delivery is for the same stop, handed to the recipient', async () => {
    await demo()
    const p = proof()
    expect(within(p).getByRole('heading', { name: 'Proof of delivery' })).toBeInTheDocument()
    expect(within(p).getByText('Stop 5')).toBeInTheDocument()
    expect(within(p).getByText('41 Market Street, flat 2, side door')).toBeInTheDocument()
    expect(within(p).getByText('Photo at the door')).toBeInTheDocument()
    expect(within(handedTo()).getByRole('button', { name: 'Hana' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(p).getByText('Hana Kobayashi')).toBeInTheDocument()
    expect(within(p).getByRole('button', { name: 'Confirm delivery' })).toBeEnabled()
  })

  test('the rest of the run lists seven stops in order with times, then the hub', async () => {
    await demo()
    expect(screen.getByText('7 stops left, back at the hub about 3:35')).toBeInTheDocument()
    expect(screen.getByText('4 delivered')).toBeInTheDocument()
    const rows = stops()
    expect(rows).toHaveLength(8)
    expect(rows[0]).toHaveTextContent('2:22')
    expect(rows[0]).toHaveTextContent('41 Market Street')
    expect(rows[0]).toHaveTextContent('Hana Kobayashi, small box')
    expect(rows[4]).toHaveTextContent('Collect, Dev Kapoor')
    expect(rows[7]).toHaveTextContent('Back at the hub')
    expect(rows[7]).toHaveTextContent('2 Weaver Street, then run 4')
    expect(screen.getByText('Ring 555 0142')).toBeInTheDocument()
  })

  test('mark delivered moves to the next stop and updates the progress and the run', async () => {
    await demo()
    await markDone()
    const card = nextStop()
    expect(within(card).getByRole('heading', { name: '8 Park Lane' })).toBeInTheDocument()
    expect(within(card).queryByRole('heading', { name: '41 Market Street' })).toBeNull()
    expect(within(card).getByText('5 of 11 delivered')).toBeInTheDocument()
    expect(within(card).getByText('Next stop 6')).toBeInTheDocument()
    expect(within(card).getByText('Reception closes at 3:00.')).toBeInTheDocument()

    expect(within(proof()).getByText('Stop 6')).toBeInTheDocument()
    expect(within(proof()).getByText('8 Park Lane, ground floor office')).toBeInTheDocument()
    expect(within(handedTo()).getByRole('button', { name: 'Owen' })).toBeInTheDocument()

    expect(screen.getByText('6 stops left, back at the hub about 3:35')).toBeInTheDocument()
    expect(screen.getByText('5 delivered')).toBeInTheDocument()
    expect(stops()).toHaveLength(7)
    expect(stops()[0]).toHaveTextContent('8 Park Lane')
  })

  test('confirm delivery on the proof screen also finishes the stop', async () => {
    await demo()
    await userEvent.click(screen.getByRole('button', { name: 'Confirm delivery' }))
    expect(within(nextStop()).getByRole('heading', { name: '8 Park Lane' })).toBeInTheDocument()
    expect(within(nextStop()).getByText('5 of 11 delivered')).toBeInTheDocument()
    expect(stops()).toHaveLength(7)
  })

  test('the return stop asks to mark it collected', async () => {
    await demo()
    await markDone(4)
    const card = nextStop()
    expect(within(card).getByRole('heading', { name: '90 Canal Walk' })).toBeInTheDocument()
    expect(within(card).getByRole('button', { name: 'Mark collected' })).toBeInTheDocument()
    expect(within(proof()).getByRole('button', { name: 'Confirm collection' })).toBeEnabled()
    expect(screen.getByText('3 stops left, back at the hub about 3:35')).toBeInTheDocument()
  })

  test('the last stop finishes the run and sends the rider back to the hub', async () => {
    await demo()
    await markDone(7)
    const card = nextStop()
    expect(within(card).getByText('11 of 11 delivered')).toBeInTheDocument()
    expect(within(card).getByRole('heading', { name: 'Back to the hub' })).toBeInTheDocument()
    expect(within(card).getByText('All 11 stops done')).toBeInTheDocument()
    expect(within(card).queryByRole('button', { name: /^Mark/ })).toBeNull()
    expect(within(proof()).getByRole('button', { name: 'Run finished' })).toBeDisabled()
    expect(within(proof()).getByText('No stop open')).toBeInTheDocument()
    expect(screen.getByText('Run finished, head back to the hub')).toBeInTheDocument()
    expect(screen.getByText('11 delivered')).toBeInTheDocument()
    expect(stops()).toHaveLength(1)
    expect(stops()[0]).toHaveTextContent('Back at the hub')
  })

  test('handed to can be switched, and goes back to the recipient on the next stop', async () => {
    await demo()
    await userEvent.click(within(handedTo()).getByRole('button', { name: 'Neighbour' }))
    expect(within(handedTo()).getByRole('button', { name: 'Neighbour' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(handedTo()).getByRole('button', { name: 'Hana' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    expect(within(proof()).getByText('Signed by the neighbour')).toBeInTheDocument()
    await userEvent.click(within(handedTo()).getByRole('button', { name: 'Safe place' }))
    expect(within(proof()).getByText('No signature, photo only')).toBeInTheDocument()

    await markDone()
    expect(within(handedTo()).getByRole('button', { name: 'Owen' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(proof()).getByText('Owen Bright')).toBeInTheDocument()
  })

  test('the before shows the riders group chat and the call log', async () => {
    const { Before } = await dispatchProject.load()
    render(<Before />)
    expect(screen.getAllByText('where is SB-4412??').length).toBeGreaterThan(0)
    expect(screen.getByRole('figure', { name: 'Riders group chat' })).toBeInTheDocument()
    expect(screen.getByRole('figure', { name: 'Dispatch phone, recent calls' })).toBeInTheDocument()
  })
})
