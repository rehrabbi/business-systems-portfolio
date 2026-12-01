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
  test('lists every project with its client, title and label', async () => {
    renderAt('/')
    expect(
      screen.getByRole('heading', { level: 1, name: /Business Systems Portfolio/ }),
    ).toBeInTheDocument()
    // The tile's preview is a picture of the demo (hidden from assistive tech); read the caption only.
    const ignore = '.tile-preview *, script, style'
    for (const p of projects) {
      const link = await screen.findByRole('link', { name: new RegExp(p.title) })
      expect(link).toHaveAttribute('href', `/p/${p.slug}`)
      expect(within(link).getByText(p.client, { ignore })).toBeInTheDocument()
      expect(within(link).getByText(p.title, { ignore })).toBeInTheDocument()
      const label =
        p.status === 'real' ? 'Based on a system built for a real company' : 'Concept project'
      expect(within(link).getByText(label, { ignore })).toBeInTheDocument()
    }
  })

  test('a tile loads its preview only when it comes near the screen', async () => {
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
    const story = screen.getByRole('region', { name: 'The problem' })
    const demo = screen.getByRole('region', { name: 'The fix, working' })
    expect(compare.compareDocumentPosition(story) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(story.compareDocumentPosition(demo) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(within(story).getByText(p.problem.who)).toBeInTheDocument()
    expect(within(story).getByText(p.problem.moment)).toBeInTheDocument()
    expect(within(story).getByText(p.problem.cost)).toBeInTheDocument()
  })

  test('the compare slider moves with the keyboard', async () => {
    renderAt(`/p/${fixture().slug}`)
    const slider = await screen.findByRole('slider', { name: 'Compare before and after' })
    expect(slider).toHaveAttribute('aria-valuenow', '50')
    slider.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(Number(slider.getAttribute('aria-valuenow'))).toBeGreaterThan(50)
  })

  describe('dragging the compare divider', () => {
    // jsdom has no layout; give the compare box a 400 px width starting at x = 0.
    async function compareBox() {
      renderAt(`/p/${fixture().slug}`)
      const slider = await screen.findByRole('slider', { name: 'Compare before and after' })
      const box = slider.parentElement as HTMLElement
      vi.spyOn(box, 'getBoundingClientRect').mockReturnValue({
        left: 0,
        width: 400,
      } as DOMRect)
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
      expect(slider).toHaveAttribute('aria-valuenow', '50')
    })

    test('a sideways touch drag moves the divider, and a tap moves it too', async () => {
      const { slider, box } = await compareBox()
      fireEvent.pointerDown(box, { pointerType: 'touch', pointerId: 3, clientX: 200 })
      fireEvent.pointerMove(box, { pointerType: 'touch', pointerId: 3, clientX: 300 })
      expect(slider).toHaveAttribute('aria-valuenow', '75')
      fireEvent.pointerUp(box, { pointerType: 'touch', pointerId: 3, clientX: 300 })
      fireEvent.pointerDown(box, { pointerType: 'touch', pointerId: 4, clientX: 40 })
      fireEvent.pointerUp(box, { pointerType: 'touch', pointerId: 4, clientX: 40 })
      expect(slider).toHaveAttribute('aria-valuenow', '10')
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
