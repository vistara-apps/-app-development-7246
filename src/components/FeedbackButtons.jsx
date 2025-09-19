import React from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

const FeedbackButtons = ({ onFeedback, variant = 'default' }) => {
  return (
    <div className="flex space-x-4 justify-center">
      <button
        onClick={() => onFeedback('positive')}
        className="flex items-center space-x-2 px-6 py-3 bg-green-600/20 hover:bg-green-600/30 border border-green-600/30 rounded-lg transition-all duration-200 hover:scale-105"
      >
        <ThumbsUp className="w-5 h-5 text-green-400" />
        <span className="text-green-400 font-medium">Helpful</span>
      </button>
      
      <button
        onClick={() => onFeedback('negative')}
        className="flex items-center space-x-2 px-6 py-3 bg-red-600/20 hover:bg-red-600/30 border border-red-600/30 rounded-lg transition-all duration-200 hover:scale-105"
      >
        <ThumbsDown className="w-5 h-5 text-red-400" />
        <span className="text-red-400 font-medium">Not helpful</span>
      </button>
    </div>
  );
};

export default FeedbackButtons;