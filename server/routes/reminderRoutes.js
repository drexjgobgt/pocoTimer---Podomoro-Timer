const express = require('express')
const router = express.Router()
const Reminder = require('../models/Reminder')
const { protect } = require('../middleware/authMiddleware')

// @route   POST /api/reminders
// @desc    Create new reminder
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, time, repeat } = req.body

    const reminder = await Reminder.create({
      user: req.user._id,
      title,
      description,
      time,
      repeat
    })

    res.status(201).json(reminder)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// @route   GET /api/reminders
// @desc    Get user reminders
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const reminders = await Reminder.find({ user: req.user._id })
      .sort({ time: 1 })

    res.json(reminders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// @route   PUT /api/reminders/:id
// @desc    Update reminder
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id)

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' })
    }

    // Check user owns reminder
    if (reminder.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    const updatedReminder = await Reminder.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updatedReminder)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// @route   DELETE /api/reminders/:id
// @desc    Delete reminder
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id)

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' })
    }

    // Check user owns reminder
    if (reminder.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    await reminder.deleteOne()

    res.json({ message: 'Reminder removed' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
