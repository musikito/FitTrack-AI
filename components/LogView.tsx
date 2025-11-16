import React, { useState, useEffect } from 'react';
import { Workout, Exercise, NutritionLog, FoodItem, FeelingLog } from '../types';
import { DumbbellIcon, PlateIcon, MoodIcon } from './icons';

type LogType = 'Workout' | 'Nutrition' | 'Feelings';

interface LogViewProps {
  onAddWorkout: (workout: Omit<Workout, 'id' | 'date'>) => void;
  onAddNutrition: (log: Omit<NutritionLog, 'id' | 'date' | 'totalCalories'>) => void;
  onAddFeeling: (log: Omit<FeelingLog, 'id' | 'date'>) => void;
  prefilledExercise: Omit<Exercise, 'id' | 'weight'> | null;
  onClearPrefilledExercise: () => void;
}

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
    <button onClick={onClick} className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold border-b-2 transition-colors ${active ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}>
        {icon}{label}
    </button>
);

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input {...props} className={`w-full bg-surface border border-border rounded-md px-3 py-2 text-text-primary focus:ring-2 focus:ring-primary focus:border-primary outline-none ${props.className}`} />
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (props) => (
    <select {...props} className="w-full bg-surface border border-border rounded-md px-3 py-2 text-text-primary focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
);

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
    <textarea {...props} rows={3} className="w-full bg-surface border border-border rounded-md px-3 py-2 text-text-primary focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
);

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = (props) => (
    <button {...props} className={`w-full px-4 py-2 bg-primary text-white font-semibold rounded-md hover:bg-primary-focus transition-colors disabled:bg-gray-500 ${props.className}`} />
);

const WorkoutForm: React.FC<{ 
    onAddWorkout: LogViewProps['onAddWorkout'],
    prefilledExercise: LogViewProps['prefilledExercise'],
    onClearPrefilledExercise: LogViewProps['onClearPrefilledExercise'],
}> = ({ onAddWorkout, prefilledExercise, onClearPrefilledExercise }) => {
    const [name, setName] = useState('');
    const [exercises, setExercises] = useState<Omit<Exercise, 'id'>[]>([{ name: '', sets: '', reps: '', weight: '' }]);
    
    useEffect(() => {
        if (prefilledExercise) {
            setExercises(prev => {
                const newExercise = { ...prefilledExercise, weight: '' };
                // If the form is in its initial empty state, replace it.
                if (prev.length === 1 && prev[0].name === '' && prev[0].sets === '' && prev[0].reps === '') {
                    return [newExercise];
                }
                // Otherwise, add the new exercise to the existing list.
                return [...prev, newExercise];
            });
            onClearPrefilledExercise();
        }
    }, [prefilledExercise, onClearPrefilledExercise]);

    const handleExerciseChange = (index: number, field: keyof Omit<Exercise, 'id'>, value: string) => {
        const newExercises = [...exercises];
        newExercises[index][field] = value;
        setExercises(newExercises);
    };

    const addExercise = () => setExercises([...exercises, { name: '', sets: '', reps: '', weight: '' }]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAddWorkout({ name, exercises: exercises.map(ex => ({...ex, id: crypto.randomUUID()})) });
        setName('');
        setExercises([{ name: '', sets: '', reps: '', weight: '' }]);
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input type="text" placeholder="Workout Name (e.g., Push Day)" value={name} onChange={e => setName(e.target.value)} required />
            {exercises.map((ex, index) => (
                <div key={index} className="p-3 bg-background rounded-md space-y-2 border border-border">
                    <Input type="text" placeholder="Exercise Name" value={ex.name} onChange={e => handleExerciseChange(index, 'name', e.target.value)} required/>
                    <div className="grid grid-cols-3 gap-2">
                        <Input type="text" placeholder="Sets" value={ex.sets} onChange={e => handleExerciseChange(index, 'sets', e.target.value)} required/>
                        <Input type="text" placeholder="Reps" value={ex.reps} onChange={e => handleExerciseChange(index, 'reps', e.target.value)} required/>
                        <Input type="text" placeholder="Weight (kg)" value={ex.weight} onChange={e => handleExerciseChange(index, 'weight', e.target.value)} required/>
                    </div>
                </div>
            ))}
            <button type="button" onClick={addExercise} className="w-full text-primary font-semibold py-2 rounded-md border-2 border-primary hover:bg-primary hover:text-white transition">Add Exercise</button>
            <Button type="submit">Log Workout</Button>
        </form>
    );
};


