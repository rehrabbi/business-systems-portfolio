import { useState } from 'react'
import type { Project, ProjectModule } from '../types'

/**
 * A plain stand-in project used only by the tests (unit tests, and the browser tests' build with
 * VITE_FIXTURE=1). It is never part of the production site.
 */
function Before() {
  return <p>The old way</p>
}

function After() {
  return <p>The new way</p>
}

function Demo() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count {count}</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Add one
      </button>
    </div>
  )
}

const module: ProjectModule = {
  Before,
  After,
  Demo,
  slides: [
    { id: 'before-after', title: 'Before and after', render: () => <p>Before and after</p> },
    {
      id: 'screen',
      title: 'The main screen',
      render: () => (
        <div>
          <p>The main screen</p>
          <button type="button">Inside the slide</button>
        </div>
      ),
    },
  ],
}

export const fixtureProject: Project = {
  number: 0,
  slug: 'fixture',
  title: 'A test problem',
  client: 'Test Client',
  status: 'concept',
  problem: {
    who: 'The test team',
    moment: 'When the test runs',
    cost: 'A failed check',
  },
  fix: 'A test system.',
  brand: 'fixture',
  accent: '#7fa6c9',
  load: async () => module,
}
