import { ArrowsOut } from '@phosphor-icons/react/dist/csr/ArrowsOut'
import { PresentationChart } from '@phosphor-icons/react/dist/csr/PresentationChart'
import { X } from '@phosphor-icons/react/dist/csr/X'
import { type PointerEvent, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { labelFor, projectBySlug, projects } from '@/projects/registry'
import type { Project, ProjectModule } from '@/projects/types'
import { ContactButton } from './ContactButton'
import { LoadFailed } from './LoadFailed'
import { NotFound } from './NotFound'
import { ProblemStory } from './ProblemStory'
import { type Side, SplitPage, useSplit } from './SplitPage'
import { useDocumentTitle } from './useDocumentTitle'
import { useProjectLoad } from './useProjectModule'

/** The compare picture: pressing on it moves the page's line there. */
function ComparePicture({
  module,
  side,
  brand,
}: {
  module: ProjectModule
  side: Side
  brand: string
}) {
  const { moveTo } = useSplit()
  const dragging = useRef(false)
  const Picture = side === 'before' ? module.Before : module.After
  return (
    <div
      className="op-pic"
      data-brand={brand}
      onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
        dragging.current = true
        // A mouse press moves the line at once. A finger may be starting a page scroll, so a touch
        // only moves the line once it drags sideways (the browser keeps vertical swipes and
        // cancels the pointer) or lifts as a tap.
        if (e.pointerType === 'mouse') {
          e.currentTarget.setPointerCapture?.(e.pointerId)
          moveTo(e.clientX)
        }
      }}
      onPointerMove={(e) => {
        if (dragging.current) moveTo(e.clientX)
      }}
      onPointerUp={(e) => {
        if (dragging.current && e.pointerType !== 'mouse') moveTo(e.clientX)
        dragging.current = false
      }}
      onPointerCancel={() => {
        dragging.current = false
      }}
      onLostPointerCapture={() => {
        dragging.current = false
      }}
    >
      <div className="op-pic-frame" aria-hidden="true" inert>
        <Picture />
      </div>
    </div>
  )
}

function TopBar() {
  return (
    <header className="ol-top">
      <Link to="/" className="ol-name">
        Business Systems Portfolio
      </Link>
      <span className="ol-top-actions">
        <Link to="/" className="ol-link">
          All projects
        </Link>
        <ContactButton />
      </span>
    </header>
  )
}

function Neighbours({ project }: { project: Project }) {
  const i = projects.indexOf(project)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  if (!prev || !next || projects.length < 2) return null
  return (
    <nav className="op-next" aria-label="More projects">
      <Link to={`/p/${prev.slug}`}>
        <span className="op-next-dir">Previous</span> {prev.client}
      </Link>
      <Link to={`/p/${next.slug}`}>
        <span className="op-next-dir">Next</span> {next.client}
      </Link>
    </nav>
  )
}

function ProjectSplit({
  project,
  module,
  side,
}: {
  project: Project
  module: ProjectModule
  side: Side
}) {
  return (
    <>
      <TopBar />
      <main className="op">
        <div className="op-head">
          <div className="op-head-before">
            <p className="op-meta">
              <b>{project.client}</b> <span>{labelFor(project)}</span>
            </p>
            <h1 className="project-title">{project.title}</h1>
          </div>
          <div className="op-head-after">
            <p className="op-meta">The system</p>
            <h2 className="op-system">{module.slides[1]?.title ?? module.slides[0]?.title}</h2>
          </div>
        </div>
        <section className="op-cmp" aria-label="Before and after">
          <p className="op-hint">Drag the line, or press on the picture, to compare.</p>
          <ComparePicture module={module} side={side} brand={project.brand} />
          <div className="op-actions">
            <a href="#demo" className="ol-button">
              Try the system
            </a>
            <Link
              to={`/p/${project.slug}/slides/${module.slides[0]?.id ?? ''}`}
              className="ol-button ol-button-ghost"
            >
              <PresentationChart size={18} weight="bold" aria-hidden="true" />
              Open slides
            </Link>
          </div>
        </section>
        <div className="op-story">
          <ProblemStory project={project} />
          <div className="op-fix">
            <p className="op-fix-label">The fix</p>
            <p className="op-fix-text">{project.fix}</p>
            <Neighbours project={project} />
          </div>
        </div>
      </main>
    </>
  )
}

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

  if (!module) {
    return (
      <div className="ol-plain">
        <TopBar />
        <main className="op-wait-page">
          {failed ? <LoadFailed /> : <div className="project-wait" aria-busy="true" />}
        </main>
      </div>
    )
  }

  return (
    <div style={{ '--accent': project.accent } as React.CSSProperties}>
      <div inert={full}>
        {/* The line stays over the compare picture, which runs from 19% to 77% of the width. */}
        <SplitPage
          min={21}
          max={75}
          render={(side) => <ProjectSplit project={project} module={module} side={side} />}
        />
      </div>
      <section aria-label="The fix, working" className="demo" id="demo">
        <div className="demo-head" inert={full}>
          <h2 className="demo-heading">Try the system</h2>
          {/* Shown on narrow screens, where the scaled demo is too small to use. */}
          <button
            ref={openButton}
            type="button"
            className="ol-button demo-open"
            onClick={() => setFull(true)}
          >
            <ArrowsOut size={18} weight="bold" aria-hidden="true" />
            Open full size
          </button>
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
              className="ol-button demo-close"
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
    </div>
  )
}
