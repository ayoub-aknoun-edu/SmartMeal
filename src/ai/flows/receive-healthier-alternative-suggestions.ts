'use server';
/**
 * @fileOverview Provides healthier alternative suggestions to a user's meal choices based on their eating patterns.
 *
 * - getHealthierAlternativeSuggestions - A function that takes user eating patterns as input and returns healthier meal suggestions.
 * - HealthierAlternativeSuggestionsInput - The input type for the getHealthierAlternativeSuggestions function.
 * - HealthierAlternativeSuggestionsOutput - The return type for the getHealthierAlternativeSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthierAlternativeSuggestionsInputSchema = z.object({
  eatingPatterns: z
    .string()
    .describe(
      'A description of the user eating pattern, including typical meals, snacks, and beverages consumed throughout the week.'
    ),
  dietaryPreferences: z
    .string()
    .optional()
    .describe('The dietary preferences of the user, e.g., vegan, vegetarian, keto, paleo.'),
  allergies: z
    .string()
    .optional()
    .describe('Any food allergies the user may have.'),
});
export type HealthierAlternativeSuggestionsInput = z.infer<
  typeof HealthierAlternativeSuggestionsInputSchema
>;

const HealthierAlternativeSuggestionsOutputSchema = z.object({
  healthierAlternatives: z
    .string()
    .describe(
      'A list of healthier meal alternatives based on the user provided eating patterns, considering dietary preferences and allergies.'
    ),
});
export type HealthierAlternativeSuggestionsOutput = z.infer<
  typeof HealthierAlternativeSuggestionsOutputSchema
>;

export async function getHealthierAlternativeSuggestions(
  input: HealthierAlternativeSuggestionsInput
): Promise<HealthierAlternativeSuggestionsOutput> {
  return healthierAlternativeSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'healthierAlternativeSuggestionsPrompt',
  input: {schema: HealthierAlternativeSuggestionsInputSchema},
  output: {schema: HealthierAlternativeSuggestionsOutputSchema},
  prompt: `You are a nutrition expert. A user will provide their current eating patterns, dietary preferences, and allergies.

  Your task is to analyze these patterns and suggest healthier alternatives for their meals.
  Consider their preferences and allergies when making suggestions.

  Eating Patterns: {{{eatingPatterns}}}
  Dietary Preferences: {{{dietaryPreferences}}}
  Allergies: {{{allergies}}}

  Provide a list of specific, actionable, and healthier meal alternatives.
  Be concise.
  `,
});

const healthierAlternativeSuggestionsFlow = ai.defineFlow(
  {
    name: 'healthierAlternativeSuggestionsFlow',
    inputSchema: HealthierAlternativeSuggestionsInputSchema,
    outputSchema: HealthierAlternativeSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
