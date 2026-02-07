const express = require('express')
const router = express.Router()
const Streak = require('../models/Streak')
const { protect } = require('../middleware/authMiddleware')

// @route   GET /api/streaks
// @desc    Get user streak data
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let streak = await Streak.findOne({ user: req.user._id })

    if (!streak) {
      streak = await Streak.create({
        user: req.user._id,
        currentStreak: 0,
        longestStreak: 0,
        totalSessions: 0
      })
    }

    res.json(streak)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// @route   POST /api/streaks/achievement
// @desc    Unlock achievement
// @access  Private
router.post('/achievement', protect, async (req, res) => {
  try {
    const { achievementId, achievementName } = req.body

    const streak = await Streak.findOne({ user: req.user._id })

    if (!streak) {
      return res.status(404).json({ message: 'Streak not found' })
    }

    // Check if achievement already unlocked
    const alreadyUnlocked = streak.achievements.some(a => a.id === achievementId)

    if (!alreadyUnlocked) {
      streak.achievements.push({
        id: achievementId,
        name: achievementName,
        unlockedAt: new Date()
      })
      await streak.save()
    }

    res.json(streak)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
