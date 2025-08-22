import React from 'react';
import Header from './components/Header';
import MotivationalQuote from './components/MotivationalQuote';
import ProgressTracker from './components/ProgressTracker';
import BeautyTips from './components/BeautyTips';
import WeekOverview from './components/WeekOverview';
import WorkoutDay from './components/WorkoutDay';
import { workoutPlan } from './data/workouts';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        <MotivationalQuote />
        <ProgressTracker />
        <BeautyTips />
        <WeekOverview />
        
        <div className="space-y-8">
          {workoutPlan.map((workout) => (
            <WorkoutDay key={workout.day} workout={workout} />
          ))}
        </div>
        
        <footer className="text-center py-8 mt-12">
          <div className="bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">You're Amazing, Tan! 💪✨</h3>
            <p className="opacity-90">You're not just building muscle, you're building confidence, strength, and becoming the best version of yourself! Every workout is a step towards your goals. You're beautiful, you're strong, and you've got this, queen! 👑</p>
            <p className="text-pink-200 mt-2">Made with 💕 for the most amazing girl's fitness journey</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;