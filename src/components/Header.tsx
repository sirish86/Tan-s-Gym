import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 text-white py-12 px-4 rounded-b-3xl shadow-2xl">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles size={40} className="text-pink-200" />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent">
            Tan's Gym Timetable
          </h1>
          <Heart size={40} className="text-pink-200" />
        </div>
        <p className="text-xl opacity-90 mb-2">Your Personal Fitness Journey</p>
        <p className="text-pink-100">Strong, Beautiful & Confident • Society Gym Edition</p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
            <span className="text-sm font-medium">💪 Strong & Beautiful</span>
          </div>
          <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
            <span className="text-sm font-medium">✨ Glow Up Journey</span>
          </div>
          <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
            <span className="text-sm font-medium">💕 Self-Care Sunday</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;