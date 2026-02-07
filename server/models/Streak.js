const mongoose = require('mongoose')

const streakSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  currentStreak: {
    type: Number,
    default: 0
  },
  longestStreak: {
    type: Number,
    default: 0
  },
  lastSessionDate: {
    type: Date,
    default: null
  },
  totalSessions: {
    type: Number,
    default: 0
  },
  achievements: [{
    id: Number,
    name: String,
    unlockedAt: Date
  }],
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model('Streak', streakSchema)
