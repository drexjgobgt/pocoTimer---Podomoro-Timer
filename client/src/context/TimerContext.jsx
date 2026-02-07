import React, { createContext, useContext, useState, useEffect } from 'react'

const TimerContext = createContext()

export const useTimer = () => {
  const context = useContext(TimerContext)
  if (!context) {
    throw new Error('useTimer must be used within TimerProvider')
  }
  return context
}

export const TimerProvider = ({ children }) => {
  const [sessions, setSessions] = useState([])
  const [currentStreak, setCurrentStreak] = useState(0)
  const [totalSessions, setTotalSessions] = useState(0)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedSessions = localStorage.getItem('pocatimer_sessions')
    const savedStreak = localStorage.getItem('pocatimer_streak')
    const savedTotal = localStorage.getItem('pocatimer_total')

    if (savedSessions) setSessions(JSON.parse(savedSessions))
    if (savedStreak) setCurrentStreak(parseInt(savedStreak))
    if (savedTotal) setTotalSessions(parseInt(savedTotal))
  }, [])

  // Save session
  const saveSession = (session) => {
    const newSessions = [...sessions, { ...session, id: Date.now(), completedAt: new Date() }]
    setSessions(newSessions)
    setTotalSessions(totalSessions + 1)
    
    localStorage.setItem('pocatimer_sessions', JSON.stringify(newSessions))
    localStorage.setItem('pocatimer_total', totalSessions + 1)
    
    updateStreak()
  }

  // Update streak
  const updateStreak = () => {
    const today = new Date().toDateString()
    const lastSession = sessions[sessions.length - 1]
    
    if (lastSession) {
      const lastSessionDate = new Date(lastSession.completedAt).toDateString()
      
      if (lastSessionDate === today) {
        // Already logged today, don't update streak
        return
      }
      
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      
      if (lastSessionDate === yesterday.toDateString()) {
        // Continue streak
        const newStreak = currentStreak + 1
        setCurrentStreak(newStreak)
        localStorage.setItem('pocatimer_streak', newStreak)
      } else {
        // Streak broken, reset to 1
        setCurrentStreak(1)
        localStorage.setItem('pocatimer_streak', 1)
      }
    } else {
      // First session
      setCurrentStreak(1)
      localStorage.setItem('pocatimer_streak', 1)
    }
  }

  const value = {
    sessions,
    currentStreak,
    totalSessions,
    saveSession,
  }

  return <TimerContext.Provider value={value}>{children}</TimerContext.Provider>
}
