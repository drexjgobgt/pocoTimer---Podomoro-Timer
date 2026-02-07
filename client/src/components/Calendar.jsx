import React, { useState } from 'react'
import { useTimer } from '../context/TimerContext'

const Calendar = () => {
  const { sessions } = useTimer()
  const [currentDate, setCurrentDate] = useState(new Date())

  // Get calendar data
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Navigate months
  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1))
  }

  // Get sessions for a specific date
  const getSessionsForDate = (day) => {
    const dateStr = new Date(year, month, day).toDateString()
    return sessions.filter(session => {
      const sessionDate = new Date(session.completedAt).toDateString()
      return sessionDate === dateStr
    })
  }

  // Get intensity color based on session count
  const getIntensityColor = (count) => {
    if (count === 0) return 'bg-gray-100'
    if (count <= 2) return 'bg-poca-mint-200'
    if (count <= 4) return 'bg-poca-blue-300'
    if (count <= 6) return 'bg-poca-purple-400'
    return 'bg-poca-pink-500'
  }

  // Month names
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  // Check if a day is today
  const isToday = (day) => {
    const today = new Date()
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    )
  }

  // Calculate stats
  const stats = {
    totalSessions: sessions.length,
    totalMinutes: sessions.reduce((acc, s) => acc + s.duration, 0),
    todaySessions: sessions.filter(s => {
      const sessionDate = new Date(s.completedAt).toDateString()
      return sessionDate === new Date().toDateString()
    }).length
  }

  // Generate calendar days
  const calendarDays = []
  
  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null)
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day)
  }

  // Get session count for a day
  const getSessionCount = (day) => {
    if (!day) return 0
    return getSessionsForDate(day).length
  }

  // Get intensity class
  const getIntensityClass = (count) => {
    if (count === 0) return 'bg-gray-100 hover:bg-gray-200'
    if (count <= 2) return 'bg-poca-pink-200'
    if (count <= 4) return 'bg-poca-pink-300'
    return 'bg-poca-pink-500 text-white'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Activity Log 📅</h2>
        <p className="text-gray-500 font-medium">Every focus session counts!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card-purple p-6 text-center">
          <p className="text-sm font-bold text-poca-purple-400 uppercase tracking-wider mb-1">Total Sessions</p>
          <p className="text-4xl font-extrabold text-poca-purple-600">{stats.totalSessions}</p>
        </div>
        <div className="glass-card-blue p-6 text-center">
          <p className="text-sm font-bold text-poca-blue-400 uppercase tracking-wider mb-1">Total Time</p>
          <p className="text-4xl font-extrabold text-poca-blue-600">
            {Math.round(stats.totalMinutes / 60)}<span className="text-lg font-bold ml-1 text-poca-blue-400/70">h</span>
          </p>
        </div>
        <div className="glass-card p-6 text-center">
          <p className="text-sm font-bold text-poca-pink-400 uppercase tracking-wider mb-1">Today</p>
          <p className="text-4xl font-extrabold text-poca-pink-600">{stats.todaySessions}</p>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="glass-card p-6 md:p-8">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={prevMonth}
            className="btn-icon bg-gray-50 hover:bg-gray-100"
          >
            ⬅
          </button>
          <h3 className="text-xl font-bold text-gray-800">
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h3>
          <button
            onClick={nextMonth}
            className="btn-icon bg-gray-50 hover:bg-gray-100"
          >
            ➡
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-xs font-bold text-gray-400 uppercase tracking-wider py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2 md:gap-3">
          {calendarDays.map((day, index) => (
            <div
              key={index}
              className={`
                aspect-square rounded-2xl flex items-center justify-center text-sm font-bold relative group cursor-default transition-all duration-300
                ${
                  !day 
                    ? 'invisible' 
                    : isToday(day) 
                      ? 'ring-2 ring-poca-pink-400 ring-offset-2' 
                      : ''
                }
                ${day && getIntensityClass(getSessionCount(day))}
              `}
            >
              {day && (
                <>
                  <span className={`z-10 ${getSessionCount(day) > 4 ? 'text-white' : 'text-gray-600'}`}>
                    {day}
                  </span>
                  
                  {/* Tooltip */}
                  {getSessionCount(day) > 0 && (
                    <div className="tooltip -top-10 left-1/2 transform -translate-x-1/2 w-max">
                      {getSessionCount(day)} sessions on {currentDate.toLocaleString('default', { month: 'short' })} {day}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
        
        {/* Legend */}
        <div className="mt-8 flex items-center justify-end gap-2 text-xs font-bold text-gray-400">
          <span>Less</span>
          <div className="w-4 h-4 rounded bg-gray-100 border border-gray-200"></div>
          <div className="w-4 h-4 rounded bg-poca-pink-200"></div>
          <div className="w-4 h-4 rounded bg-poca-pink-300"></div>
          <div className="w-4 h-4 rounded bg-poca-pink-500"></div>
          <span>More</span>
        </div>
      </div>
    </div>
  )
}
export default Calendar
