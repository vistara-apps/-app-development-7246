import React from 'react';
import { Clock, Target } from 'lucide-react';

const HabitSuggestionCard = ({ habit, variant = 'default' }) => {
  if (!habit) return null;

  const isCompact = variant === 'compact';

  return (
    <div className={`glass-card rounded-lg p-6 animate-fade-in ${isCompact ? 'p-4' : ''}`}>
      <div className="text-center space-y-4">
        <div className="text-4xl">✨</div>
        
        <div>
          <h3 className={`font-semibold text-text-primary ${isCompact ? 'text-lg' : 'text-xl'}`}>
            {habit.name}
          </h3>
          <p className={`text-text-secondary mt-2 ${isCompact ? 'text-sm' : ''}`}>
            {habit.description}
          </p>
        </div>

        <div className="flex items-center justify-center space-x-4 text-sm text-text-secondary">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{habit.duration} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Target className="w-4 h-4" />
            <span>Micro-habit</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-md p-3">
          <p className="text-sm text-text-primary">
            Perfect for your current energy level! Take a moment to center yourself.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HabitSuggestionCard;