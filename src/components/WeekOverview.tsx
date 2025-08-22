import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { workoutPlan } from '../data/workouts';
import WorkoutDay from './WorkoutDay';

const WeekOverview: React.FC = () => {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const colors = [
    'from-pink-400 to-rose-400',
    'from-purple-400 to-pink-400',
    'from-indigo-400 to-purple-400',
    'from-blue-400 to-indigo-400',
    'from-teal-400 to-blue-400',
    'from-green-400 to-teal-400',
    'from-rose-400 to-pink-400'
  ];

  const handleDayClick = (dayIndex: number) => {
    setSelectedDay(selectedDay === dayIndex ? null : dayIndex);
  };

  return (
    <div className="mb-8">
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Week Overview</h2>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))}
              className="p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="font-semibold text-gray-700">Week {currentWeek}</span>
            <button 
              onClick={() => setCurrentWeek(currentWeek + 1)}
              className="p-2 rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-3">
          {workoutPlan.map((day, index) => (
            <div key={day.day} className="text-center">
              <div 
                className={`h-20 rounded-2xl bg-gradient-to-br ${colors[index]} flex items-center justify-center mb-2 shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:scale-105 ${
                  selectedDay === index ? 'ring-4 ring-pink-300 ring-opacity-50' : ''
                }`}
                onClick={() => handleDayClick(index)}
              >
                {day.isRest ? (
                  <Trophy size={24} className="text-white" />
                ) : (
                  <span className="text-white font-bold text-lg">{weekDays[index]}</span>
                )}
              </div>
              {/* <p className="text-sm font-medium text-gray-700">{weekDays[index]}</p> */}
              {/* <p className="text-xs text-gray-500 mt-1">
                {day.isRest ? 'Rest' : `${day.exercises.length} exercises`}
              </p> */}
            </div>
          ))}
        </div>
      </div>

      {/* Show selected day's workout */}
      {selectedDay !== null && (
        <div className="animate-fadeIn">
          <WorkoutDay workout={workoutPlan[selectedDay]} />
        </div>
      )}
    </div>
  );
};

export default WeekOverview;