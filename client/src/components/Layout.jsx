import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { TimerProvider } from '../context/TimerContext'
import { ReminderProvider } from '../context/ReminderContext'

const Layout = ({ children }) => {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: '⏰', label: 'Timer' },
    { path: '/reminders', icon: '🔔', label: 'Reminders' },
    { path: '/streak', icon: '🔥', label: 'Streak' },
    { path: '/motivation', icon: '✨', label: 'Motivation' },
    { path: '/calendar', icon: '📅', label: 'Calendar' },
  ]

  return (
    <TimerProvider>
      <ReminderProvider>
        <div className="min-h-screen flex flex-col lg:flex-row relative">
          {/* Background Blobs - Global */}
          <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="blob bg-poca-pink-200 w-96 h-96 top-0 -left-20 mix-blend-multiply opacity-40 blur-3xl"></div>
            <div className="blob bg-poca-purple-200 w-96 h-96 top-0 -right-20 mix-blend-multiply opacity-40 blur-3xl animation-delay-2000"></div>
            <div className="blob bg-poca-blue-200 w-96 h-96 -bottom-20 left-20 mix-blend-multiply opacity-40 blur-3xl animation-delay-4000"></div>
          </div>

          {/* Sidebar - Desktop Only */}
          <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen lg:w-72 p-4 z-50 flex-col">
            <div className="glass-card h-full flex flex-col p-6 overflow-hidden relative">
              
              {/* Logo */}
              <div className="flex items-center gap-4 mb-10 px-2">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-poca animate-bounce-slow overflow-hidden p-2">
                  <img src="/icons/icon.svg" alt="Poca Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">PocaTimer</h1>
                  <p className="text-xs text-poca-pink-500 font-bold uppercase tracking-wider">Study Buddy</p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 space-y-3">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`
                      nav-item group relative overflow-hidden
                      ${location.pathname === item.path ? 'active' : ''}
                    `}
                  >
                    <span className="text-2xl filter drop-shadow-sm transition-transform group-hover:scale-110">{item.icon}</span>
                    <span className="font-bold tracking-wide">{item.label}</span>
                    {location.pathname === item.path && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-poca-pink-400 rounded-r-full"></div>
                    )}
                  </Link>
                ))}
              </nav>

              {/* Footer Card */}
              <div className="mt-auto">
                <div className="bg-gradient-to-br from-poca-purple-50 to-white p-4 rounded-2xl border border-poca-purple-100 text-center shadow-sm">
                  <div className="w-8 h-8 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-2 text-lg">💡</div>
                  <p className="text-sm text-gray-700 font-bold mb-1">
                    Keep Pushin'!
                  </p>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wide">
                    Small steps, big results
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-4 pb-24 lg:p-6 lg:pb-6 w-full max-w-[1600px] mx-auto overflow-y-auto overflow-x-hidden">
            {/* Mobile Logo/Header - Minimal */}
            <div className="lg:hidden flex items-center justify-center py-4 mb-2 animate-fade-in">
               <div className="glass-card px-4 py-2 flex items-center gap-2 rounded-full">
                  <img src="/icons/icon.svg" alt="Poca" className="w-6 h-6" />
                  <span className="text-lg font-bold text-gray-700">PocaTimer</span>
               </div>
            </div>

            <div className="h-full rounded-[2.5rem] animate-fade-in">
              {children}
            </div>
          </main>

          {/* Bottom Navigation - Mobile Only */}
          <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none">
            <div className="glass-card px-2 py-2 flex justify-between items-center pointer-events-auto shadow-poca-lg mx-auto max-w-md">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    mobile-nav-item relative
                    ${location.pathname === item.path ? 'active' : ''}
                  `}
                >
                  <span className={`text-2xl transition-all duration-300 ${location.pathname === item.path ? '-translate-y-1 scale-110 drop-shadow-md' : 'opacity-70'}`}>
                    {item.icon}
                  </span>
                  
                  {/* Active Indicator Dot */}
                  {location.pathname === item.path && (
                    <span className="absolute -bottom-1 w-1 h-1 bg-poca-pink-500 rounded-full"></span>
                  )}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </ReminderProvider>
    </TimerProvider>
  )
}

export default Layout
