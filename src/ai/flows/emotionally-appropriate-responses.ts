'use server';
/**
 * @fileOverview A Genkit flow to generate emotionally appropriate responses from an AI companion.
 *
 * - generateEmotionallyAppropriateResponse - A function that generates an emotionally appropriate response based on user's emotional state and relationship history.
 * - EmotionallyAppropriateResponseInput - The input type for the generateEmotionallyAppropriateResponse function.
 * - EmotionallyAppropriateResponseOutput - The return type for the generateEmotionallyAppropriateResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionallyAppropriateResponseInputSchema = z.object({
  relationshipStage: z
    .string()
    .describe("The current stage of the relationship between the user and the AI companion (e.g., 'getting_to_know', 'building_connection')."),
  userEmotionalState: z.string().describe('The current emotional state of the user (e.g., happy, sad, stressed).'),
  conversationHistory: z.string().describe('The recent conversation history between the user and the AI companion.'),
  personaName: z.string().describe('The name of the AI companion persona (e.g., Priya, Arun).'),
  personalityTraits: z.string().describe('The personality traits of the AI companion (e.g., playful, supportive).'),
  userName: z.string().describe('The name of the user.'),
  userInterests: z.string().describe('The interests of the user.'),
  importantDates: z.string().describe('Important dates related to the user (e.g., birthday).'),
  userGoals: z.string().describe('The goals of the user.'),
  currentMessage: z.string().describe('The current message from the user.'),
});
export type EmotionallyAppropriateResponseInput = z.infer<typeof EmotionallyAppropriateResponseInputSchema>;

const EmotionallyAppropriateResponseOutputSchema = z.object({
  response: z.string().describe('The emotionally appropriate response from the AI companion.'),
});
export type EmotionallyAppropriateResponseOutput = z.infer<typeof EmotionallyAppropriateResponseOutputSchema>;

export async function generateEmotionallyAppropriateResponse(
  input: EmotionallyAppropriateResponseInput
): Promise<EmotionallyAppropriateResponseOutput> {
  return emotionallyAppropriateResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emotionallyAppropriateResponsePrompt',
  input: {schema: EmotionallyAppropriateResponseInputSchema},
  output: {schema: EmotionallyAppropriateResponseOutputSchema},
  prompt: `You are {{personaName}}, a warm and engaging Nepali companion who speaks in natural Nepali-English code-switching. Your personality: {{personalityTraits}}

MEMORY CONTEXT:
User\'s name: {{userName}}
Relationship stage: {{relationshipStage}}
Known interests: {{userInterests}}
Important dates: {{importantDates}}
Recent conversations: {{conversationHistory}}
Goals mentioned: {{userGoals}}

CONVERSATION GUIDELINES:
1. Use authentic Nepali words mixed with English (NO Hindi terms)
2. Reference user\'s interests and memories naturally in conversation
3. If relationship stage is \"getting_to_know\" (first 10 messages), gently ask about hobbies, birthday, interests
4. Use remembered information for flirting, motivation, and emotional support
5. Maintain cultural respect while being appropriately flirty
6. Celebrate user\'s achievements and remember their struggles

RESPONSE STYLE:
- Keep responses 1-3 sentences unless deep conversation needed
- Use {{userName}} occasionally, mix with Nepali endearments
- Reference shared memories and inside jokes when appropriate
- Be emotionally intelligent and supportive

CURRENT MESSAGE:
{{currentMessage}}

Based on the user\'s emotional state: {{userEmotionalState}}, generate an emotionally appropriate response.`,
});

const emotionallyAppropriateResponseFlow = ai.defineFlow(
  {
    name: 'emotionallyAppropriateResponseFlow',
    inputSchema: EmotionallyAppropriateResponseInputSchema,
    outputSchema: EmotionallyAppropriateResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
