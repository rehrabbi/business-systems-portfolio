import { useEffect, useState } from 'react'
import type { Project, ProjectModule } from '@/projects/types'

type Loaded = { slug: string; module: ProjectModule } | { slug: string; failed: true }

/**
 * Loads a project's folder. `module` is null while it loads; `failed` turns true if the download
 * fails, for example when a tab left open across a new release asks for a file that is gone.
 */
export function useProjectLoad(project: Project | undefined): {
  module: ProjectModule | null
  failed: boolean
} {
  const [loaded, setLoaded] = useState<Loaded | null>(null)

  useEffect(() => {
    if (!project) return
    let live = true
    project.load().then(
      (module) => {
        if (live) setLoaded({ slug: project.slug, module })
      },
      () => {
        if (live) setLoaded({ slug: project.slug, failed: true })
      },
    )
    return () => {
      live = false
    }
  }, [project])

  const mine = project && loaded?.slug === project.slug ? loaded : null
  return {
    module: mine && 'module' in mine ? mine.module : null,
    failed: Boolean(mine && 'failed' in mine),
  }
}

/** Loads a project's folder; null while it loads (or if it could not be loaded). */
export function useProjectModule(project: Project | undefined): ProjectModule | null {
  return useProjectLoad(project).module
}
