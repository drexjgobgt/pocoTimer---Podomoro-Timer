import React, { useState, useEffect } from 'react'

const DailyMotivation = () => {
  const [quote, setQuote] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // Motivational quotes database
  const quotes = [
    {
      text: "The secret of getting ahead is getting started.",
      author: "Mark Twain",
      emoji: "🚀"
    },
    {
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill",
      emoji: "💪"
    },
    {
      text: "Believe you can and you're halfway there.",
      author: "Theodore Roosevelt",
      emoji: "⭐"
    },
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
      emoji: "❤️"
    },
    {
      text: "Don't watch the clock; do what it does. Keep going.",
      author: "Sam Levenson",
      emoji: "⏰"
    },
    {
      text: "The future depends on what you do today.",
      author: "Mahatma Gandhi",
      emoji: "🌟"
    },
    {
      text: "You don't have to be great to start, but you have to start to be great.",
      author: "Zig Ziglar",
      emoji: "🎯"
    },
    {
      text: "Education is the most powerful weapon which you can use to change the world.",
      author: "Nelson Mandela",
      emoji: "📚"
    },
    {
      text: "The expert in anything was once a beginner.",
      author: "Helen Hayes",
      emoji: "🌱"
    },
    {
      text: "Your limitation—it's only your imagination.",
      author: "Unknown",
      emoji: "✨"
    },
    {
      text: "Push yourself, because no one else is going to do it for you.",
      author: "Unknown",
      emoji: "🔥"
    },
    {
      text: "Great things never come from comfort zones.",
      author: "Unknown",
      emoji: "🎪"
    },
    {
      text: "Dream it. Wish it. Do it.",
      author: "Unknown",
      emoji: "💫"
    },
    {
      text: "Success doesn't just find you. You have to go out and get it.",
      author: "Unknown",
      emoji: "🏆"
    },
    {
      text: "The harder you work for something, the greater you'll feel when you achieve it.",
      author: "Unknown",
      emoji: "🎉"
    },
    {
      text: "Don't stop when you're tired. Stop when you're done.",
      author: "Unknown",
      emoji: "💯"
    },
    {
      text: "Study hard, stay focused, and make it happen!",
      author: "Poca the Cat",
      emoji: "🎯"
    },
    {
      text: "Every study session brings you closer to your dreams!",
      author: "Poca the Cat",
      emoji: "⭐"
    },
    {
      text: "You're doing amazing! Keep up the great work!",
      author: "Poca the Cat",
      emoji: "✨"
    },
    {
      text: "Small progress is still progress. Keep going!",
      author: "Poca the Cat",
      emoji: "🐾"
    },
  ]

  // Get daily quote (same quote for the whole day)
  useEffect(() => {
    const today = new Date().toDateString()
    const savedQuote = localStorage.getItem('pocatimer_daily_quote')
    const savedDate = localStorage.getItem('pocatimer_quote_date')

    if (savedQuote && savedDate === today) {
      setQuote(JSON.parse(savedQuote))
    } else {
      getNewQuote()
    }
  }, [])

  const getNewQuote = () => {
    setIsLoading(true)
    setTimeout(() => {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
      setQuote(randomQuote)
      
      const today = new Date().toDateString()
      localStorage.setItem('pocatimer_daily_quote', JSON.stringify(randomQuote))
      localStorage.setItem('pocatimer_quote_date', today)
      
      setIsLoading(false)
    }, 500)
  }

  const shareQuote = () => {
    if (navigator.share && quote) {
      navigator.share({
        title: 'Daily Motivation from PocaTimer',
        text: `"${quote.text}" - ${quote.author}`,
      })
    }
  }

  return (
    <div className="space-y-4 md:space-y-6 pb-4">
      {/* Header */}
      <div className="glass-card p-4 md:p-6">
        <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
          Daily Motivation ✨
        </h2>
        <p className="text-sm md:text-base text-gray-600">
          Get inspired and stay motivated every day!
        </p>
      </div>

      {/* Quote Card */}
      <div className="glass-card p-6 md:p-12 text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-2 left-2 md:top-4 md:left-4 text-4xl md:text-6xl opacity-10">❝</div>
        <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 text-4xl md:text-6xl opacity-10">❞</div>

        {isLoading ? (
          <div className="py-8 md:py-12">
            <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 animate-bounce-slow">
              <img src="/icons/icon.svg" alt="Loading" className="w-full h-full drop-shadow-md" />
            </div>
            <p className="text-sm md:text-base text-gray-600">Getting your daily motivation...</p>
          </div>
        ) : quote ? (
          <div className="relative z-10 py-4 md:py-6">
            <div className="text-5xl md:text-6xl mb-4 md:mb-6 animate-float">{quote.emoji}</div>
            <blockquote className="text-xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-6 leading-relaxed px-2">
              "{quote.text}"
            </blockquote>
            <p className="text-base md:text-lg text-poca-purple-600 font-semibold">
              — {quote.author}
            </p>
          </div>
        ) : null}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mt-6 md:mt-8">
          <button onClick={getNewQuote} className="btn-primary w-full sm:w-auto text-sm md:text-base py-3">
            🎲 New Quote
          </button>
          {navigator.share && (
            <button onClick={shareQuote} className="btn-secondary w-full sm:w-auto text-sm md:text-base py-3">
              📤 Share
            </button>
          )}
        </div>
      </div>

      {/* Encouragement Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        <div className="glass-card-purple p-4 md:p-6">
          <div className="text-3xl md:text-4xl mb-2 md:mb-3">🎯</div>
          <h3 className="font-bold text-poca-purple-700 mb-1 md:mb-2 text-lg">Set Your Goals</h3>
          <p className="text-xs md:text-sm text-poca-purple-600">
            Write down what you want to achieve today and work towards it step by step!
          </p>
        </div>
        <div className="glass-card-blue p-4 md:p-6">
          <div className="text-3xl md:text-4xl mb-2 md:mb-3">🌈</div>
          <h3 className="font-bold text-poca-blue-700 mb-1 md:mb-2 text-lg">Stay Positive</h3>
          <p className="text-xs md:text-sm text-poca-blue-600">
            A positive mindset is your superpower. Believe in yourself and keep pushing forward!
          </p>
        </div>
        <div className="glass-card p-4 md:p-6">
          <div className="text-3xl md:text-4xl mb-2 md:mb-3">💪</div>
          <h3 className="font-bold text-poca-mint-700 mb-1 md:mb-2 text-lg">Build Consistency</h3>
          <p className="text-xs md:text-sm text-poca-mint-600">
            Small daily improvements lead to stunning results. Keep your streak going!
          </p>
        </div>
        <div className="glass-card p-4 md:p-6">
          <div className="text-3xl md:text-4xl mb-2 md:mb-3">🎉</div>
          <h3 className="font-bold text-poca-pink-700 mb-1 md:mb-2 text-lg">Celebrate Wins</h3>
          <p className="text-xs md:text-sm text-poca-pink-600">
            Every completed session is a victory. Be proud of your progress!
          </p>
        </div>
      </div>
    </div>
  )
}

export default DailyMotivation
