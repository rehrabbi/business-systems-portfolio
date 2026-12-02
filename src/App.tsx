import { Route, Routes } from 'react-router'
import { AllSlidesPage } from './frame/AllSlidesPage'
import { HomePage } from './frame/HomePage'
import { HowWeWorkPage } from './frame/HowWeWorkPage'
import { NotFound } from './frame/NotFound'
import { PricingPage } from './frame/PricingPage'
import { ProjectPage } from './frame/ProjectPage'
import { SlidesPage } from './frame/SlidesPage'
import { useScrollToTop } from './frame/useScrollToTop'

export function App() {
  useScrollToTop()
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/slides" element={<AllSlidesPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/how-we-work" element={<HowWeWorkPage />} />
      <Route path="/p/:slug" element={<ProjectPage />} />
      <Route path="/p/:slug/slides/:id" element={<SlidesPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
