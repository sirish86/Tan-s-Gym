import React, { useState, useEffect } from 'react';
import { Trophy, Target, Calendar, TrendingUp } from 'lucide-react';

interface ProgressData {
  completedWorkouts: number;
  totalWorkouts: number;
  currentStreak: number;
  bestStreak: number;
}

const ProgressTracker: React.FC = () => {
  const [progress, setProgress] = useState<ProgressData>({
    completedWorkouts: 0,
    totalWorkouts: 6, // 6 workout days per week
    currentStreak: 0,
    bestStreak: 0
  });

  useEffect(() => {
    // Load progress from localStorage
    const savedProgress = localStorage.getItem('tanGymProgress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, []);

  const updateProgress = (field: keyof ProgressData, value: number) => {
    const newProgress = { ...progress, [field]: value };
    setProgress(newProgress);
    localStorage.setItem('tanGymProgress', JSON.stringify(newProgress));
  };

  const completionPercentage = (progress.completedWorkouts / progress.totalWorkouts) * 100;

  return (
    <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Trophy size={28} className="text-pink-500" />
        <h3 className="text-2xl font-bold text-gray-800">Your Amazing Progress</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-4 text-center shadow-md">
          <Target size={24} className="text-pink-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-800">{progress.completedWorkouts}</div>
          <div className="text-sm text-gray-600">Workouts Done</div>
        </div>
        
        <div className="bg-white rounded-2xl p-4 text-center shadow-md">
          <Calendar size={24} className="text-purple-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-800">{progress.currentStreak}</div>
          <div className="text-sm text-gray-600">Current Streak</div>
        </div>
        
        <div className="bg-white rounded-2xl p-4 text-center shadow-md">
          <TrendingUp size={24} className="text-pink-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-800">{progress.bestStreak}</div>
          <div className="text-sm text-gray-600">Best Streak</div>
        </div>
        
        <div className="bg-white rounded-2xl p-4 text-center shadow-md">
          <Trophy size={24} className="text-purple-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-800">{Math.round(completionPercentage)}%</div>
          <div className="text-sm text-gray-600">Week Complete</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Weekly Progress</span>
          <span className="text-sm text-pink-600 font-medium">{progress.completedWorkouts}/{progress.totalWorkouts}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-pink-400 to-purple-500 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          {completionPercentage === 100 
            ? "🎉 Amazing! You completed this week! You're a fitness queen! 👑" 
            : "Keep going beautiful! You're doing amazing! 💪✨"
          }
        </p>
      </div>
    </div>
  );
};

export default ProgressTracker;