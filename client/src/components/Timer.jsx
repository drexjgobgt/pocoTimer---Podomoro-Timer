import React, { useState, useEffect, useRef } from 'react'
import { useTimer } from '../context/TimerContext'
import { useSound } from '../utils/useSound'

const Timer = () => {
  const { saveSession } = useTimer()
  const { playSound } = useSound()
  
  // Timer states
  const [minutes, setMinutes] = useState(25)
  const [seconds, setSeconds] = useState(0)
  const [isActive, setIsActive] = useState(false)
  const [timerMode, setTimerMode] = useState('focus') // 'focus', 'short-break', 'long-break'
  const [sessionCount, setSessionCount] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  
  const intervalRef = useRef(null)

  // Timer presets
  const presets = {
    focus: 25 * 60,
    'short-break': 5 * 60,
    'long-break': 15 * 60,
  }

  // Calculate progress percentage
  const totalSeconds = presets[timerMode]
  const currentSeconds = minutes * 60 + seconds
  const progress = ((totalSeconds - currentSeconds) / totalSeconds) * 100

  // Timer logic
  useEffect(() => {
    if (isActive && (minutes > 0 || seconds > 0)) {
      intervalRef.current = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Timer completed
            handleTimerComplete()
          } else {
            setMinutes(minutes - 1)
            setSeconds(59)
          }
        } else {
          setSeconds(seconds - 1)
        }
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isActive, minutes, seconds])

  // Handle timer completion
  const handleTimerComplete = () => {
    setIsActive(false)
    playCompletionSound()
    
    // Save session
    saveSession({
      type: timerMode,
      duration: presets[timerMode],
      notes: '',
    })

    // Show notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('PocaTimer 🐱', {
        body: timerMode === 'focus' 
          ? 'Great work! Time for a break!' 
          : 'Break time over! Ready to focus?',
        icon: '/icons/icon-192x192.png',
      })
    }

    // Auto-switch mode
    if (timerMode === 'focus') {
      setSessionCount(sessionCount + 1)
      if ((sessionCount + 1) % 4 === 0) {
        switchMode('long-break')
      } else {
        switchMode('short-break')
      }
    } else {
      switchMode('focus')
    }
  }

  // Play completion sound
  const playCompletionSound = () => {
    if (isMuted) return
    
    const soundFile = timerMode === 'focus' 
      ? '/sounds/focus-complete.mp3' 
      : '/sounds/break-complete.mp3'
    
    playSound(soundFile, 0.6)
  }

  // Switch timer mode
  const switchMode = (mode) => {
    setTimerMode(mode)
    const totalSeconds = presets[mode]
    setMinutes(Math.floor(totalSeconds / 60))
    setSeconds(0)
    setIsActive(false)
  }

  // Toggle timer
  const toggleTimer = () => {
    setIsActive(!isActive)
  }

  // Reset timer
  const resetTimer = () => {
    setIsActive(false)
    const totalSeconds = presets[timerMode]
    setMinutes(Math.floor(totalSeconds / 60))
    setSeconds(0)
  }

  // Format time display
  const formatTime = (mins, secs) => {
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }



  // Get mode color
  const getModeColor = () => {
    switch (timerMode) {
      case 'focus':
        return 'from-poca-pink-500 to-poca-purple-500'
      case 'short-break':
        return 'from-poca-blue-400 to-poca-mint-400'
      case 'long-break':
        return 'from-poca-mint-500 to-poca-blue-500'
      default:
        return 'from-poca-pink-500 to-poca-purple-500'
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      {/* Sound toggle - Floating */}
      <div className="flex justify-end mb-2">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="btn-icon text-lg bg-white/50 hover:bg-white"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>

      <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-poca-pink-300 via-poca-purple-300 to-poca-blue-300"></div>

        {/* Mascot */}
        <div className="mb-8 relative z-10">
          <div className={`w-32 h-32 mx-auto transition-transform duration-500 ${isActive ? 'animate-bounce-slow' : 'hover:scale-110'}`}>
            <img 
              src="/icons/icon.svg" 
              alt="Poca Mascot" 
              className="w-full h-full drop-shadow-xl"
            />
          </div>
          <div className="mt-4 inline-block px-6 py-2 bg-white/60 rounded-full backdrop-blur-sm">
            <p className="text-lg font-bold text-gray-700 tracking-wide">
              {timerMode === 'focus' && 'Focus Time! ✨'}
              {timerMode === 'short-break' && 'Short Break ☕'}
              {timerMode === 'long-break' && 'Long Break 🌙'}
            </p>
          </div>
        </div>

        {/* Progress Ring */}
        <div className="relative w-72 h-72 mx-auto mb-10">
          <svg className="w-full h-full transform -rotate-90 filter drop-shadow-lg">
            {/* Background circle */}
            <circle
              cx="144"
              cy="144"
              r="128"
              stroke="#F3F4F6"
              strokeWidth="12"
              fill="white"
              fillOpacity="0.5"
            />
            {/* Progress circle */}
            <circle
              cx="144"
              cy="144"
              r="128"
              stroke="url(#gradient)"
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 128}`}
              strokeDashoffset={`${2 * Math.PI * 128 * (1 - progress / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-in-out"
            />
            {/* Gradient definition */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" className="text-poca-pink-400" stopColor="currentColor" />
                <stop offset="100%" className="text-poca-purple-500" stopColor="currentColor" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Timer display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-7xl font-bold text-gray-800 tracking-tight font-poca">
              {formatTime(minutes, seconds)}
            </div>
            <div className="mt-2 text-sm font-bold text-gray-400 uppercase tracking-widest">
              Session {sessionCount + 1}
            </div>
          </div>
        </div>

        {/* Control buttons */}
        <div className="flex justify-center gap-6 mb-10">
          <button
            onClick={toggleTimer}
            className={`
              btn-primary px-10 py-4 text-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all
              ${isActive ? 'bg-gradient-to-r from-orange-400 to-pink-500' : ''}
              min-w-[160px] flex items-center justify-center gap-2
            `}
          >
            {isActive ? '⏸ Pause' : '▶ Start'}
          </button>
          
          <button
            onClick={resetTimer}
            className="btn-icon w-14 h-14 flex items-center justify-center text-xl bg-gray-100 hover:bg-gray-200 text-gray-500"
            title="Reset Timer"
          >
            🔄
          </button>
        </div>

        {/* Mode selector */}
        <div className="inline-flex bg-gray-100/80 p-1.5 rounded-2xl gap-1">
          <button
            onClick={() => switchMode('focus')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              timerMode === 'focus'
                ? 'bg-white text-poca-pink-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
            }`}
          >
            Focus
          </button>
          <button
            onClick={() => switchMode('short-break')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              timerMode === 'short-break'
                ? 'bg-white text-poca-blue-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
            }`}
          >
            Short Break
          </button>
          <button
            onClick={() => switchMode('long-break')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              timerMode === 'long-break'
                ? 'bg-white text-poca-purple-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
            }`}
          >
            Long Break
          </button>
        </div>
      </div>
    </div>
  )
}

export default Timer
