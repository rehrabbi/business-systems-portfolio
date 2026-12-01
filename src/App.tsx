import { Route, Routes } from 'react-router'
import { AllSlidesPage } from './frame/AllSlidesPage'
import { HomePage } from './frame/HomePage'
import { NotFound } from './frame/NotFound'
import { ProjectPage } from './frame/ProjectPage'
import { SlidesPage } from './frame/SlidesPage'
import { useScrollToTop } from './frame/useScrollToTop'

export function App() {
  useScrollToTop()
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/slides" element={<AllSlidesPage />} />
      <Route path="/p/:slug" element={<ProjectPage />} />
      <Route path="/p/:slug/slides/:id" element={<SlidesPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
