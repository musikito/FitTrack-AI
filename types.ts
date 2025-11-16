export interface Exercise {
  id: string;
  name: string;
  sets: string;
  reps: string;
  weight: string;
}

export interface Workout {
  id: string;
  date: string;
  name: string;
  exercises: Exercise[];
}

export interface FoodItem {
  id: string;
  name: string;
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
}

export interface NutritionLog {
  id:string;
  date: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  foodItems: FoodItem[];
  totalCalories: number;
}

export interface FeelingLog {
  id: string;
  date: string;
  mood: 'Happy' | 'Neutral' | 'Sad' | 'Anxious' | 'Energized' | 'Tired';
  energyLevel: number;
  notes: string;
}

export type AppView = 'dashboard' | 'log' | 'timer' | 'plans';

export enum PlanType {
    PPL = 'PPL',
    UpperLower = 'UpperLower',
    Hybrid = 'Hybrid'
}

// New types for AI-generated workout plans
export interface GeneratedExercise {
  name: string;
  sets: string;
  reps: string;
  instructions: string;
  imageUrl: string;
}

export interface WorkoutDay {
  dayName: string;
  exercises: GeneratedExercise[];
}

export type GeneratedWorkoutPlan = WorkoutDay[];