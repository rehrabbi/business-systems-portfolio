import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeAll, describe, expect, test, vi } from 'vitest'
import { App } from '@/App'
import { projects } from '@/projects/registry'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

// The home page previews every project, which loads each project's folder lazily. Load them all up
// front so no import is still resolving when the test file ends (Vitest reports that as an error).
beforeAll(() => Promise.all(projects.map((p) => p.load())), 60_000)

const fixture = () => {
  const p = projects.find((x) => x.slug === 'fixture')
  if (!p) throw new Error('fixture project missing in test mode')
  return p
}

describe('home page', () => {
  test('lists every project as a band with its client, title, label and fix', async () => {
    renderAt('/')
    expect(
      screen.getByRole('heading', { level: 1, name: /Business Systems Portfolio/ }),
    ).toBeInTheDocument()
    const bands = screen.getByRole('list', { name: 'Projects' })
    for (const p of projects) {
      const link = within(bands).getByRole('link', { name: new RegExp(p.title) })
      expect(link).toHaveAttribute('href', `/p/${p.slug}`)
      const band = link.closest('li') as HTMLElement
      // The band's picture is a still of the demo, hidden from assistive tech; read the words only.
      const ignore = '.ol-pic *, script, style'
      expect(within(band).getByText(p.client, { ignore })).toBeInTheDocument()
      const label =
        p.status === 'real' ? 'Based on a system built for a real company' : 'Concept project'
      expect(within(band).getByText(label, { ignore })).toBeInTheDocument()
      expect(within(band).getByText(p.fix, { ignore })).toBeInTheDocument()
      expect(band.querySelector('.ol-pic')).toHaveAttribute('aria-hidden', 'true')
    }
  })

  test('one line splits the headline and every band, and moves with the keyboard', async () => {
    renderAt('/')
    const lines = screen.getAllByRole('slider', { name: 'Compare before and after' })
    expect(lines).toHaveLength(1)
    const line = lines[0] as HTMLElement
    expect(line).toHaveAttribute('aria-valuenow', '46')
    line.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(line).toHaveAttribute('aria-valuenow', '48')
    const page = line.closest('.ol') as HTMLElement
    expect(page.style.getPropertyValue('--line')).toBe('48')
    await userEvent.keyboard('{End}')
    expect(Number(line.getAttribute('aria-valuenow'))).toBeLessThan(80)
  })

  test('the dark before copy of the page is only a picture: hidden and inert', () => {
    const { container } = renderAt('/')
    const before = container.querySelector('.ol-before')
    expect(before).toHaveAttribute('aria-hidden', 'true')
    expect(before).toHaveAttribute('inert')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  test('a band loads its pictures only when it comes near the screen', async () => {
    // An observer that never reports anything in view: no tile is near the screen.
    class NeverInView {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    }
    vi.stubGlobal('IntersectionObserver', NeverInView)
    const loads = projects.map((p) => vi.spyOn(p, 'load'))
    try {
      renderAt('/')
      await screen.findByRole('link', { name: new RegExp(fixture().title) })
      for (const load of loads) expect(load).not.toHaveBeenCalled()
      expect(document.querySelectorAll('.ol-pic-wait').length).toBeGreaterThan(0)
    } finally {
      for (const load of loads) load.mockRestore()
      vi.unstubAllGlobals()
    }
  })

  test('has one email contact button and no other contact', () => {
    renderAt('/')
    const email = screen.getByRole('link', { name: 'Email' })
    expect(email).toHaveAttribute('href', 'mailto:bernardojirehrabbi@gmail.com')
    expect(screen.queryByRole('link', { name: /messenger/i })).toBeNull()
  })
})

describe('project page', () => {
  test('shows the before-and-after, then the problem story, then the demo', async () => {
    const p = fixture()
    renderAt(`/p/${p.slug}`)
    const compare = await screen.findByRole('region', { name: 'Before and after' })
    // The after side names the system, from the project's screen slide.
    expect(screen.getByRole('heading', { level: 2, name: 'The main screen' })).toBeInTheDocument()
    const story = screen.getByRole('region', { name: 'The problem' })
    const demo = screen.getByRole('region', { name: 'The fix, working' })
    expect(compare.compareDocumentPosition(story) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(story.compareDocumentPosition(demo) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(within(story).getByText(p.problem.who)).toBeInTheDocument()
    expect(within(story).getByText(p.problem.moment)).toBeInTheDocument()
    expect(within(story).getByText(p.problem.cost)).toBeInTheDocument()
    // The dark before copy repeats the words as a picture; read the real page.
    expect(screen.getByText(p.fix, { ignore: '.ol-before *, script, style' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Try the system' })).toHaveAttribute('href', '#demo')
    expect(screen.getByRole('link', { name: 'Open slides' })).toHaveAttribute(
      'href',
      `/p/${p.slug}/slides/before-after`,
    )
  })

  test('links to the previous and next projects', async () => {
    const i = projects.indexOf(fixture())
    const prev = projects[(i - 1 + projects.length) % projects.length]
    const next = projects[(i + 1) % projects.length]
    renderAt(`/p/${fixture().slug}`)
    await screen.findByRole('region', { name: 'Before and after' })
    expect(screen.getByRole('link', { name: `Previous ${prev?.client}` })).toHaveAttribute(
      'href',
      `/p/${prev?.slug}`,
    )
    expect(screen.getByRole('link', { name: `Next ${next?.client}` })).toHaveAttribute(
      'href',
      `/p/${next?.slug}`,
    )
  })

  test('the compare slider moves with the keyboard', async () => {
    renderAt(`/p/${fixture().slug}`)
    const slider = await screen.findByRole('slider', { name: 'Compare before and after' })
    expect(slider).toHaveAttribute('aria-valuenow', '46')
    slider.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(Number(slider.getAttribute('aria-valuenow'))).toBeGreaterThan(46)
  })

  describe('dragging the compare divider', () => {
    // jsdom has no layout; give the page a 400 px width starting at x = 0. The line is a share of
    // the page's width, and pressing on the compare picture moves it.
    async function compareBox() {
      renderAt(`/p/${fixture().slug}`)
      const slider = await screen.findByRole('slider', { name: 'Compare before and after' })
      const page = slider.closest('.ol') as HTMLElement
      vi.spyOn(page, 'getBoundingClientRect').mockReturnValue({
        left: 0,
        width: 400,
      } as DOMRect)
      const box = screen
        .getByRole('region', { name: 'Before and after' })
        .querySelector('.op-pic') as HTMLElement
      return { slider, box }
    }

    test('a mouse press moves the divider to the pointer', async () => {
      const { slider, box } = await compareBox()
      fireEvent.pointerDown(box, { pointerType: 'mouse', pointerId: 1, clientX: 100 })
      expect(slider).toHaveAttribute('aria-valuenow', '25')
    })

    test('a touch that turns into a page scroll leaves the divider where it was', async () => {
      const { slider, box } = await compareBox()
      fireEvent.pointerDown(box, { pointerType: 'touch', pointerId: 2, clientX: 300 })
      fireEvent.pointerCancel(box, { pointerType: 'touch', pointerId: 2 })
      fireEvent.pointerMove(box, { pointerType: 'touch', pointerId: 2, clientX: 360 })
      expect(slider).toHaveAttribute('aria-valuenow', '46')
    })

    test('a sideways touch drag moves the divider, and a tap moves it too', async () => {
      const { slider, box } = await compareBox()
      fireEvent.pointerDown(box, { pointerType: 'touch', pointerId: 3, clientX: 200 })
      fireEvent.pointerMove(box, { pointerType: 'touch', pointerId: 3, clientX: 300 })
      expect(slider).toHaveAttribute('aria-valuenow', '75')
      fireEvent.pointerUp(box, { pointerType: 'touch', pointerId: 3, clientX: 300 })
      fireEvent.pointerDown(box, { pointerType: 'touch', pointerId: 4, clientX: 120 })
      fireEvent.pointerUp(box, { pointerType: 'touch', pointerId: 4, clientX: 120 })
      expect(slider).toHaveAttribute('aria-valuenow', '30')
      // The line stays over the picture.
      fireEvent.pointerDown(box, { pointerType: 'mouse', pointerId: 5, clientX: 4 })
      expect(Number(slider.getAttribute('aria-valuenow'))).toBeGreaterThan(15)
    })
  })

  describe('full size demo', () => {
    test('opens the same demo full size, keeping what was done in it', async () => {
      renderAt(`/p/${fixture().slug}`)
      await userEvent.click(await screen.findByRole('button', { name: 'Add one' }))
      await userEvent.click(screen.getByRole('button', { name: 'Open full size' }))
      const full = screen.getByRole('dialog', { name: 'Full size demo' })
      expect(full).toHaveAttribute('aria-modal', 'true')
      expect(within(full).getByText('Count 1')).toBeInTheDocument()
      expect(within(full).getByRole('button', { name: 'Close full size' })).toHaveFocus()
      await userEvent.click(within(full).getByRole('button', { name: 'Add one' }))
      expect(within(full).getByText('Count 2')).toBeInTheDocument()
    })

    test('the rest of the page cannot be reached while it is open', async () => {
      renderAt(`/p/${fixture().slug}`)
      await userEvent.click(await screen.findByRole('button', { name: 'Open full size' }))
      expect(screen.getByRole('link', { name: 'All projects' }).closest('[inert]')).not.toBeNull()
      expect(
        screen.getByRole('slider', { name: 'Compare before and after' }).closest('[inert]'),
      ).not.toBeNull()
    })

    test('Escape or Close returns to the page with the demo as it was', async () => {
      renderAt(`/p/${fixture().slug}`)
      await userEvent.click(await screen.findByRole('button', { name: 'Open full size' }))
      await userEvent.click(screen.getByRole('button', { name: 'Add one' }))
      await userEvent.keyboard('{Escape}')
      expect(screen.queryByRole('dialog')).toBeNull()
      expect(screen.getByText('Count 1')).toBeInTheDocument()
      const open = screen.getByRole('button', { name: 'Open full size' })
      expect(open).toHaveFocus()
      await userEvent.click(open)
      await userEvent.click(screen.getByRole('button', { name: 'Close full size' }))
      expect(screen.queryByRole('dialog')).toBeNull()
      expect(screen.getByRole('link', { name: 'All projects' }).closest('[inert]')).toBeNull()
    })
  })

  test('leaving a project and coming back starts the demo fresh', async () => {
    renderAt(`/p/${fixture().slug}`)
    const add = await screen.findByRole('button', { name: 'Add one' })
    await userEvent.click(add)
    expect(screen.getByText('Count 1')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: 'All projects' }))
    await userEvent.click(await screen.findByRole('link', { name: new RegExp(fixture().title) }))
    expect(await screen.findByText('Count 0')).toBeInTheDocument()
  })

  test('opening a project from the gallery starts at the top of the page', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    renderAt('/')
    scrollTo.mockClear()
    await userEvent.click(await screen.findByRole('link', { name: new RegExp(fixture().title) }))
    await screen.findByRole('region', { name: 'Before and after' })
    expect(scrollTo).toHaveBeenCalledWith(0, 0)
    scrollTo.mockRestore()
  })

  test('a project that fails to load says so and offers a reload', async () => {
    const load = vi.spyOn(fixture(), 'load').mockRejectedValue(new Error('chunk missing'))
    try {
      renderAt(`/p/${fixture().slug}`)
      expect(await screen.findByRole('alert')).toHaveTextContent('This project did not load.')
      expect(screen.getByRole('button', { name: 'Reload the page' })).toBeInTheDocument()
    } finally {
      load.mockRestore()
    }
  })

  test('a slide whose project fails to load says so too', async () => {
    const load = vi.spyOn(fixture(), 'load').mockRejectedValue(new Error('chunk missing'))
    try {
      renderAt(`/p/${fixture().slug}/slides/screen`)
      expect(await screen.findByRole('alert')).toHaveTextContent('This project did not load.')
    } finally {
      load.mockRestore()
    }
  })

  test('every project page has one main heading, the project title', async () => {
    for (const p of projects) {
      const { unmount } = renderAt(`/p/${p.slug}`)
      await screen.findByRole('region', { name: 'The fix, working' })
      const h1s = screen.getAllByRole('heading', { level: 1 })
      expect(
        h1s.map((h) => h.textContent),
        p.slug,
      ).toEqual([p.title])
      unmount()
    }
  }, 30_000)

  test('an unknown project shows the not-found page', () => {
    renderAt('/p/missing')
    expect(screen.getByRole('heading', { name: 'Project not found' })).toBeInTheDocument()
  })
})

describe('page titles', () => {
  test('every page names itself in the browser tab', async () => {
    const p = fixture()
    const site = 'Business Systems Portfolio'
    const { unmount } = renderAt('/')
    await waitFor(() => expect(document.title).toBe(site))
    unmount()
    const page = renderAt(`/p/${p.slug}`)
    await waitFor(() => expect(document.title).toBe(`${p.client}: ${p.title} | ${site}`))
    page.unmount()
    const slide = renderAt(`/p/${p.slug}/slides/screen`)
    await waitFor(() =>
      expect(document.title).toBe(`The main screen, ${p.client} slides | ${site}`),
    )
    slide.unmount()
    renderAt('/p/missing')
    await waitFor(() => expect(document.title).toBe(`Project not found | ${site}`))
  })
})

describe('slides', () => {
  test('a slide is a still picture: nothing inside it can be reached', async () => {
    renderAt(`/p/${fixture().slug}/slides/screen`)
    const inside = await screen.findByText('Inside the slide')
    expect(inside.closest('[inert]')).not.toBeNull()
    expect(screen.getByRole('link', { name: 'Previous slide' }).closest('[inert]')).toBeNull()
  })

  test('arrow keys change slide, but not while typing in a field', async () => {
    renderAt(`/p/${fixture().slug}/slides/before-after`)
    const count = () => document.querySelector('.slides-count')?.textContent
    await waitFor(() => expect(count()).toBe('Before and after, 1 of 2'))
    const field = document.createElement('input')
    document.body.append(field)
    field.focus()
    fireEvent.keyDown(field, { key: 'ArrowRight' })
    expect(count()).toBe('Before and after, 1 of 2')
    field.remove()
    fireEvent.keyDown(document.body, { key: 'ArrowRight' })
    await waitFor(() => expect(count()).toBe('The main screen, 2 of 2'))
  })

  test('a slide is not ready until fonts that started loading late have loaded', async () => {
    let release = () => {}
    const late = new Promise<void>((resolve) => {
      release = resolve
    })
    // Fonts are loaded when the slide mounts; then a font the slide uses starts loading.
    let loading = false
    Object.defineProperty(document, 'fonts', {
      configurable: true,
      get: () => ({ ready: loading ? late : Promise.resolve() }),
    })
    try {
      renderAt(`/p/${fixture().slug}/slides/before-after`)
      const stage = await screen.findByTestId('slide-stage')
      loading = true
      // Past the settle time: without the second fonts check the slide would be marked ready here.
      await act(() => new Promise((r) => setTimeout(r, 1800)))
      expect(stage).toHaveAttribute('data-slide-ready', 'false')
      act(() => release())
      await waitFor(() => expect(stage).toHaveAttribute('data-slide-ready', 'true'))
    } finally {
      Reflect.deleteProperty(document, 'fonts')
    }
  }, 10_000)

  test('a slide renders inside a 1920 by 1080 stage with next and previous', async () => {
    const p = fixture()
    renderAt(`/p/${p.slug}/slides/before-after`)
    const stage = await screen.findByTestId('slide-stage')
    expect(stage).toHaveStyle({ width: '1920px', height: '1080px' })
    expect(screen.getByRole('link', { name: 'Next slide' })).toHaveAttribute(
      'href',
      `/p/${p.slug}/slides/screen`,
    )
  })
})

describe('services and how we work', () => {
  test('the home page links to services and to how we work', () => {
    renderAt('/')
    // The before copy is hidden from assistive tech, so each link is found once.
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services')
    expect(screen.getByRole('link', { name: 'How we work' })).toHaveAttribute(
      'href',
      '/how-we-work',
    )
  })

  test('services lists each service with what you get, rounds, support and timeline', () => {
    renderAt('/services')
    expect(screen.getByRole('heading', { level: 1, name: 'Services' })).toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'Our services' })
    for (const name of [
      'Websites',
      'Online stores',
      'Business systems',
      'Automations and AI helpers',
      'Care plans',
    ]) {
      const item = within(list)
        .getByRole('heading', { level: 2, name })
        .closest('li') as HTMLElement
      expect(within(item).getAllByRole('listitem').length, name).toBeGreaterThan(1)
    }
    const websites = within(list)
      .getByRole('heading', { level: 2, name: 'Websites' })
      .closest('li') as HTMLElement
    expect(websites).toHaveTextContent(/2 rounds of changes/)
    expect(websites).toHaveTextContent(/30 days of free support/)
    expect(websites).toHaveTextContent(/2 weeks \(Starter\) or 4 weeks \(Business\)/)
    expect(screen.getByRole('heading', { level: 2, name: 'Every project includes' })).toBeVisible()
    expect(screen.getByRole('heading', { level: 2, name: 'How payment works' })).toBeVisible()
    expect(screen.getByRole('heading', { level: 2, name: 'Not included' })).toBeVisible()
    expect(screen.getByRole('link', { name: /how we work/i })).toHaveAttribute(
      'href',
      '/how-we-work',
    )
  })

  test('services shows no prices; the price comes in a written proposal', () => {
    renderAt('/services')
    const text = document.body.textContent ?? ''
    expect(text).not.toMatch(/₱|\$\s?\d|US dollars|pesos/)
    expect(text).not.toMatch(/starting price|from ₱|from \$/i)
    expect(screen.getAllByText(/written proposal/).length).toBeGreaterThan(0)
  })

  test('services offers only our own builds and Shopify, with no other platforms named', () => {
    renderAt('/services')
    const text = screen.getByRole('list', { name: 'Our services' }).textContent ?? ''
    expect(text).toMatch(/built by us/i)
    expect(text).toMatch(/Shopify/)
    expect(text).not.toMatch(/Squarespace|WordPress|WooCommerce/)
  })

  test('the old pricing address opens the services page', async () => {
    renderAt('/pricing')
    expect(await screen.findByRole('heading', { level: 1, name: 'Services' })).toBeInTheDocument()
  })

  test('services and how we work show no email address', () => {
    for (const path of ['/services', '/how-we-work']) {
      const { container, unmount } = renderAt(path)
      expect(container.querySelector('a[href^="mailto:"]'), path).toBeNull()
      expect(container.textContent, path).not.toMatch(/@/)
      unmount()
    }
  })

  test('how we work lists the ten steps in order', () => {
    renderAt('/how-we-work')
    expect(screen.getByRole('heading', { level: 1, name: 'How we work' })).toBeInTheDocument()
    const steps = within(screen.getByRole('list', { name: 'The steps' })).getAllByRole('listitem')
    expect(steps).toHaveLength(10)
    expect(steps[0]).toHaveTextContent(/Discovery call/)
    expect(steps[7]).toHaveTextContent(/Launch/)
    expect(steps[9]).toHaveTextContent(/Support and care/)
    expect(screen.getByRole('link', { name: /services/i })).toHaveAttribute('href', '/services')
  })

  test('no price is given on the first call; it follows in a written proposal', () => {
    const { unmount } = renderAt('/how-we-work')
    const steps = within(screen.getByRole('list', { name: 'The steps' })).getAllByRole('listitem')
    expect(steps[1]).toHaveTextContent(/^Review/)
    expect(steps[1]).toHaveTextContent(/We don't give a price on the call/)
    expect(steps[2]).toHaveTextContent(/fixed price in writing/)
    expect(document.body.textContent).not.toMatch(/priced from the call/)
    unmount()
    renderAt('/services')
    expect(document.body.textContent).not.toMatch(/after a first call/)
  })

  test('both pages name themselves in the browser tab', async () => {
    renderAt('/services')
    await waitFor(() => expect(document.title).toBe('Services | Business Systems Portfolio'))
    renderAt('/how-we-work')
    await waitFor(() => expect(document.title).toBe('How we work | Business Systems Portfolio'))
  })
})
