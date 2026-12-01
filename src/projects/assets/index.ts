import type { Project } from '../types'

export const assetsProject: Project = {
  number: 12,
  slug: 'assets',
  title: 'Nobody knows who has the field kit',
  client: 'Atlas Field Labs',
  status: 'concept',
  problem: {
    who: 'Lab staff who lend out laptops, sampling kits and tools, and the scientists who take them into the field.',
    moment:
      'The morning of a field trip, when the water sampler is missing and the only record is a note on the whiteboard.',
    cost: 'Trips delayed, equipment bought twice, and kit that leaves with people when they leave the lab.',
  },
  fix: 'The equipment cage drawn as its real shelves, where every empty slot shows who has the item and when it is due back.',
  brand: 'assets',
  accent: '#f5c518',
  load: () => import('./module').then((m) => m.default),
}
