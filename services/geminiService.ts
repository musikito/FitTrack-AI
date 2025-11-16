import { GoogleGenAI, Type, Modality } from "@google/genai";
import { PlanType, GeneratedWorkoutPlan } from "../types";

const workoutPlanSchema = {
    type: Type.OBJECT,
    properties: {
        plan: {
            type: Type.ARRAY,
            description: "The array of workout days in the plan.",
            items: {
                type: Type.OBJECT,
                properties: {
                    dayName: { type: Type.STRING, description: "The name of the workout day (e.g., 'Push Day 1', 'Upper A')." },
                    exercises: {
                        type: Type.ARRAY,
                        description: "The list of exercises for this day.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING, description: "The name of the exercise." },
                                sets: { type: Type.STRING, description: "The recommended number of sets (e.g., '3-4')." },
                                reps: { type: Type.STRING, description: "The recommended rep range (e.g., '8-12')." },
                                instructions: { type: Type.STRING, description: "Clear, step-by-step instructions on how to perform the exercise." },
                                imagePrompt: { 
                                    type: Type.STRING,
                                    description: "A detailed, descriptive prompt for an image generation model to create a realistic photo of this exercise. E.g., 'A fit person performing a barbell bench press with correct form in a modern gym, close-up view'."
                                }
                            },
                            required: ["name", "sets", "reps", "instructions", "imagePrompt"]
                        }
                    }
                },
                required: ["dayName", "exercises"]
            }
        }
    },
    required: ["plan"]
};


const getPrompt = (planType: PlanType): string => {
    switch (planType) {
        case PlanType.PPL:
            return `Create a detailed Push/Pull/Legs (PPL) workout split designed for high frequency (6 days a week). 
            For each day, list 5-6 exercises with recommended sets and rep ranges for muscle hypertrophy. 
            The structure should be Push, Pull, Legs, Push, Pull, Legs, Rest. 
            Provide detailed instructions for each exercise and a prompt for an image generation model.
            Format the response as a valid JSON object that adheres to the provided schema.`;
        case PlanType.UpperLower:
            return `Create a detailed 4-day Upper/Lower workout split for balanced muscle development. Focus on compound movements. 
            For each workout day (Upper A, Lower A, Upper B, Lower B), list 5-6 exercises with recommended sets, rep ranges, and detailed instructions. 
            Also provide a prompt for an image generation model for each exercise.
            Format the response as a valid JSON object that adheres to the provided schema.`;
        case PlanType.Hybrid:
            return `Create a detailed 5-day hybrid workout split that combines powerlifting principles with bodybuilding for aesthetics. 
            The split should be: Day 1: Power Upper (Strength Focus), Day 2: Power Lower (Strength Focus), Day 3: Rest, Day 4: Bodybuilding Push, Day 5: Bodybuilding Pull, Day 6: Bodybuilding Legs, Day 7: Rest. 
            For power days, focus on low reps (3-5). For bodybuilding days, focus on higher reps (8-12). 
            List specific exercises, sets, reps, and detailed instructions for each day. Also provide a prompt for an image generation model for each exercise.
            Format the response as a valid JSON object that adheres to the provided schema.`;
    }
};

const generateExerciseImage = async (ai: GoogleGenAI, prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [{ text: prompt }] },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        return ''; // Return empty string if no image found
    } catch (error) {
        console.error('Error generating exercise image:', error);
        return ''; // Return empty string on error
    }
};

export const generateWorkoutPlan = async (planType: PlanType): Promise<GeneratedWorkoutPlan> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable is not set.");
    }
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
        // 1. Get the structured workout plan with image prompts
        const textResponse = await ai.models.generateContent({
            model: "gemini-2.5-pro", // Using a more powerful model for better JSON adherence
            contents: getPrompt(planType),
            config: {
                responseMimeType: "application/json",
                responseSchema: workoutPlanSchema,
            },
        });

        const planData = JSON.parse(textResponse.text);
        const workoutDays: any[] = planData.plan;

        if (!workoutDays || workoutDays.length === 0) {
            throw new Error("AI returned an empty or invalid plan structure.");
        }

        // 2. Generate images for each exercise concurrently
        const processedPlan = await Promise.all(
            workoutDays.map(async (day) => {
                const exercisesWithImages = await Promise.all(
                    day.exercises.map(async (exercise: any) => {
                        const imageUrl = await generateExerciseImage(ai, exercise.imagePrompt);
                        return {
                            name: exercise.name,
                            sets: exercise.sets,
                            reps: exercise.reps,
                            instructions: exercise.instructions,
                            imageUrl: imageUrl,
                        };
                    })
                );
                return {
                    dayName: day.dayName,
                    exercises: exercisesWithImages,
                };
            })
        );

        return processedPlan;

    } catch (error) {
        console.error(`Error generating ${planType} plan:`, error);
        throw new Error("An error occurred while generating the workout plan. Please try again.");
    }
};