import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { projectBySlug } from '@/projects/registry'
import { LoadFailed } from './LoadFailed'
import { NotFound } from './NotFound'
import { SlideStage } from './SlideStage'
import { useDocumentTitle } from './useDocumentTitle'
import { useProjectLoad } from './useProjectModule'

const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))

/**
 * One slide at a time, scaled to fit the window. Arrow keys move between slides. The exporter
 * opens the same address with `?export` to drop the controls and fill a 1920 x 1080 window.
 */
export function SlidesPage() {
  const { slug, id } = useParams()
  const navigate = useNavigate()
  const project = projectBySlug(slug)
  const { module, failed } = useProjectLoad(project)
  const exporting = typeof window !== 'undefined' && window.location.search.includes('export')

  const slides = module?.slides ?? []
  const index = slides.findIndex((s) => s.id === id)
  const prev = index > 0 ? slides[index - 1] : undefined
  const next = index >= 0 && index < slides.length - 1 ? slides[index + 1] : undefined
  const current = slides[index]
  useDocumentTitle(project && current ? `${current.title}, ${project.client} slides` : null)

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      // Arrow keys belong to a field being typed in, and to shortcuts with a modifier.
      if (typing(e.target) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key === 'ArrowRight' && next) navigate(`/p/${project.slug}/slides/${next.id}`)
      if (e.key === 'ArrowLeft' && prev) navigate(`/p/${project.slug}/slides/${prev.id}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, prev, next, navigate])

  if (!project) return <NotFound />
  if (!module) {
    return failed ? (
      <div className="slides">
        <LoadFailed />
      </div>
    ) : (
      <div className="slides" aria-busy="true" />
    )
  }
  const slide = slides[index]
  if (!slide) return <NotFound />

  return (
    <div className={`slides ${exporting ? 'slides-export' : ''}`}>
      {!exporting && (
        <nav className="slides-bar" aria-label="Slides">
          <Link to={`/p/${project.slug}`} className="frame-back">
            Back to {project.client}
          </Link>
          <span className="slides-count">
            {slide.title}, {index + 1} of {slides.length}
          </span>
          <span className="slides-nav">
            {prev ? (
              <Link to={`/p/${project.slug}/slides/${prev.id}`} className="frame-button">
                Previous slide
              </Link>
            ) : null}
            {next ? (
              <Link to={`/p/${project.slug}/slides/${next.id}`} className="frame-button">
                Next slide
              </Link>
            ) : null}
          </span>
        </nav>
      )}
      <div className="slides-area" data-brand={project.brand}>
        <SlideStage key={slide.id}>{slide.render()}</SlideStage>
      </div>
    </div>
  )
}
