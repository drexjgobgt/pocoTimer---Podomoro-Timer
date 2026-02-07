const mongoose = require('mongoose')

const reminderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  time: {
    type: Date,
    required: true
  },
  repeat: {
    type: String,
    enum: ['none', 'daily', 'weekly'],
    default: 'none'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

// Index for faster queries
reminderSchema.index({ user: 1, time: 1 })

module.exports = mongoose.model('Reminder', reminderSchema)