const NutritionForm: React.FC<{ onAddNutrition: LogViewProps['onAddNutrition'] }> = ({ onAddNutrition }) => {
    const [mealType, setMealType] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'>('Breakfast');
    const [foodItems, setFoodItems] = useState<Omit<FoodItem, 'id'>[]>([{ name: '', calories: '', protein: '', carbs: '', fat: '' }]);

    const handleFoodChange = (index: number, field: keyof Omit<FoodItem, 'id'>, value: string) => {
        const newItems = [...foodItems];
        newItems[index][field] = value;
        setFoodItems(newItems);
    };

    const addFoodItem = () => setFoodItems([...foodItems, { name: '', calories: '', protein: '', carbs: '', fat: '' }]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAddNutrition({ mealType, foodItems: foodItems.map(f => ({...f, id: crypto.randomUUID()})) });
        setMealType('Breakfast');
        setFoodItems([{ name: '', calories: '', protein: '', carbs: '', fat: '' }]);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Select value={mealType} onChange={e => setMealType(e.target.value as any)}>
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snack</option>
            </Select>
            {foodItems.map((food, index) => (
                <div key={index} className="p-3 bg-background rounded-md space-y-2 border border-border">
                    <Input type="text" placeholder="Food Name" value={food.name} onChange={e => handleFoodChange(index, 'name', e.target.value)} required/>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        <Input type="number" placeholder="Calories" value={food.calories} onChange={e => handleFoodChange(index, 'calories', e.target.value)} required/>
                        <Input type="number" placeholder="Protein (g)" value={food.protein} onChange={e => handleFoodChange(index, 'protein', e.target.value)} />
                        <Input type="number" placeholder="Carbs (g)" value={food.carbs} onChange={e => handleFoodChange(index, 'carbs', e.target.value)} />
                        <Input type="number" placeholder="Fat (g)" value={food.fat} onChange={e => handleFoodChange(index, 'fat', e.target.value)} />
                    </div>
                </div>
            ))}
            <button type="button" onClick={addFoodItem} className="w-full text-primary font-semibold py-2 rounded-md border-2 border-primary hover:bg-primary hover:text-white transition">Add Food Item</button>
            <Button type="submit">Log Nutrition</Button>
        </form>
    );
};

const FeelingsForm: React.FC<{ onAddFeeling: LogViewProps['onAddFeeling'] }> = ({ onAddFeeling }) => {
    const [mood, setMood] = useState<'Happy' | 'Neutral' | 'Sad' | 'Anxious' | 'Energized' | 'Tired'>('Neutral');
    const [energyLevel, setEnergyLevel] = useState(5);
    const [notes, setNotes] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAddFeeling({ mood, energyLevel, notes });
        setMood('Neutral');
        setEnergyLevel(5);
        setNotes('');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Mood</label>
                <Select value={mood} onChange={e => setMood(e.target.value as any)}>
                    <option>Happy</option>
                    <option>Neutral</option>
                    <option>Sad</option>
                    <option>Anxious</option>
                    <option>Energized</option>
                    <option>Tired</option>
                </Select>
            </div>
            <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Energy Level: {energyLevel}/10</label>
                <input type="range" min="1" max="10" value={energyLevel} onChange={e => setEnergyLevel(Number(e.target.value))} className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary" />
            </div>
            <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Notes</label>
                <Textarea placeholder="Any additional thoughts..." value={notes} onChange={e => setNotes(e.target.value)} />
            </div>
            <Button type="submit">Log Feelings</Button>
        </form>
    );
};

export const LogView: React.FC<LogViewProps> = ({ onAddWorkout, onAddNutrition, onAddFeeling, prefilledExercise, onClearPrefilledExercise }) => {
  const [activeTab, setActiveTab] = useState<LogType>('Workout');

  useEffect(() => {
    if (prefilledExercise) {
        setActiveTab('Workout');
    }
  }, [prefilledExercise]);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-text-primary mb-4">Log</h1>
      <div className="flex border-b border-border mb-4">
          <TabButton active={activeTab === 'Workout'} onClick={() => setActiveTab('Workout')} icon={<DumbbellIcon/>} label="Workout"/>
          <TabButton active={activeTab === 'Nutrition'} onClick={() => setActiveTab('Nutrition')} icon={<PlateIcon/>} label="Nutrition" />
          <TabButton active={activeTab === 'Feelings'} onClick={() => setActiveTab('Feelings')} icon={<MoodIcon/>} label="Feelings" />
      </div>
      <div className="mt-4">
        {activeTab === 'Workout' && <WorkoutForm onAddWorkout={onAddWorkout} prefilledExercise={prefilledExercise} onClearPrefilledExercise={onClearPrefilledExercise} />}
        {activeTab === 'Nutrition' && <NutritionForm onAddNutrition={onAddNutrition} />}
        {activeTab === 'Feelings' && <FeelingsForm onAddFeeling={onAddFeeling} />}
      </div>
    </div>
  );
};