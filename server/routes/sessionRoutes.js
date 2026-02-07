const express = require('express')
const router = express.Router()
const Session = require('../models/Session')
const Streak = require('../models/Streak')
const { protect } = require('../middleware/authMiddleware')

// @route   POST /api/sessions
// @desc    Create new session
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { type, duration, notes } = req.body

    const session = await Session.create({
      user: req.user._id,
      type,
      duration,
      notes
    })

    // Update streak
    await updateStreak(req.user._id)

    res.status(201).json(session)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// @route   GET /api/sessions
// @desc    Get user sessions
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const sessions = await Session.find({ user: req.user._id })
      .sort({ completedAt: -1 })
      .limit(100)

    res.json(sessions)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// @route   GET /api/sessions/stats
// @desc    Get session statistics
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const sessions = await Session.find({ user: req.user._id })

    const totalSessions = sessions.length
    const totalMinutes = sessions.reduce((acc, session) => acc + session.duration, 0) / 60

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todaySessions = sessions.filter(s => new Date(s.completedAt) >= today).length

    res.json({
      totalSessions,
      totalMinutes: Math.floor(totalMinutes),
      todaySessions
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Helper function to update streak
const updateStreak = async (userId) => {
  try {
    let streak = await Streak.findOne({ user: userId })

    if (!streak) {
      streak = await Streak.create({
        user: userId,
        currentStreak: 1,
        longestStreak: 1,
        lastSessionDate: new Date(),
        totalSessions: 1
      })
      return
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const lastDate = streak.lastSessionDate ? new Date(streak.lastSessionDate) : null
    if (lastDate) {
      lastDate.setHours(0, 0, 0, 0)
    }

    if (!lastDate || lastDate.getTime() !== today.getTime()) {
      const yesterday = new Date(today)
      yesterday.setDate(yesterday.getDate() - 1)

      if (lastDate && lastDate.getTime() === yesterday.getTime()) {
        // Continue streak
        streak.currentStreak += 1
      } else if (!lastDate || lastDate.getTime() < yesterday.getTime()) {
        // Reset streak
        streak.currentStreak = 1
      }

      streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak)
      streak.lastSessionDate = new Date()
    }

    streak.totalSessions += 1
    streak.updatedAt = new Date()
    await streak.save()
  } catch (error) {
    console.error('Error updating streak:', error)
  }
}

module.exports = router
