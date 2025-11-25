'use server';

/**
 * @fileOverview Generates personalized weekly meal plans based on user dietary preferences, restrictions, and goals.
 *
 * - generatePersonalizedMealPlans - A function that generates personalized weekly meal plans.
 * - GeneratePersonalizedMealPlansInput - The input type for the generatePersonalizedMealPlans function.
 * - GeneratePersonalizedMealPlansOutput - The return type for the generatePersonalizedMealPlans function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MealPreferencesSchema = z.object({
  dietaryRestrictions: z.string().describe('List of dietary restrictions like allergies, food sensitivities, or medical conditions.'),
  cuisinePreferences: z.string().describe('Preferred cuisine types (e.g., Italian, Mexican, Asian).'),
  avoidIngredients: z.string().describe('List of ingredients to avoid.'),
  calorieGoal: z.number().describe('Desired daily calorie intake.'),
  mealCount: z.number().describe('Number of meals desired per day (breakfast, lunch, dinner, snacks).'),
});

const GeneratePersonalizedMealPlansInputSchema = z.object({
  userProfile: z.object({
    age: z.number().describe('Age of the user.'),
    weight: z.number().describe('Weight of the user in kilograms.'),
    height: z.number().describe('Height of the user in centimeters.'),
    activityLevel: z.string().describe('Activity level of the user (sedentary, lightly active, moderately active, very active, extra active).'),
  }).describe('User profile information including age, weight, height and activity level.'),
  mealPreferences: MealPreferencesSchema.describe('User meal preferences including dietary restrictions, cuisine preferences, and ingredients to avoid.'),
});
export type GeneratePersonalizedMealPlansInput = z.infer<typeof GeneratePersonalizedMealPlansInputSchema>;

const MealPlanSchema = z.object({
  day: z.string().describe('Day of the week'),
  meals: z.array(z.string()).describe('Array of meals for the day'),
});

const GeneratePersonalizedMealPlansOutputSchema = z.object({
  weeklyMealPlan: z.array(MealPlanSchema).describe('A personalized weekly meal plan based on user preferences.'),
  totalCalories: z.number().describe('The total calories for the entire week.'),
});

export type GeneratePersonalizedMealPlansOutput = z.infer<typeof GeneratePersonalizedMealPlansOutputSchema>;

export async function generatePersonalizedMealPlans(input: GeneratePersonalizedMealPlansInput): Promise<GeneratePersonalizedMealPlansOutput> {
  return generatePersonalizedMealPlansFlow(input);
}

const generateMealPlanPrompt = ai.definePrompt({
  name: 'generateMealPlanPrompt',
  input: {schema: GeneratePersonalizedMealPlansInputSchema},
  output: {schema: GeneratePersonalizedMealPlansOutputSchema},
  prompt: `You are a highly skilled meal planning assistant. You will generate a personalized weekly meal plan based on the user's profile and preferences.

  User Profile:
  Age: {{{userProfile.age}}}
  Weight: {{{userProfile.weight}}} kg
  Height: {{{userProfile.height}}} cm
  Activity Level: {{{userProfile.activityLevel}}}

  Meal Preferences:
  Dietary Restrictions: {{{mealPreferences.dietaryRestrictions}}}
  Cuisine Preferences: {{{mealPreferences.cuisinePreferences}}}
  Avoid Ingredients: {{{mealPreferences.avoidIngredients}}}
  Calorie Goal: {{{mealPreferences.calorieGoal}}} calories
  Number of Meals: {{{mealPreferences.mealCount}}} meals per day

  Generate a weekly meal plan that adheres to these preferences and goals. Make sure to provide distinct meals for each day.
  Return the meal plan in JSON format.
  Ensure the weekly meal plan includes the day of the week and array of meals.
  Make sure the entire weeks total calories are correct given the number of meals and the calorie goal.`, 
});

const generatePersonalizedMealPlansFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedMealPlansFlow',
    inputSchema: GeneratePersonalizedMealPlansInputSchema,
    outputSchema: GeneratePersonalizedMealPlansOutputSchema,
  },
  async input => {
    const {output} = await generateMealPlanPrompt(input);
    return output!;
  }
);
