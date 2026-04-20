import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/Layout/AppLayout.jsx'
import CountryPage from './app/country/page.jsx'
import SitePage from './app/site/page.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/country" replace />} />
          <Route path="/country" element={<CountryPage />} />
          <Route path="/site" element={<SitePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
