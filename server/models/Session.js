const mongoose = require('mongoose')

const sessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['focus', 'short-break', 'long-break'],
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  completedAt: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    default: ''
  }
})

// Index for faster queries
sessionSchema.index({ user: 1, completedAt: -1 })

module.exports = mongoose.model('Session', sessionSchema)
