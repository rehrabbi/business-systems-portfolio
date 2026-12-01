import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/**
 * Opening a new page starts it at the top. Back and forward (POP) are left alone so the browser
 * can return the visitor to where they were on the gallery.
 */
export function useScrollToTop() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  // biome-ignore lint/correctness/useExhaustiveDependencies: a change of page is the trigger
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])
}
