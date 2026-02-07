import React from 'react'
import Timer from '../components/Timer'

const Home = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-3 tracking-tight">
          Hello, Sunshine! ☀️
        </h2>
        <p className="text-xl text-gray-500 font-medium">
          Ready to make today productive with Poca?
        </p>
      </div>

      {/* Timer Component - Center Stage */}
      <Timer />

      {/* Quick Tips - Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="glass-card-purple p-8 text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="text-5xl mb-4 filter drop-shadow-sm">🎯</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Deep Focus</h3>
          <p className="text-gray-600 font-medium leading-relaxed">
            Eliminate distractions for 25 minutes. You can do anything for 25 minutes!
          </p>
        </div>
        
        <div className="glass-card-blue p-8 text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="text-5xl mb-4 filter drop-shadow-sm">☕</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Recharge</h3>
          <p className="text-gray-600 font-medium leading-relaxed">
            Step away from the screen. Stretch, drink water, or pet a cat!
          </p>
        </div>
        
        <div className="glass-card p-8 text-center hover:-translate-y-2 transition-transform duration-300">
          <div className="text-5xl mb-4 filter drop-shadow-sm">🌟</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Consistency</h3>
          <p className="text-gray-600 font-medium leading-relaxed">
            Small steps every day add up to big results. Keep your streak alive!
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
