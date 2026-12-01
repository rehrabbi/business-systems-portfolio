import { useEffect } from 'react'

export const SITE_NAME = 'Business Systems Portfolio'

/**
 * Names the page in the browser tab as "<title> | Business Systems Portfolio". An empty title gives
 * the site name alone; null leaves the title to another component (a not-found page inside it).
 */
export function useDocumentTitle(title: string | null) {
  useEffect(() => {
    if (title === null) return
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  }, [title])
}
