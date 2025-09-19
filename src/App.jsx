import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import EnergySlider from './components/EnergySlider';
import HabitSuggestionCard from './components/HabitSuggestionCard';
import ProgressMeter from './components/ProgressMeter';
import FeedbackButtons from './components/FeedbackButtons';
import PrimaryButton from './components/PrimaryButton';
import { usePaymentContext } from './hooks/usePaymentContext';
import { generateHabitSuggestion } from './utils/habitGenerator';

function App() {
  const [energyLevel, setEnergyLevel] = useState(50);
  const [currentHabit, setCurrentHabit] = useState(null);
  const [habitHistory, setHabitHistory] = useState([]);
  const [totalHabits, setTotalHabits] = useState(0);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasUsedFreeHabits, setHasUsedFreeHabits] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  const { createSession } = usePaymentContext();

  // Load data from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('habitHistory');
    const savedTotalHabits = localStorage.getItem('totalHabits');
    const savedTotalMinutes = localStorage.getItem('totalMinutes');
    const savedHasUsedFree = localStorage.getItem('hasUsedFreeHabits');

    if (savedHistory) {
      setHabitHistory(JSON.parse(savedHistory));
    }
    if (savedTotalHabits) {
      setTotalHabits(parseInt(savedTotalHabits));
    }
    if (savedTotalMinutes) {
      setTotalMinutes(parseInt(savedTotalMinutes));
    }
    if (savedHasUsedFree) {
      setHasUsedFreeHabits(JSON.parse(savedHasUsedFree));
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('habitHistory', JSON.stringify(habitHistory));
    localStorage.setItem('totalHabits', totalHabits.toString());
    localStorage.setItem('totalMinutes', totalMinutes.toString());
    localStorage.setItem('hasUsedFreeHabits', JSON.stringify(hasUsedFreeHabits));
  }, [habitHistory, totalHabits, totalMinutes, hasUsedFreeHabits]);

  const handleGenerateHabit = async () => {
    // Check if user has used free habits and needs to pay
    if (hasUsedFreeHabits && totalHabits % 5 === 0) {
      setShowPaywall(true);
      return;
    }

    setIsGenerating(true);
    try {
      const habit = await generateHabitSuggestion(energyLevel);
      setCurrentHabit(habit);
      setHasUsedFreeHabits(true);
    } catch (error) {
      console.error('Failed to generate habit:', error);
      // Fallback to static habit
      const fallbackHabit = getFallbackHabit(energyLevel);
      setCurrentHabit(fallbackHabit);
    } finally {
      setIsGenerating(false);
    }
  };

  const getFallbackHabit = (energy) => {
    const lowEnergyHabits = [
      { name: "Deep Breathing", description: "Take 5 deep breaths to center yourself", duration: 1 },
      { name: "Gentle Stretch", description: "Do a simple neck and shoulder stretch", duration: 2 },
      { name: "Mindful Moment", description: "Notice 3 things you can see, hear, and feel", duration: 1 }
    ];
    
    const mediumEnergyHabits = [
      { name: "Quick Walk", description: "Take a 2-minute walk around your space", duration: 2 },
      { name: "Gratitude Note", description: "Write down one thing you're grateful for", duration: 2 },
      { name: "Energy Check", description: "Rate your current mood and energy level", duration: 1 }
    ];
    
    const highEnergyHabits = [
      { name: "Power Pose", description: "Stand in a confident pose for 30 seconds", duration: 1 },
      { name: "Quick Exercise", description: "Do 10 jumping jacks or push-ups", duration: 2 },
      { name: "Creative Burst", description: "Spend 2 minutes brainstorming or doodling", duration: 2 }
    ];

    const habits = energy < 35 ? lowEnergyHabits : energy < 70 ? mediumEnergyHabits : highEnergyHabits;
    return habits[Math.floor(Math.random() * habits.length)];
  };

  const handleHabitComplete = (feedback) => {
    if (!currentHabit) return;

    const newHabitLog = {
      id: Date.now(),
      habit: currentHabit,
      energyLevel,
      feedback,
      timestamp: new Date().toISOString(),
    };

    setHabitHistory(prev => [newHabitLog, ...prev]);
    setTotalHabits(prev => prev + 1);
    setTotalMinutes(prev => prev + currentHabit.duration);
    setCurrentHabit(null);
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setShowPaywall(false);
      // Generate habit after successful payment
      await handleGenerateHabit();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const getEnergyLabel = (level) => {
    if (level < 35) return 'Low Energy';
    if (level < 70) return 'Medium Energy';
    return 'High Energy';
  };

  const getEnergyColor = (level) => {
    if (level < 35) return 'text-blue-400';
    if (level < 70) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Energy Flow
          </h1>
          <p className="text-text-secondary">
            Sync your energy, master your day with micro-habits
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-primary">{totalHabits}</div>
            <div className="text-sm text-text-secondary">Habits Completed</div>
          </div>
          <div className="glass-card rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent">{totalMinutes}</div>
            <div className="text-sm text-text-secondary">Minutes Invested</div>
          </div>
        </div>

        {/* Energy Level Selector */}
        <div className="glass-card rounded-lg p-6 space-y-4">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">How's your energy?</h2>
            <div className={`text-lg font-medium ${getEnergyColor(energyLevel)}`}>
              {getEnergyLabel(energyLevel)}
            </div>
          </div>
          <EnergySlider value={energyLevel} onChange={setEnergyLevel} />
        </div>

        {/* Habit Suggestion */}
        {!currentHabit && !showPaywall && (
          <div className="text-center">
            <PrimaryButton 
              onClick={handleGenerateHabit}
              disabled={isGenerating}
              className="w-full"
            >
              {isGenerating ? 'Generating your perfect habit...' : 'Get My Micro-Habit'}
            </PrimaryButton>
          </div>
        )}

        {/* Paywall */}
        {showPaywall && (
          <div className="glass-card rounded-lg p-6 text-center space-y-4 animate-slide-up">
            <div className="text-2xl">✨</div>
            <h3 className="text-xl font-semibold">Unlock More Habits</h3>
            <p className="text-text-secondary">
              Get personalized AI-generated habits for just $0.001
            </p>
            <div className="space-y-3">
              <PrimaryButton onClick={handlePayment} className="w-full">
                Unlock for $0.001
              </PrimaryButton>
              <button 
                onClick={() => setShowPaywall(false)}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                Use free habit instead
              </button>
            </div>
          </div>
        )}

        {/* Current Habit */}
        {currentHabit && (
          <div className="animate-slide-up">
            <HabitSuggestionCard habit={currentHabit} />
            <div className="mt-4">
              <FeedbackButtons onFeedback={handleHabitComplete} />
            </div>
          </div>
        )}

        {/* Progress Visualization */}
        {totalHabits > 0 && (
          <ProgressMeter 
            totalHabits={totalHabits} 
            totalMinutes={totalMinutes} 
          />
        )}

        {/* Recent Habits */}
        {habitHistory.length > 0 && (
          <div className="glass-card rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Habits</h3>
            <div className="space-y-3">
              {habitHistory.slice(0, 3).map((log) => (
                <div key={log.id} className="flex items-center justify-between py-2 border-b border-white/10 last:border-b-0">
                  <div>
                    <div className="font-medium">{log.habit.name}</div>
                    <div className="text-sm text-text-secondary">
                      {new Date(log.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-accent">{log.habit.duration}m</div>
                    <div className="text-xs text-text-secondary">
                      {log.feedback === 'positive' ? '👍' : '👎'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default App;