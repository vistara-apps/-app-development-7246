import React from 'react';

const EnergySlider = ({ value, onChange }) => {
  const getGradientColor = (val) => {
    if (val < 35) return 'from-blue-500 to-blue-600';
    if (val < 70) return 'from-yellow-500 to-orange-500';
    return 'from-green-500 to-emerald-600';
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-3 bg-surface rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, 
              #3b82f6 0%, 
              #eab308 50%, 
              #10b981 100%)`
          }}
        />
        <div 
          className={`absolute top-1/2 w-6 h-6 bg-gradient-to-r ${getGradientColor(value)} rounded-full shadow-lg transform -translate-y-1/2 -translate-x-1/2 energy-glow transition-all duration-200`}
          style={{ left: `${value}%` }}
        />
      </div>
      
      <div className="flex justify-between text-sm text-text-secondary">
        <span>😴 Low</span>
        <span>😐 Medium</span>
        <span>⚡ High</span>
      </div>
    </div>
  );
};

export default EnergySlider;