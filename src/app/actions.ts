
'use server';

import { generatePersonalizedMealPlans, GeneratePersonalizedMealPlansInput } from '@/ai/flows/generate-personalized-meal-plans';
import { getHealthierAlternativeSuggestions } from '@/ai/flows/receive-healthier-alternative-suggestions';
import { z } from 'zod';

const mealPlanSchema = z.object({
  age: z.coerce.number().min(1, "Age is required"),
  weight: z.coerce.number().min(1, "Weight is required"),
  height: z.coerce.number().min(1, "Height is required"),
  activityLevel: z.string().min(1, "Activity level is required"),
  dietaryRestrictions: z.string().optional(),
  cuisinePreferences: z.string().optional(),
  avoidIngredients: z.string().optional(),
  calorieGoal: z.coerce.number().min(1, "Calorie goal is required"),
  mealCount: z.coerce.number().min(1, "Meal count is required"),
});

export async function generateMealPlanAction(prevState: any, formData: FormData) {
  const validatedFields = mealPlanSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
    };
  }
  
  const data = validatedFields.data;

  try {
    const mealPlanInput: GeneratePersonalizedMealPlansInput = {
      userProfile: {
        age: data.age,
        weight: data.weight,
        height: data.height,
        activityLevel: data.activityLevel,
      },
      mealPreferences: {
        dietaryRestrictions: data.dietaryRestrictions || 'None',
        cuisinePreferences: data.cuisinePreferences || 'Any',
        avoidIngredients: data.avoidIngredients || 'None',
        calorieGoal: data.calorieGoal,
        mealCount: data.mealCount,
      },
    };

    const result = await generatePersonalizedMealPlans(mealPlanInput);
    return { message: 'success', data: result, errors: null };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred while generating the meal plan.', data: null, errors: null };
  }
}

const healthierAlternativeSchema = z.object({
    eatingPatterns: z.string().min(10, 'Please describe your meal in more detail.'),
});

export async function getHealthierAlternativeAction(prevState: any, formData: FormData) {
    const validatedFields = healthierAlternativeSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            message: 'Invalid form data.',
            errors: validatedFields.error.flatten().fieldErrors,
            data: null,
        };
    }

    try {
        const result = await getHealthierAlternativeSuggestions({
            eatingPatterns: validatedFields.data.eatingPatterns
        });
        return { message: 'success', data: result, errors: null };
    } catch (error) {
        console.error(error);
        return { message: 'Failed to get suggestions. Please try again.', data: null, errors: null };
    }
}
