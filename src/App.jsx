import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import FormationPage from './pages/FormationPage'
import ExperiencePage from './pages/ExperiencePage'
import CompetencesPage from './pages/CompetencesPage'
import ProjetsPage from './pages/ProjetsPage'
import ContactPage from './pages/ContactPage'
import CvPage from './pages/CvPage'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/formation" element={<FormationPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/competences" element={<CompetencesPage />} />
            <Route path="/projets" element={<ProjetsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cv" element={<CvPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
