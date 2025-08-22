import React from 'react';
import { Heart, Calendar } from 'lucide-react';
import { WorkoutDay as WorkoutDayType } from '../types/workout';
import ExerciseCard from './ExerciseCard';

interface WorkoutDayProps {
  workout: WorkoutDayType;
}

const WorkoutDay: React.FC<WorkoutDayProps> = ({ workout }) => {
  if (workout.isRest) {
    return (
      <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-8 text-center shadow-lg">
        <Heart size={48} className="text-pink-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{workout.day}</h2>
        <p className="text-xl text-pink-600 font-medium mb-4">{workout.focus}</p>
        <p className="text-gray-600">
          Self-care Sunday, beautiful! 🌸 Time for face masks, gentle stretches, bubble baths, and all the love you deserve! Remember, rest is just as important as working out. You're glowing from the inside out! ✨💕
        </p>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-8 mb-8 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <Calendar size={32} />
          <h2 className="text-3xl font-bold">{workout.day}</h2>
        </div>
        <p className="text-xl opacity-90">{workout.focus}</p>
        <div className="mt-4 flex items-center gap-2">
          <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">
            {workout.exercises.length} exercises
          </span>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {workout.exercises.map((exercise, index) => (
          <ExerciseCard key={exercise.id} exercise={exercise} index={index} />
        ))}
      </div>
    </div>
  );
};

export default WorkoutDay;