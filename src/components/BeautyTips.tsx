import React, { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { beautyTips, wellnessTips } from '../data/motivationalQuotes';

const BeautyTips: React.FC = () => {
  const [currentTip, setCurrentTip] = useState(0);
  const [activeTab, setActiveTab] = useState<'beauty' | 'wellness'>('beauty');
  
  const tips = activeTab === 'beauty' ? beautyTips : wellnessTips;

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length);
  };

  const prevTip = () => {
    setCurrentTip((prev) => (prev - 1 + tips.length) % tips.length);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={() => {
            setActiveTab('beauty');
            setCurrentTip(0);
          }}
          className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
            activeTab === 'beauty'
              ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg'
              : 'bg-pink-100 text-pink-600 hover:bg-pink-200'
          }`}
        >
          <Sparkles size={18} className="inline mr-2" />
          Beauty Tips
        </button>
        <button
          onClick={() => {
            setActiveTab('wellness');
            setCurrentTip(0);
          }}
          className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
            activeTab === 'wellness'
              ? 'bg-gradient-to-r from-purple-400 to-pink-400 text-white shadow-lg'
              : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
          }`}
        >
          <Star size={18} className="inline mr-2" />
          Wellness Tips
        </button>
      </div>

      <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 relative">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevTip}
            className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 text-pink-500"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="text-center flex-1 mx-4">
            <h4 className="text-lg font-bold text-gray-800 mb-2">
              {tips[currentTip].title}
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {tips[currentTip].tip}
            </p>
          </div>
          
          <button
            onClick={nextTip}
            className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 text-pink-500"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="flex justify-center gap-2 mt-4">
          {tips.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTip(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentTip
                  ? activeTab === 'beauty' 
                    ? 'bg-pink-400 w-6' 
                    : 'bg-purple-400 w-6'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BeautyTips;