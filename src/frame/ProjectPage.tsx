import { ArrowLeft } from '@phosphor-icons/react/dist/csr/ArrowLeft'
import { ArrowsOut } from '@phosphor-icons/react/dist/csr/ArrowsOut'
import { PresentationChart } from '@phosphor-icons/react/dist/csr/PresentationChart'
import { X } from '@phosphor-icons/react/dist/csr/X'
import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { labelFor, projectBySlug } from '@/projects/registry'
import { BeforeAfter } from './BeforeAfter'
import { ContactButton } from './ContactButton'
import { LoadFailed } from './LoadFailed'
import { NotFound } from './NotFound'
import { ProblemStory } from './ProblemStory'
import { useDocumentTitle } from './useDocumentTitle'
import { useProjectLoad } from './useProjectModule'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projectBySlug(slug)
  const { module, failed } = useProjectLoad(project)
  useDocumentTitle(project ? `${project.client}: ${project.title}` : null)
  const [full, setFull] = useState(false)
  const openButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const wasFull = useRef(false)

  // Full size: the page behind is inert and does not scroll, Escape closes, and focus moves to the
  // close button and back to the open button afterwards.
  useEffect(() => {
    if (!full) {
      if (wasFull.current) openButton.current?.focus()
      wasFull.current = false
      return
    }
    wasFull.current = true
    closeButton.current?.focus()
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFull(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [full])

  if (!project) return <NotFound />

  return (
    <div className="frame" style={{ '--accent': project.accent } as React.CSSProperties}>
      <header className="frame-bar" inert={full}>
        <Link to="/" className="frame-back">
          <ArrowLeft size={18} weight="bold" aria-hidden="true" />
          All projects
        </Link>
        <ContactButton />
      </header>
      <main className="project">
        <div className="project-head" inert={full}>
          <p className="project-client">{project.client}</p>
          <h1 className="project-title">{project.title}</h1>
          <p className="project-label">{labelFor(project)}</p>
        </div>
        {module ? (
          <>
            <div inert={full}>
              <BeforeAfter Before={module.Before} After={module.After} accent={project.accent} />
              <ProblemStory project={project} />
            </div>
            <section aria-label="The fix, working" className="demo">
              <div className="demo-head" inert={full}>
                <h2 className="demo-heading">Try it</h2>
                <span className="demo-actions">
                  {/* Shown on narrow screens, where the scaled demo is too small to use. */}
                  <button
                    ref={openButton}
                    type="button"
                    className="frame-button demo-open"
                    onClick={() => setFull(true)}
                  >
                    <ArrowsOut size={18} weight="bold" aria-hidden="true" />
                    Open full size
                  </button>
                  <Link
                    to={`/p/${project.slug}/slides/${module.slides[0]?.id ?? ''}`}
                    className="frame-button"
                  >
                    <PresentationChart size={18} weight="bold" aria-hidden="true" />
                    Open slides
                  </Link>
                </span>
              </div>
              {/* The same demo element in both views, so opening full size keeps its state. */}
              {/* biome-ignore lint/a11y/useAriaPropsSupportedByRole: aria-modal is set only with role dialog */}
              <div
                className={full ? 'demo-view demo-full' : 'demo-view'}
                role={full ? 'dialog' : undefined}
                aria-modal={full ? true : undefined}
                aria-label={full ? 'Full size demo' : undefined}
              >
                {full ? (
                  <button
                    ref={closeButton}
                    type="button"
                    className="frame-button demo-close"
                    onClick={() => setFull(false)}
                  >
                    <X size={18} weight="bold" aria-hidden="true" />
                    Close full size
                  </button>
                ) : null}
                {/* Keyed by slug: every visit mounts the demo again, from its seed data. */}
                <div className="demo-stage" data-brand={project.brand} key={project.slug}>
                  <module.Demo />
                </div>
              </div>
            </section>
          </>
        ) : failed ? (
          <LoadFailed />
        ) : (
          <div className="project-wait" aria-busy="true" />
        )}
      </main>
    </div>
  )
}
