import React from 'react';
import { TrendingUp, Clock } from 'lucide-react';

const ProgressMeter = ({ totalHabits, totalMinutes, variant = 'circular' }) => {
  const getProgressLevel = () => {
    if (totalHabits < 5) return { level: 'Beginner', color: 'text-blue-400', progress: (totalHabits / 5) * 100 };
    if (totalHabits < 20) return { level: 'Developing', color: 'text-yellow-400', progress: ((totalHabits - 5) / 15) * 100 };
    if (totalHabits < 50) return { level: 'Consistent', color: 'text-green-400', progress: ((totalHabits - 20) / 30) * 100 };
    return { level: 'Master', color: 'text-purple-400', progress: 100 };
  };

  const { level, color, progress } = getProgressLevel();

  if (variant === 'bar') {
    return (
      <div className="glass-card rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Progress</h3>
          <span className={`text-sm font-medium ${color}`}>{level}</span>
        </div>
        
        <div className="w-full bg-surface rounded-full h-3 mb-4">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="text-sm text-text-secondary text-center">
          {progress < 100 ? `${Math.ceil((100 - progress) / 20)} more habits to next level` : 'You\'ve mastered micro-habits!'}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4 text-center">Your Impact</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-primary/20 rounded-full mx-auto mb-2">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <div className="text-2xl font-bold text-primary">{totalHabits}</div>
          <div className="text-sm text-text-secondary">Habits</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full mx-auto mb-2">
            <Clock className="w-6 h-6 text-accent" />
          </div>
          <div className="text-2xl font-bold text-accent">{totalMinutes}</div>
          <div className="text-sm text-text-secondary">Minutes</div>
        </div>
      </div>

      <div className="text-center">
        <div className={`text-lg font-semibold ${color}`}>{level}</div>
        <div className="text-sm text-text-secondary">
          Small steps, big impact!
        </div>
      </div>
    </div>
  );
};

export default ProgressMeter;