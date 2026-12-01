import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Vitest runs without globals, so Testing Library cannot clean up on its own.
afterEach(() => cleanup())

// jsdom has no IntersectionObserver; Motion's whileInView needs one. Elements count as in view.
class TestIntersectionObserver {
  private readonly callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
  }
  observe(target: Element) {
    this.callback(
      [{ isIntersecting: true, target, intersectionRatio: 1 } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    )
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
globalThis.IntersectionObserver ??=
  TestIntersectionObserver as unknown as typeof IntersectionObserver

// jsdom does not implement scrolling and logs an error for every call; pages scroll to the top on open.
window.scrollTo = () => {}
