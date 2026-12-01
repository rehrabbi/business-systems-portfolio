import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { labelFor, projects } from '@/projects/registry'
import type { Project } from '@/projects/types'
import { ContactButton } from './ContactButton'
import { SlideStage } from './SlideStage'
import { useDocumentTitle } from './useDocumentTitle'
import { useProjectModule } from './useProjectModule'

/** A tile's live preview, loaded only once the tile comes near the screen. */
function Preview({ project }: { project: Project }) {
  const box = useRef<HTMLDivElement>(null)
  const near = useInView(box, { once: true, margin: '400px 0px' })
  const module = useProjectModule(near ? project : undefined)
  const first = module?.slides[0]
  return (
    <div ref={box} className="tile-preview" aria-hidden="true" inert data-brand={project.brand}>
      {first ? <SlideStage>{first.render()}</SlideStage> : <div className="tile-preview-wait" />}
    </div>
  )
}

function Tile({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.li
      className={`tile tile-${index % 4}`}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/p/${project.slug}`}
        className="tile-link"
        style={{ '--accent': project.accent } as React.CSSProperties}
      >
        <Preview project={project} />
        <span className="tile-meta">
          <span className="tile-client">{project.client}</span>
          <span className="tile-title">{project.title}</span>
          <span className="tile-label">{labelFor(project)}</span>
        </span>
      </Link>
    </motion.li>
  )
}

export function HomePage() {
  useDocumentTitle('')
  return (
    <div className="frame">
      <header className="frame-bar">
        <h1 className="wordmark">Business Systems Portfolio</h1>
        <span className="frame-bar-actions">
          <Link to="/slides" className="frame-back">
            All slides
          </Link>
          <ContactButton />
        </span>
      </header>
      <main>
        <section className="hero" aria-label="Introduction">
          <p className="hero-line">
            Twelve problems that cost businesses time and money every week, and the systems built to
            end them.
          </p>
          <p className="hero-sub">
            Each one starts with the mess. Drag the divider to see what replaced it, then try the
            system yourself.
          </p>
        </section>
        {projects.length === 0 ? (
          <p className="empty">The first projects are being added.</p>
        ) : (
          <ul className="gallery" aria-label="Projects">
            {projects.map((p, i) => (
              <Tile key={p.slug} project={p} index={i} />
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
