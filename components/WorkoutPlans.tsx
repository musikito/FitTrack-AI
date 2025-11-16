import React, { useState, useCallback } from 'react';
import { generateWorkoutPlan } from '../services/geminiService';
import { PlanType, GeneratedWorkoutPlan, GeneratedExercise, Exercise } from '../types';

const ExerciseCard: React.FC<{ exercise: GeneratedExercise; onLog: (exercise: Omit<Exercise, 'id' | 'weight'>) => void; }> = ({ exercise, onLog }) => (
    <div className="bg-background rounded-lg overflow-hidden border border-border transition-shadow hover:shadow-lg flex flex-col">
        {exercise.imageUrl ? (
            <img src={exercise.imageUrl} alt={`Image of ${exercise.name}`} className="w-full h-48 object-cover" />
        ) : (
            <div className="w-full h-48 bg-slate-800 flex items-center justify-center">
                <p className="text-text-secondary">Image not available</p>
            </div>
        )}
        <div className="p-4 flex-grow flex flex-col">
            <h4 className="font-bold text-lg text-text-primary">{exercise.name}</h4>
            <p className="text-primary font-semibold my-1">{exercise.sets} sets x {exercise.reps} reps</p>
            <details className="mt-2 text-sm text-text-secondary flex-grow">
                <summary className="cursor-pointer font-medium text-text-primary hover:text-primary outline-none focus:ring-2 focus:ring-primary rounded">View Instructions</summary>
                <p className="mt-2 prose prose-sm prose-invert max-w-none">{exercise.instructions}</p>
            </details>
            <button 
              onClick={() => onLog({ name: exercise.name, sets: exercise.sets, reps: exercise.reps })}
              className="mt-4 w-full px-3 py-2 bg-secondary text-white font-semibold rounded-md hover:bg-slate-600 transition-colors text-sm"
            >
              Log Exercise
            </button>
        </div>
    </div>
);


const GeneratedPlanDisplay: React.FC<{ plan: GeneratedWorkoutPlan; onLogExercise: (exercise: Omit<Exercise, 'id' | 'weight'>) => void; }> = ({ plan, onLogExercise }) => (
    <div className="mt-6 space-y-8">
        {plan.map((day, index) => (
            <div key={index} className="bg-surface/50 p-4 rounded-lg">
                <h3 className="text-2xl font-bold text-primary mb-4 border-b-2 border-primary pb-2">{day.dayName}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {day.exercises.map((exercise, exIndex) => (
                        <ExerciseCard key={exIndex} exercise={exercise} onLog={onLogExercise} />
                    ))}
                </div>
            </div>
        ))}
    </div>
);


const PlanCard: React.FC<{
  title: string;
  description: string;
  planType: PlanType;
  onGenerate: (planType: PlanType) => void;
  isLoading: boolean;
  generatedPlan: GeneratedWorkoutPlan | null;
  onLogExercise: (exercise: Omit<Exercise, 'id' | 'weight'>) => void;
}> = ({ title, description, planType, onGenerate, isLoading, generatedPlan, onLogExercise }) => {
  return (
    <div className="bg-surface rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
      <p className="text-text-secondary mb-4">{description}</p>
      
      <button
        onClick={() => onGenerate(planType)}
        disabled={isLoading}
        className="w-full px-4 py-2 bg-primary text-white font-semibold rounded-md hover:bg-primary-focus transition-colors disabled:bg-secondary disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {isLoading ? 'Generating Plan...' : 'Generate Plan'}
      </button>

      {generatedPlan && <GeneratedPlanDisplay plan={generatedPlan} onLogExercise={onLogExercise} />}
    </div>
  );
};


export const WorkoutPlans: React.FC<{ onLogExercise: (exercise: Omit<Exercise, 'id' | 'weight'>) => void; }> = ({ onLogExercise }) => {
    const [loadingStates, setLoadingStates] = useState<Record<PlanType, boolean>>({
        [PlanType.PPL]: false,
        [PlanType.UpperLower]: false,
        [PlanType.Hybrid]: false,
    });
    const [generatedPlans, setGeneratedPlans] = useState<Record<PlanType, GeneratedWorkoutPlan | null>>({
        [PlanType.PPL]: null,
        [PlanType.UpperLower]: null,
        [PlanType.Hybrid]: null,
    });
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async (planType: PlanType) => {
        setLoadingStates(prev => ({ ...prev, [planType]: true }));
        setGeneratedPlans(prev => ({ ...prev, [planType]: null }));
        setError(null);
        try {
            const plan = await generateWorkoutPlan(planType);
            setGeneratedPlans(prev => ({...prev, [planType]: plan }));
        } catch (err: any) {
            setError(err.message || 'Failed to generate plan.');
        } finally {
            setLoadingStates(prev => ({ ...prev, [planType]: false }));
        }
    }, []);

    return (
        <div className="p-4 space-y-6">
            <h1 className="text-3xl font-bold text-text-primary">AI Workout Plans</h1>
            <p className="text-text-secondary">Let AI generate a workout plan tailored to your goals. Select a split to get started.</p>

            {error && <div className="bg-red-500/20 text-red-300 p-3 rounded-md border border-red-500/50">{error}</div>}

            <PlanCard 
                title="Push/Pull/Legs (PPL)"
                description="A 6-day split for high-frequency training, ideal for maximizing muscle hypertrophy."
                planType={PlanType.PPL}
                onGenerate={handleGenerate}
                isLoading={loadingStates[PlanType.PPL]}
                generatedPlan={generatedPlans[PlanType.PPL]}
                onLogExercise={onLogExercise}
            />
            <PlanCard 
                title="Upper/Lower Split"
                description="A 4-day split for balanced development, focusing on strength and muscle growth across the whole body."
                planType={PlanType.UpperLower}
                onGenerate={handleGenerate}
                isLoading={loadingStates[PlanType.UpperLower]}
                generatedPlan={generatedPlans[PlanType.UpperLower]}
                onLogExercise={onLogExercise}
            />
            <PlanCard 
                title="5-Day Hybrid Split"
                description="Combines powerlifting for strength on main lifts with bodybuilding for aesthetics and muscle definition."
                planType={PlanType.Hybrid}
                onGenerate={handleGenerate}
                isLoading={loadingStates[PlanType.Hybrid]}
                generatedPlan={generatedPlans[PlanType.Hybrid]}
                onLogExercise={onLogExercise}
            />
        </div>
    );
};