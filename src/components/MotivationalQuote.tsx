import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, RefreshCw } from 'lucide-react';
import { motivationalQuotes } from '../data/motivationalQuotes';

const MotivationalQuote: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % motivationalQuotes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % motivationalQuotes.length);
  };

  return (
    <div className="bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 rounded-3xl p-8 text-white shadow-lg mb-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white bg-opacity-10 rounded-full translate-y-12 -translate-x-12"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Heart size={24} className="text-pink-200" />
            <h3 className="text-xl font-bold">Daily Motivation</h3>
          </div>
          <button
            onClick={nextQuote}
            className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all duration-200"
          >
            <RefreshCw size={18} />
          </button>
        </div>
        
        <blockquote className="text-lg md:text-xl font-medium mb-3 leading-relaxed">
          "{motivationalQuotes[currentQuote].quote}"
        </blockquote>
        
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-pink-200" />
          <cite className="text-pink-200 font-medium">
            - {motivationalQuotes[currentQuote].author}
          </cite>
        </div>
      </div>
    </div>
  );
};

export default MotivationalQuote;