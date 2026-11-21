import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import Symptoms from './pages/Symptoms'
import Shopping from './pages/Shopping'
import NavBar from './components/NavBar'
import { isUsableLastPeriodDate } from './utils/lastPeriodDate'

export default function App() {
  // A saved date that can't be right (typo, impossible year) sends the user back to that onboarding step.
  const [lastPeriodDate, setLastPeriodDate] = useState(() => {
    const saved = localStorage.getItem('lastPeriodDate')
    return saved && isUsableLastPeriodDate(saved) ? saved : null
  })
  const [gender, setGender] = useState(() => localStorage.getItem('gender') || null)
  const [name, setName] = useState(() => localStorage.getItem('userName') || null)

  function handleOnboardingComplete(userName, date, selectedGender) {
    localStorage.setItem('userName', userName)
    localStorage.setItem('lastPeriodDate', date)
    setName(userName)
    setLastPeriodDate(date)
    if (selectedGender) handleGenderChange(selectedGender)
  }

  function handleLastPeriodChange(date) {
    localStorage.setItem('lastPeriodDate', date)
    setLastPeriodDate(date)
  }

  function handleGenderChange(value) {
    localStorage.setItem('gender', value)
    setGender(value)
  }

  return (
    <ThemeProvider>
      {lastPeriodDate ? (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home lastPeriodDate={lastPeriodDate} gender={gender} name={name} onGenderChange={handleGenderChange} onLastPeriodChange={handleLastPeriodChange} />} />
            <Route path="/calendar" element={<Calendar lastPeriodDate={lastPeriodDate} />} />
            <Route path="/symptoms" element={<Symptoms lastPeriodDate={lastPeriodDate} />} />
            <Route path="/shopping" element={<Shopping />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
          <NavBar />
        </BrowserRouter>
      ) : (
        <Onboarding onComplete={handleOnboardingComplete} initialName={name || ''} />
      )}
    </ThemeProvider>
  )
}
