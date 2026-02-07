import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import RemindersPage from './pages/RemindersPage'
import CalendarPage from './pages/CalendarPage'
import MotivationPage from './pages/MotivationPage'
import StreakPage from './pages/StreakPage'
import './index.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/motivation" element={<MotivationPage />} />
          <Route path="/streak" element={<StreakPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
