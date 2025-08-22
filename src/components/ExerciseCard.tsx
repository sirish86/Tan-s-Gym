import React, { useState } from 'react';
import { Check, Clock, Dumbbell, Weight, Heart } from 'lucide-react';
import { Exercise } from '../types/workout';

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, index }) => {
  const [completed, setCompleted] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${completed ? 'ring-2 ring-pink-400' : ''}`}>
      <div className="relative">
        <img 
          src={exercise.image} 
          alt={exercise.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3">
          <div className={`p-2 rounded-full ${exercise.equipment === 'dumbbell' ? 'bg-pink-500' : 'bg-purple-500'} text-white`}>
            {exercise.equipment === 'dumbbell' ? <Dumbbell size={16} /> : <Weight size={16} />}
          </div>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm font-medium">
            {exercise.muscleGroup}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800">{exercise.name}</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setLiked(!liked)}
              className={`p-2 rounded-full transition-all duration-200 ${
                liked 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-gray-100 text-gray-400 hover:bg-pink-100 hover:text-pink-500'
              }`}
            >
              <Heart size={16} />
            </button>
            <button
              onClick={() => setCompleted(!completed)}
              className={`p-2 rounded-full transition-all duration-200 ${
                completed 
                  ? 'bg-pink-500 text-white' 
                  : 'bg-gray-100 text-gray-400 hover:bg-pink-100 hover:text-pink-500'
              }`}
            >
              <Check size={18} />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">{exercise.sets}</span>
            </div>
            <span className="text-gray-600 text-sm">sets</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-800">{exercise.reps}</span>
            <span className="text-gray-600 text-sm">reps</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-gray-500" />
            <span className="text-gray-600 text-sm">{exercise.rest}</span>
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-xl p-4">
          <h4 className="font-semibold text-gray-800 mb-2">Instructions:</h4>
          <ul className="space-y-1">
            {exercise.instructions.map((instruction, i) => (
              <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                <span className="text-pink-500 font-bold">•</span>
                {instruction}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ExerciseCard;