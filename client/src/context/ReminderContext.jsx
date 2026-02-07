import React, { createContext, useContext, useState, useEffect } from 'react'

const ReminderContext = createContext()

export const useReminders = () => {
  const context = useContext(ReminderContext)
  if (!context) {
    throw new Error('useReminders must be used within ReminderProvider')
  }
  return context
}

export const ReminderProvider = ({ children }) => {
  const [reminders, setReminders] = useState([])

  // Load reminders from localStorage
  useEffect(() => {
    const savedReminders = localStorage.getItem('pocatimer_reminders')
    if (savedReminders) {
      setReminders(JSON.parse(savedReminders))
    }
  }, [])

  // Request notification permission
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  // Add reminder
  const addReminder = (reminder) => {
    const newReminder = {
      ...reminder,
      id: Date.now(),
      isActive: true,
      createdAt: new Date(),
    }
    const updatedReminders = [...reminders, newReminder]
    setReminders(updatedReminders)
    localStorage.setItem('pocatimer_reminders', JSON.stringify(updatedReminders))
    
    // Schedule notification
    scheduleNotification(newReminder)
  }

  // Update reminder
  const updateReminder = (id, updates) => {
    const updatedReminders = reminders.map(r => 
      r.id === id ? { ...r, ...updates } : r
    )
    setReminders(updatedReminders)
    localStorage.setItem('pocatimer_reminders', JSON.stringify(updatedReminders))
  }

  // Delete reminder
  const deleteReminder = (id) => {
    const updatedReminders = reminders.filter(r => r.id !== id)
    setReminders(updatedReminders)
    localStorage.setItem('pocatimer_reminders', JSON.stringify(updatedReminders))
  }

  // Schedule notification
  const scheduleNotification = (reminder) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      const now = new Date()
      const reminderTime = new Date(reminder.time)
      const timeUntilReminder = reminderTime - now

      if (timeUntilReminder > 0) {
        setTimeout(() => {
          new Notification('PocaTimer Reminder 🐱', {
            body: reminder.title,
            icon: '/poca-icon.png',
            badge: '/poca-badge.png',
          })
        }, timeUntilReminder)
      }
    }
  }

  const value = {
    reminders,
    addReminder,
    updateReminder,
    deleteReminder,
  }

  return <ReminderContext.Provider value={value}>{children}</ReminderContext.Provider>
}
