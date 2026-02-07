import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { TimerProvider } from '../context/TimerContext'
import { ReminderProvider } from '../context/ReminderContext'

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', icon: '⏰', label: 'Timer' },
    { path: '/reminders', icon: '🔔', label: 'Reminders' },
    { path: '/calendar', icon: '📅', label: 'Calendar' },
    { path: '/motivation', icon: '✨', label: 'Motivation' },
    { path: '/streak', icon: '🔥', label: 'Streak' },
  ]

  return (
    <TimerProvider>
      <ReminderProvider>
        <div className="min-h-screen flex flex-col lg:flex-row relative">
          {/* Background Blobs */}
          <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="blob bg-poca-pink-200 w-96 h-96 top-0 -left-20 mix-blend-multiply opacity-50 blur-3xl"></div>
            <div className="blob bg-poca-purple-200 w-96 h-96 top-0 -right-20 mix-blend-multiply opacity-50 blur-3xl animation-delay-2000"></div>
            <div className="blob bg-poca-blue-200 w-96 h-96 -bottom-20 left-20 mix-blend-multiply opacity-50 blur-3xl animation-delay-4000"></div>
          </div>

          {/* Mobile Header */}
          <header className="lg:hidden m-4 mb-0 z-40 relative">
            <div className="glass-card px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm overflow-hidden p-1.5">
                  <img src="/icons/icon.svg" alt="Poca Logo" className="w-full h-full object-contain" />
                </div>
                <h1 className="text-xl font-bold text-gray-800">PocaTimer</h1>
              </div>
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="btn-icon bg-white/80"
              >
                {isSidebarOpen ? '✖' : '☰'}
              </button>
            </div>
          </header>

          {/* Sidebar */}
          <aside
            className={`
              fixed lg:sticky top-0 left-0 h-[calc(100vh-2rem)] w-72 
              m-4 z-[100] flex flex-col
              glass-card p-6 overflow-hidden
              transform transition-all duration-300 ease-out
              ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-[120%] lg:translate-x-0 lg:shadow-sm'}
            `}
          >
            {/* Logo - Desktop */}
            <div className="hidden lg:flex items-center gap-4 mb-10 px-2">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm animate-bounce-slow overflow-hidden p-2">
                <img src="/icons/icon.svg" alt="Poca Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">PocaTimer</h1>
                <p className="text-xs text-gray-500 font-bold">Study Companion</p>
              </div>
            </div>

            {/* Mobile Logo inside sidebar */}
            <div className="lg:hidden flex items-center gap-3 mb-8 px-2">
               <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm overflow-hidden p-1.5">
                  <img src="/icons/icon.svg" alt="Poca Logo" className="w-full h-full object-contain" />
               </div>
              <h1 className="text-xl font-bold text-gray-800">Menu</h1>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    nav-item
                    ${location.pathname === item.path ? 'active' : ''}
                  `}
                >
                  <span className="text-2xl filter drop-shadow-sm">{item.icon}</span>
                  <span className="font-bold tracking-wide">{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Footer */}
            <div className="mt-auto px-2">
              <div className="bg-gradient-to-br from-poca-purple-50 to-white p-4 rounded-2xl border border-poca-purple-100 text-center">
                <p className="text-sm text-gray-600 font-bold mb-1">
                  Keep Pushin'! 💪
                </p>
                <p className="text-xs text-gray-400 font-semibold">
                  You're doing amazing!
                </p>
              </div>
            </div>
          </aside>

          {/* Overlay for mobile */}
          <div
            className={`
              fixed inset-0 bg-black/20 backdrop-blur-sm z-[90] lg:hidden transition-opacity duration-300
              ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
            `}
            onClick={() => setIsSidebarOpen(false)}
          />

          {/* Main Content */}
          <main className="flex-1 p-4 lg:p-6 w-full max-w-[1600px] mx-auto overflow-y-auto">
            <div className="h-full rounded-[2.5rem]">
              {children}
            </div>
          </main>
        </div>
      </ReminderProvider>
    </TimerProvider>
  )
}

export default Layout
