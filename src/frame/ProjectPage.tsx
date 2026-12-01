import { ArrowLeft } from '@phosphor-icons/react/dist/csr/ArrowLeft'
import { PresentationChart } from '@phosphor-icons/react/dist/csr/PresentationChart'
import { Link, useParams } from 'react-router'
import { labelFor, projectBySlug } from '@/projects/registry'
import { BeforeAfter } from './BeforeAfter'
import { ContactButton } from './ContactButton'
import { NotFound } from './NotFound'
import { ProblemStory } from './ProblemStory'
import { useProjectModule } from './useProjectModule'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projectBySlug(slug)
  const module = useProjectModule(project)
  if (!project) return <NotFound />

  return (
    <div className="frame" style={{ '--accent': project.accent } as React.CSSProperties}>
      <header className="frame-bar">
        <Link to="/" className="frame-back">
          <ArrowLeft size={18} weight="bold" aria-hidden="true" />
          All projects
        </Link>
        <ContactButton />
      </header>
      <main className="project">
        <div className="project-head">
          <p className="project-client">{project.client}</p>
          <h1 className="project-title">{project.title}</h1>
          <p className="project-label">{labelFor(project)}</p>
        </div>
        {module ? (
          <>
            <BeforeAfter Before={module.Before} After={module.After} accent={project.accent} />
            <ProblemStory project={project} />
            <section aria-label="The fix, working" className="demo">
              <div className="demo-head">
                <h2 className="demo-heading">Try it</h2>
                <Link
                  to={`/p/${project.slug}/slides/${module.slides[0]?.id ?? ''}`}
                  className="frame-button"
                >
                  <PresentationChart size={18} weight="bold" aria-hidden="true" />
                  Open slides
                </Link>
              </div>
              {/* Keyed by slug: every visit mounts the demo again, from its seed data. */}
              <div className="demo-stage" data-brand={project.brand} key={project.slug}>
                <module.Demo />
              </div>
            </section>
          </>
        ) : (
          <div className="project-wait" aria-busy="true" />
        )}
      </main>
    </div>
  )
}
