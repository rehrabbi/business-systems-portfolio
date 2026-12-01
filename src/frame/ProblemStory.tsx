import type { Project } from '@/projects/types'

/** Who the problem hurts, the moment it hurts, and what it costs, in that order. */
export function ProblemStory({ project }: { project: Project }) {
  const parts = [
    { label: 'Who it hurts', text: project.problem.who },
    { label: 'When it hurts', text: project.problem.moment },
    { label: 'What it costs', text: project.problem.cost },
  ]
  return (
    <section aria-label="The problem" className="story">
      <h2 className="story-heading">The problem</h2>
      <dl className="story-list">
        {parts.map((p) => (
          <div key={p.label} className="story-item">
            <dt>{p.label}</dt>
            <dd>{p.text}</dd>
          </div>
        ))}
      </dl>
      <p className="story-fix">
        <span className="story-fix-label">The fix</span> {project.fix}
      </p>
    </section>
  )
}
