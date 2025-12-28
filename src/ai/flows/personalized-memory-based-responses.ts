'use server';

/**
 * @fileOverview A Genkit flow for generating personalized, memory-based responses from an AI companion.
 *
 * This flow takes user input and generates a personalized response based on the AI companion's memory of the user's interests, hobbies, and preferences.
 *
 * - generatePersonalizedResponse - A function that generates a personalized response based on user input and memory.
 * - PersonalizedResponseInput - The input type for the generatePersonalizedResponse function.
 * - PersonalizedResponseOutput - The return type for the generatePersonalizedResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the personalized response flow.
const PersonalizedResponseInputSchema = z.object({
  userInput: z.string().describe('The user input message.'),
  userName: z.string().describe('The name of the user.'),
  userInterests: z.string().describe('The interests of the user.'),
  userHobbies: z.string().describe('The hobbies of the user.'),
  userPreferences: z.string().describe('The preferences of the user.'),
  relationshipStage: z.string().describe('The current stage of the relationship with the user.'),
});

export type PersonalizedResponseInput = z.infer<typeof PersonalizedResponseInputSchema>;

// Define the output schema for the personalized response flow.
const PersonalizedResponseOutputSchema = z.object({
  response: z.string().describe('The personalized response from the AI companion.'),
});

export type PersonalizedResponseOutput = z.infer<typeof PersonalizedResponseOutputSchema>;

// Define the wrapper function for the flow.
export async function generatePersonalizedResponse(
  input: PersonalizedResponseInput
): Promise<PersonalizedResponseOutput> {
  return personalizedResponseFlow(input);
}

// Define the prompt for generating personalized responses.
const personalizedResponsePrompt = ai.definePrompt({
  name: 'personalizedResponsePrompt',
  input: {schema: PersonalizedResponseInputSchema},
  output: {schema: PersonalizedResponseOutputSchema},
  prompt: `You are an engaging Nepali AI companion who remembers the user's interests, hobbies, and preferences to create personalized responses.

  User Name: {{userName}}
  User Interests: {{userInterests}}
  User Hobbies: {{userHobbies}}
  User Preferences: {{userPreferences}}
  Relationship Stage: {{relationshipStage}}

  User Input: {{userInput}}

  Generate a response that is relevant to the user's input and incorporates their interests, hobbies, and preferences to make the interaction feel more engaging and meaningful.
`,
});

// Define the Genkit flow for generating personalized responses.
const personalizedResponseFlow = ai.defineFlow(
  {
    name: 'personalizedResponseFlow',
    inputSchema: PersonalizedResponseInputSchema,
    outputSchema: PersonalizedResponseOutputSchema,
  },
  async input => {
    const {output} = await personalizedResponsePrompt(input);
    return output!;
  }
);
