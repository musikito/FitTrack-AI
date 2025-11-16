
import React from 'react';
import { Workout, NutritionLog, FeelingLog } from '../types';

interface DashboardProps {
  workouts: Workout[];
  nutritionLogs: NutritionLog[];
  feelingLogs: FeelingLog[];
}

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-surface rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-3">{title}</h3>
        <div className="text-text-secondary">{children}</div>
    </div>
);


export const Dashboard: React.FC<DashboardProps> = ({ workouts, nutritionLogs, feelingLogs }) => {
  const lastWorkout = workouts[workouts.length - 1];
  const lastFeeling = feelingLogs[feelingLogs.length - 1];
  const today = new Date().toLocaleDateString();
  const todayNutrition = nutritionLogs.filter(log => new Date(log.date).toLocaleDateString() === today);
  const totalCaloriesToday = todayNutrition.reduce((sum, log) => sum + log.totalCalories, 0);

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
      
      <Card title="Last Workout">
        {lastWorkout ? (
          <div>
            <p className="font-bold text-primary">{lastWorkout.name}</p>
            <p>{new Date(lastWorkout.date).toLocaleDateString()}</p>
            <ul className="mt-2 text-sm list-disc list-inside">
              {lastWorkout.exercises.slice(0, 3).map(ex => <li key={ex.id}>{ex.name}</li>)}
              {lastWorkout.exercises.length > 3 && <li>...and more</li>}
            </ul>
          </div>
        ) : (
          <p>No workouts logged yet.</p>
        )}
      </Card>
      
      <Card title="Today's Nutrition">
          <p className="text-2xl font-bold text-primary">{totalCaloriesToday.toLocaleString()} <span className="text-base font-normal text-text-secondary">kcal</span></p>
          <p>{todayNutrition.length} meals logged today.</p>
      </Card>
      
      <Card title="Latest Feeling">
        {lastFeeling ? (
          <div className="flex items-center space-x-4">
            <p className="text-xl">{lastFeeling.mood}</p>
            <div className="w-full bg-border rounded-full h-2.5">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: `${lastFeeling.energyLevel * 10}%` }}></div>
            </div>
            <p className="font-bold">{lastFeeling.energyLevel}/10</p>
          </div>
        ) : (
          <p>No feelings logged yet.</p>
        )}
      </Card>
    </div>
  );
};
