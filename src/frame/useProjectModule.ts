import { useEffect, useState } from 'react'
import type { Project, ProjectModule } from '@/projects/types'

/** Loads a project's folder; null while it loads. */
export function useProjectModule(project: Project | undefined): ProjectModule | null {
  const [loaded, setLoaded] = useState<{ slug: string; module: ProjectModule } | null>(null)

  useEffect(() => {
    if (!project) return
    let live = true
    project.load().then((module) => {
      if (live) setLoaded({ slug: project.slug, module })
    })
    return () => {
      live = false
    }
  }, [project])

  return project && loaded?.slug === project.slug ? loaded.module : null
}
