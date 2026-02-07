import React from 'react'
import { useTimer } from '../context/TimerContext'

const StreakTracker = () => {
  const { currentStreak, totalSessions, sessions } = useTimer()

  // Calculate longest streak from sessions
  const calculateLongestStreak = () => {
    if (sessions.length === 0) return 0

    let longest = 1
    let current = 1
    
    const sortedSessions = [...sessions].sort((a, b) => 
      new Date(a.completedAt) - new Date(b.completedAt)
    )

    for (let i = 1; i < sortedSessions.length; i++) {
      const prevDate = new Date(sortedSessions[i - 1].completedAt).toDateString()
      const currDate = new Date(sortedSessions[i].completedAt).toDateString()
      
      if (prevDate !== currDate) {
        const prevDay = new Date(prevDate)
        const currDay = new Date(currDate)
        const diffDays = Math.floor((currDay - prevDay) / (1000 * 60 * 60 * 24))
        
        if (diffDays === 1) {
          current++
          longest = Math.max(longest, current)
        } else {
          current = 1
        }
      }
    }
    
    return longest
  }

  const longestStreak = calculateLongestStreak()

  // Achievement badges
  const achievements = [
    { id: 1, name: 'First Step', icon: '🌱', requirement: 1, description: 'Complete your first session' },
    { id: 2, name: 'Getting Started', icon: '🚀', requirement: 5, description: 'Complete 5 sessions' },
    { id: 3, name: 'Committed', icon: '💪', requirement: 10, description: 'Complete 10 sessions' },
    { id: 4, name: 'Dedicated', icon: '⭐', requirement: 25, description: 'Complete 25 sessions' },
    { id: 5, name: 'Focused Master', icon: '🏆', requirement: 50, description: 'Complete 50 sessions' },
    { id: 6, name: 'Productivity Legend', icon: '👑', requirement: 100, description: 'Complete 100 sessions' },
    { id: 7, name: '3-Day Streak', icon: '🔥', requirement: 3, description: 'Maintain a 3-day streak', type: 'streak' },
    { id: 8, name: 'Week Warrior', icon: '⚡', requirement: 7, description: 'Maintain a 7-day streak', type: 'streak' },
    { id: 9, name: 'Unstoppable', icon: '💎', requirement: 30, description: 'Maintain a 30-day streak', type: 'streak' },
  ]

  // Check if achievement is unlocked
  const isUnlocked = (achievement) => {
    if (achievement.type === 'streak') {
      return currentStreak >= achievement.requirement || longestStreak >= achievement.requirement
    }
    return totalSessions >= achievement.requirement
  }

  // Get progress percentage for next achievement
  const getNextAchievement = () => {
    const sessionAchievements = achievements.filter(a => !a.type)
    const unlockedCount = sessionAchievements.filter(a => totalSessions >= a.requirement).length
    
    if (unlockedCount >= sessionAchievements.length) {
      return null
    }
    
    return sessionAchievements[unlockedCount]
  }

  const nextAchievement = getNextAchievement()
  const progress = nextAchievement 
    ? (totalSessions / nextAchievement.requirement) * 100 
    : 100

  return (
    <div className="space-y-4 md:space-y-6 pb-4">
      {/* Header */}
      <div className="glass-card p-4 md:p-6">
        <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
          Streak Tracker 🔥
        </h2>
        <p className="text-sm md:text-base text-gray-600">
          Keep your momentum going and unlock achievements!
        </p>
      </div>

      {/* Current Streak */}
      <div className="glass-card p-6 md:p-8 text-center">
        <div className="text-6xl md:text-8xl mb-3 md:mb-4 animate-pulse-slow">🔥</div>
        <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
          {currentStreak}
        </div>
        <p className="text-lg md:text-xl text-gray-700 font-semibold mb-4 md:mb-6">
          Day Streak
        </p>
        <p className="text-sm md:text-base text-gray-600 max-w-md mx-auto">
          {currentStreak === 0 
            ? "Start a session today to begin your streak!" 
            : currentStreak === 1
            ? "Great start! Come back tomorrow to keep it going!"
            : `Amazing! You've been consistent for ${currentStreak} days!`}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        <div className="glass-card-purple p-4 md:p-6 text-center">
          <div className="text-3xl md:text-5xl font-bold text-poca-purple-700 mb-1 md:mb-2">
            {totalSessions}
          </div>
          <div className="text-xs md:text-sm text-poca-purple-600 font-semibold">
            Total Sessions
          </div>
        </div>
        <div className="glass-card-blue p-4 md:p-6 text-center">
          <div className="text-3xl md:text-5xl font-bold text-poca-blue-700 mb-1 md:mb-2">
            {longestStreak}
          </div>
          <div className="text-xs md:text-sm text-poca-blue-600 font-semibold">
            Longest Streak
          </div>
        </div>
        <div className="glass-card p-4 md:p-6 text-center">
          <div className="text-3xl md:text-5xl font-bold text-poca-pink-700 mb-1 md:mb-2">
            {achievements.filter(isUnlocked).length}
          </div>
          <div className="text-xs md:text-sm text-poca-pink-600 font-semibold">
            Achievements Unlocked
          </div>
        </div>
      </div>

      {/* Next Achievement Progress */}
      {nextAchievement && (
        <div className="glass-card p-4 md:p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 text-sm md:text-base">Next Achievement</h3>
            <span className="text-xs md:text-sm text-gray-600">
              {totalSessions} / {nextAchievement.requirement}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 md:h-4 mb-3 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-poca-pink-500 to-poca-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl md:text-3xl">{nextAchievement.icon}</span>
            <div>
              <p className="font-semibold text-gray-800 text-sm md:text-base">{nextAchievement.name}</p>
              <p className="text-xs md:text-sm text-gray-600 line-clamp-1 md:line-clamp-none">{nextAchievement.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Achievements Grid */}
      <div className="glass-card p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {achievements.map(achievement => {
            const unlocked = isUnlocked(achievement)
            return (
              <div
                key={achievement.id}
                className={`
                  p-3 md:p-4 rounded-2xl text-center transition-all transform hover:scale-105
                  ${unlocked 
                    ? 'bg-gradient-to-br from-poca-pink-100 to-poca-purple-100 shadow-sm' 
                    : 'bg-gray-100 opacity-50 grayscale'}
                `}
              >
                <div className={`text-3xl md:text-4xl mb-2 ${unlocked ? 'animate-bounce-slow' : ''}`}>
                  {achievement.icon}
                </div>
                <p className="font-semibold text-xs md:text-sm text-gray-800 mb-1">
                  {achievement.name}
                </p>
                <p className="text-[10px] md:text-xs text-gray-600 hidden md:block">
                  {achievement.description}
                </p>
                {unlocked && (
                  <div className="mt-2">
                    <span className="badge badge-pink text-[10px] md:text-xs px-2 py-0.5">Unlocked</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Motivational Message */}
      <div className="glass-card-purple p-4 md:p-6 text-center">
        <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3">
          <img src="/icons/icon.svg" alt="Poca" className="w-full h-full drop-shadow-md" />
        </div>
        <p className="text-base md:text-lg font-semibold text-poca-purple-700 mb-2">
          Keep Going, You're Doing Great!
        </p>
        <p className="text-xs md:text-sm text-poca-purple-600">
          Every session counts. Stay consistent and watch your progress grow! 💪
        </p>
      </div>
    </div>
  )
}

export default StreakTracker
