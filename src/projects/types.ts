import type { ComponentType, ReactNode } from 'react'

export type ProjectStatus = 'real' | 'concept'

/** One 1920 x 1080 view for a presentation slide. */
export interface Slide {
  id: string
  title: string
  render: () => ReactNode
}

/** What a project folder provides, loaded only when it is shown. */
export interface ProjectModule {
  /** The mess the system replaces: a spreadsheet, a group chat, a notebook. */
  Before: ComponentType
  /** The fix at a glance, shown opposite the mess in the compare slider. */
  After: ComponentType
  /** The working demo, with its own state that starts fresh on every visit. */
  Demo: ComponentType
  slides: Slide[]
}

export interface Project {
  /** Order on the home page. */
  number: number
  slug: string
  /** The problem in a few words, shown as the project's headline. */
  title: string
  /** The made-up client. */
  client: string
  status: ProjectStatus
  problem: { who: string; moment: string; cost: string }
  /** What was built, in one sentence. */
  fix: string
  /** The `data-brand` value that scopes the demo's theme. */
  brand: string
  /** The brand colour the frame uses to light the project's tile. */
  accent: string
  load: () => Promise<ProjectModule>
}
