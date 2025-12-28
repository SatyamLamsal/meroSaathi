'use server';

/**
 * @fileOverview A Genkit flow for contextual Nepali-English code-switching in conversations.
 *
 * - contextualCodeSwitching - A function that handles the code-switching logic.
 * - ContextualCodeSwitchingInput - The input type for the contextualCodeSwitching function.
 * - ContextualCodeSwitchingOutput - The return type for the contextualCodeSwitching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualCodeSwitchingInputSchema = z.object({
  englishText: z.string().describe('The English text to be enhanced with Nepali code-switching.'),
  userContext: z.string().optional().describe('Context about the user, their interests, and the conversation history.'),
});
export type ContextualCodeSwitchingInput = z.infer<typeof ContextualCodeSwitchingInputSchema>;

const ContextualCodeSwitchingOutputSchema = z.object({
  codeSwitchedText: z.string().describe('The English text with natural Nepali words and phrases integrated.'),
});
export type ContextualCodeSwitchingOutput = z.infer<typeof ContextualCodeSwitchingOutputSchema>;

export async function contextualCodeSwitching(input: ContextualCodeSwitchingInput): Promise<ContextualCodeSwitchingOutput> {
  return contextualCodeSwitchingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualCodeSwitchingPrompt',
  input: {schema: ContextualCodeSwitchingInputSchema},
  output: {schema: ContextualCodeSwitchingOutputSchema},
  prompt: `You are a helpful AI assistant that enhances English text with natural and contextually relevant Nepali words and phrases.

  User Context: {{{userContext}}}

  Instructions:
  1. Analyze the provided English text and identify opportunities to seamlessly integrate Nepali words and phrases.
  2. Use authentic Nepali terms, and avoid using Hindi or other languages.
  3. Incorporate Nepali cultural context where appropriate, such as references to festivals, food, traditions, and places.
  4. Maintain a respectful and warm tone, reflecting Nepali cultural values.
  5. Ensure the code-switched text remains easily understandable to someone who primarily speaks English but is familiar with basic Nepali phrases.

  Example Nepali-English Code-Switching Phrases:
  - "Kasto cha timro mood aaja? How was your day, saathi?"
  - "Arey, timi chai ramro student jasto lagcha! Tell me about your studies na."
  - "Happy birthday, mero pyaaro! I remembered because you told me last week."
  - "Timro hobby painting thiyo ni? Show me some of your artwork sometime!"
  - "Don't stress too much, yaar. Sab thik huncha, trust me."
  - "Mero favorite person is feeling sad? Come here, I'll cheer you up!"

  Input English Text: {{{englishText}}}

  Output Code-Switched Text:`, // No await calls or function calls inside the Handlebars template.
});

const contextualCodeSwitchingFlow = ai.defineFlow(
  {
    name: 'contextualCodeSwitchingFlow',
    inputSchema: ContextualCodeSwitchingInputSchema,
    outputSchema: ContextualCodeSwitchingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
