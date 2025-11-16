import React, { useState, useEffect, useCallback } from 'react';
import { AppView, Workout, NutritionLog, FeelingLog, Exercise } from './types';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { LogView } from './components/LogView';
import { Timer } from './components/Timer';
import { WorkoutPlans } from './components/WorkoutPlans';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  
  const [workouts, setWorkouts] = useState<Workout[]>(() => {
    const saved = localStorage.getItem('workouts');
    return saved ? JSON.parse(saved) : [];
  });
  const [nutritionLogs, setNutritionLogs] = useState<NutritionLog[]>(() => {
    const saved = localStorage.getItem('nutritionLogs');
    return saved ? JSON.parse(saved) : [];
  });
  const [feelingLogs, setFeelingLogs] = useState<FeelingLog[]>(() => {
    const saved = localStorage.getItem('feelingLogs');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [prefilledExercise, setPrefilledExercise] = useState<Omit<Exercise, 'id' | 'weight'> | null>(null);

  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    localStorage.setItem('nutritionLogs', JSON.stringify(nutritionLogs));
  }, [nutritionLogs]);
  
  useEffect(() => {
    localStorage.setItem('feelingLogs', JSON.stringify(feelingLogs));
  }, [feelingLogs]);

  const handleAddWorkout = useCallback((workoutData: Omit<Workout, 'id' | 'date'>) => {
    const newWorkout: Workout = {
      ...workoutData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setWorkouts(prev => [...prev, newWorkout]);
    alert("Workout logged successfully!");
  }, []);

  const handleAddNutrition = useCallback((logData: Omit<NutritionLog, 'id' | 'date' | 'totalCalories'>) => {
    const totalCalories = logData.foodItems.reduce((sum, item) => sum + (Number(item.calories) || 0), 0);
    const newLog: NutritionLog = {
      ...logData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      totalCalories,
    };
    setNutritionLogs(prev => [...prev, newLog]);
    alert("Nutrition logged successfully!");
  }, []);
  
  const handleAddFeeling = useCallback((logData: Omit<FeelingLog, 'id' | 'date'>) => {
    const newLog: FeelingLog = {
      ...logData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setFeelingLogs(prev => [...prev, newLog]);
    alert("Feelings logged successfully!");
  }, []);

  const handleLogExerciseFromPlan = useCallback((exercise: Omit<Exercise, 'id' | 'weight'>) => {
    setPrefilledExercise(exercise);
    setActiveView('log');
  }, []);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard workouts={workouts} nutritionLogs={nutritionLogs} feelingLogs={feelingLogs} />;
      case 'log':
        return <LogView 
                  onAddWorkout={handleAddWorkout} 
                  onAddNutrition={handleAddNutrition} 
                  onAddFeeling={handleAddFeeling}
                  prefilledExercise={prefilledExercise}
                  onClearPrefilledExercise={() => setPrefilledExercise(null)}
                />;
      case 'timer':
        return <Timer />;
      case 'plans':
        return <WorkoutPlans onLogExercise={handleLogExerciseFromPlan} />;
      default:
        return <Dashboard workouts={workouts} nutritionLogs={nutritionLogs} feelingLogs={feelingLogs} />;
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <main className="pb-20">
        {renderView()}
      </main>
      <BottomNav activeView={activeView} setActiveView={setActiveView} />
    </div>
  );
};

export default App;