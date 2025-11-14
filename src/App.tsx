import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { DeathSceneInvestigation } from './pages/DeathSceneInvestigation'
import { CauseMechanismManner } from './pages/CauseMechanismManner'
import { InjuryPatterns } from './pages/InjuryPatterns'
import { ToxicologySandbox } from './pages/ToxicologySandbox'
import { AutopsyReportBuilder } from './pages/AutopsyReportBuilder'
import { DeathCertificateSimulator } from './pages/DeathCertificateSimulator'
import { CaseEngine } from './pages/CaseEngine'
import { Assessment } from './pages/Assessment'
import { Glossary } from './pages/Glossary'
import { ErrorBoundary } from './components/ErrorBoundary'

function App() {
  // Enable dark mode by default
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <ErrorBoundary>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/death-scene" element={<DeathSceneInvestigation />} />
            <Route path="/cause-mechanism-manner" element={<CauseMechanismManner />} />
            <Route path="/injury-patterns" element={<InjuryPatterns />} />
            <Route path="/toxicology" element={<ToxicologySandbox />} />
            <Route path="/report-builder" element={<AutopsyReportBuilder />} />
            <Route path="/death-certificate" element={<DeathCertificateSimulator />} />
            <Route path="/cases" element={<CaseEngine />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/glossary" element={<Glossary />} />
          </Routes>
        </Layout>
      </Router>
    </ErrorBoundary>
  )
}

export default App
