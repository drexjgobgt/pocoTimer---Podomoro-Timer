import React, { useState } from 'react'
import { useReminders } from '../context/ReminderContext'

const Reminder = () => {
  const { reminders, addReminder, updateReminder, deleteReminder } = useReminders()
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('')
  const [repeat, setRepeat] = useState('none')
  const [editId, setEditId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !time) return

    if (editId) {
      updateReminder(editId, { title, time, repeat })
      setEditId(null)
    } else {
      addReminder({ title, time, repeat, active: true })
    }
    resetForm()
  }

  const resetForm = () => {
    setTitle('')
    setTime('')
    setRepeat('none')
    setEditId(null)
  }

  const handleEdit = (reminder) => {
    setTitle(reminder.title)
    setTime(reminder.time)
    setRepeat(reminder.repeat)
    setEditId(reminder.id)
  }

  const toggleActive = (id) => {
    const reminder = reminders.find(r => r.id === id)
    if (reminder) {
      updateReminder(id, { active: !reminder.active })
    }
  }

  // Get intensity class helper - not used here but consistent with other files
  // Keeping clean component structure

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Reminders 🔔</h2>
        <p className="text-gray-500 font-medium">Never miss an important task!</p>
      </div>

      {/* Add Reminder Form */}
      <div className="glass-card p-6 md:p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span className="text-2xl">✨</span> {editId ? 'Edit Reminder' : 'New Reminder'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2 ml-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field"
              placeholder="e.g., Drink Water"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2 ml-1">Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-600 mb-2 ml-1">Repeat</label>
            <div className="flex gap-3">
              {['none', 'daily', 'weekly'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRepeat(option)}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold capitalize transition-all duration-200 border-2 ${
                    repeat === option
                      ? 'bg-poca-purple-100 border-poca-purple-300 text-poca-purple-700'
                      : 'bg-white/50 border-transparent text-gray-500 hover:bg-white/80'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="btn-primary w-full py-4 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              {editId ? 'Update Reminder ✨' : 'Add Reminder ➕'}
            </button>
            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="w-full mt-3 text-gray-400 font-bold hover:text-gray-600 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Reminders List */}
      <div className="space-y-4">
        {reminders.length === 0 ? (
          <div className="glass-card-blue p-8 text-center text-gray-500">
            <p className="text-4xl mb-3">📭</p>
            <p className="font-medium">No reminders yet. Add one above!</p>
          </div>
        ) : (
          reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`glass-card p-5 flex items-center justify-between group hover:scale-[1.02] transition-transform ${
                !reminder.active ? 'opacity-60 bg-gray-50/50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleActive(reminder.id)}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-colors ${
                    reminder.active
                      ? 'bg-poca-mint-100 text-poca-mint-600'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {reminder.active ? '🔔' : '🔕'}
                </button>
                
                <div>
                  <h4 className={`text-lg font-bold text-gray-800 ${!reminder.active && 'line-through text-gray-400'}`}>
                    {reminder.title}
                  </h4>
                  <div className="flex items-center gap-3 text-sm font-medium text-gray-500 mt-1">
                    <span className="bg-white/50 px-2 py-0.5 rounded-md">⏰ {reminder.time}</span>
                    {reminder.repeat !== 'none' && (
                      <span className="bg-poca-purple-50 text-poca-purple-500 px-2 py-0.5 rounded-md capitalize">
                        🔁 {reminder.repeat}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEdit(reminder)}
                  className="btn-icon text-gray-400 hover:text-poca-blue-500"
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className="btn-icon text-gray-400 hover:text-poca-pink-500"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Reminder
