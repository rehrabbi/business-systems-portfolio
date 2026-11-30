import { Route, Routes } from 'react-router'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<h1>Business Systems Portfolio</h1>} />
      <Route path="*" element={<h1>Project not found</h1>} />
    </Routes>
  )
}
