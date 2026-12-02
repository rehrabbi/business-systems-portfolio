import { useInView } from 'motion/react'
import { type CSSProperties, useRef } from 'react'
import { Link } from 'react-router'
import { labelFor, projects } from '@/projects/registry'
import type { Project } from '@/projects/types'
import { ContactButton } from './ContactButton'
import { type Side, SplitPage } from './SplitPage'
import { useDocumentTitle } from './useDocumentTitle'
import { useProjectModule } from './useProjectModule'

/**
 * How far down each band's picture is cropped (0 is the top, 1 the bottom), so the part of the
 * before and after that tells the story sits in the band. Pictures not listed sit at 0.28.
 */
const CROP: Partial<Record<string, number>> = { inventory: 0, attendance: 0.12 }

/** The band's picture: the mess on the before side, the system on the after side. */
function BandPicture({ project, side }: { project: Project; side: Side }) {
  const box = useRef<HTMLDivElement>(null)
  const near = useInView(box, { once: true, margin: '400px 0px' })
  const module = useProjectModule(near ? project : undefined)
  const Picture = module ? (side === 'before' ? module.Before : module.After) : null
  return (
    <div
      ref={box}
      className="ol-pic"
      aria-hidden="true"
      inert
      data-brand={project.brand}
      style={{ '--crop': String(CROP[project.slug] ?? 0.28) } as CSSProperties}
    >
      {Picture ? (
        <div className="ol-pic-frame">
          <Picture />
        </div>
      ) : (
        <div className="ol-pic-wait" />
      )}
    </div>
  )
}

function Band({ project, side }: { project: Project; side: Side }) {
  return (
    <li className="ol-band">
      <div className="ol-band-start">
        <p className="ol-client">{project.client}</p>
        <p className="ol-label">{labelFor(project)}</p>
        <h2 className="ol-band-title">
          {/* The whole band is the link: its target covers the band (see .ol-band-link::after). */}
          <Link to={`/p/${project.slug}`} className="ol-band-link">
            {project.title}
          </Link>
        </h2>
      </div>
      <BandPicture project={project} side={side} />
      <div className="ol-band-end">
        <p className="ol-fix">{project.fix}</p>
        <p className="ol-go" aria-hidden="true">
          Open the project
        </p>
      </div>
    </li>
  )
}

function Home({ side }: { side: Side }) {
  const real = projects.filter((p) => p.status === 'real').length
  return (
    <>
      <header className="ol-top">
        <h1 className="ol-name">Business Systems Portfolio</h1>
        <span className="ol-top-actions">
          <Link to="/services" className="ol-link">
            Services
          </Link>
          <Link to="/how-we-work" className="ol-link">
            How we work
          </Link>
          <Link to="/slides" className="ol-link">
            All slides
          </Link>
          <ContactButton />
        </span>
      </header>
      <main>
        <section className="ol-hero" aria-label="Introduction">
          <p className="ol-hero-line">
            <span>Twelve problems that cost businesses time and money every week,</span>{' '}
            <span>and the systems built to end them.</span>
          </p>
          <p className="ol-hero-sub">
            <span>Each one starts with the mess.</span>{' '}
            <span>Drag the line to see what replaced it, then open one and try the system.</span>
          </p>
        </section>
        {projects.length === 0 ? (
          <p className="ol-empty">The first projects are being added.</p>
        ) : (
          <ul className="ol-bands" aria-label="Projects">
            {projects.map((p) => (
              <Band key={p.slug} project={p} side={side} />
            ))}
          </ul>
        )}
        <footer className="ol-foot">
          <p>
            {real} are based on systems built for real companies; {projects.length - real} are
            concept projects.
          </p>
        </footer>
      </main>
    </>
  )
}

export function HomePage() {
  useDocumentTitle('')
  // The line stays over the band pictures, which run from 22% to 78% of the width.
  return <SplitPage min={24} max={76} render={(side) => <Home side={side} />} />
}
