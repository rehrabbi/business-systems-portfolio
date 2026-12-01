import { Link } from 'react-router'
import { projects } from '@/projects/registry'
import type { Project } from '@/projects/types'
import { ContactButton } from './ContactButton'
import { useDocumentTitle } from './useDocumentTitle'
import { useProjectModule } from './useProjectModule'

function ProjectSlides({ project }: { project: Project }) {
  const module = useProjectModule(project)
  return (
    <li className="all-slides-project">
      <h2>
        {project.client}
        <span className="all-slides-title">{project.title}</span>
      </h2>
      {module ? (
        <ul className="all-slides-list">
          {module.slides.map((s) => (
            <li key={s.id}>
              <Link
                to={`/p/${project.slug}/slides/${s.id}`}
                className="frame-button"
                data-slide={`${project.number}-${project.slug}-${s.id}`}
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p aria-busy="true" className="all-slides-wait">
          Loading slides
        </p>
      )}
    </li>
  )
}

/**
 * Every slide of every project in one place. The slide exporter reads the links here
 * (`data-slide`), so it always matches what the site actually has.
 */
export function AllSlidesPage() {
  useDocumentTitle('All slides')
  return (
    <div className="frame">
      <header className="frame-bar">
        <Link to="/" className="frame-back">
          All projects
        </Link>
        <ContactButton />
      </header>
      <main>
        <h1 className="all-slides-heading">All slides</h1>
        <ul className="all-slides" data-projects={projects.length}>
          {projects.map((p) => (
            <ProjectSlides key={p.slug} project={p} />
          ))}
        </ul>
      </main>
    </div>
  )
}
