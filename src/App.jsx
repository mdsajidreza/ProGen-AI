import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import Builder from './components/Builder'
import PortfolioPreview from './components/PortfolioPreview'
import './index.css'

function App() {
  const [resumeData, setResumeData] = useState({
    personal: { name: '', title: '', email: '', phone: '', location: '', summary: '' },
    experience: [],
    education: [],
    skills: '',
    projects: []
  });

  return (
    <Router>
      <div className="app-container">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/build" element={<Builder resumeData={resumeData} setResumeData={setResumeData} />} />
            <Route path="/portfolio" element={<PortfolioPreview data={resumeData} />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
