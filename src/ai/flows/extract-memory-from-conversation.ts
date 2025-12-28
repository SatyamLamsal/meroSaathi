'use server';

/**
 * @fileOverview Extracts user information from conversations with the AI companion and saves it for personalization.
 *
 * - extractMemoryFromConversation - A function that handles the memory extraction process.
 * - ExtractMemoryFromConversationInput - The input type for the extractMemoryFromConversation function.
 * - ExtractMemoryFromConversationOutput - The return type for the extractMemoryFromConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractMemoryFromConversationInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  conversationId: z.string().describe('The ID of the conversation.'),
  message: z.string().describe('The content of the latest message in the conversation.'),
});

export type ExtractMemoryFromConversationInput = z.infer<typeof ExtractMemoryFromConversationInputSchema>;

const ExtractMemoryFromConversationOutputSchema = z.object({
  memories: z.array(
    z.object({
      category: z.string().describe('The category of the memory (e.g., personal, interests, goals).'),
      data: z.record(z.any()).describe('Key-value pairs of learned information.'),
      source: z
        .object({
          conversationId: z.string().describe('The ID of the conversation where the memory was extracted from.'),
          messageId: z.string().optional().describe('The ID of the message where the memory was extracted from.'),
          extractedDate: z.string().describe('The date when the memory was extracted.'),
        })
        .describe('Source of the extracted memory.'),
      confidence: z
        .number()
        .min(0)
        .max(1)
        .describe('Confidence level (0.0-1.0) about the accuracy of the extracted information.'),
    })
  ).describe('Array of extracted memories.'),
});

export type ExtractMemoryFromConversationOutput = z.infer<typeof ExtractMemoryFromConversationOutputSchema>;

export async function extractMemoryFromConversation(
  input: ExtractMemoryFromConversationInput
): Promise<ExtractMemoryFromConversationOutput> {
  return extractMemoryFromConversationFlow(input);
}

const extractMemoryPrompt = ai.definePrompt({
  name: 'extractMemoryPrompt',
  input: {schema: ExtractMemoryFromConversationInputSchema},
  output: {schema: ExtractMemoryFromConversationOutputSchema},
  prompt: `You are an AI assistant designed to extract key information from user conversations.

  Analyze the following message from a conversation and extract any new personal information about the user. Information includes their interests, hobbies, goals, preferences, and personal details.

  Message: {{{message}}}

  Provide the extracted information in the following JSON format:

  {{json (sample ExtractMemoryFromConversationOutputSchema)}}

  Ensure that the \"category\" field is one of the following: \"personal\", \"interests\", \"goals\", or \"preferences\".  The \"data\" field should contain key-value pairs representing the extracted information.  The \"confidence\" field should reflect your certainty about the accuracy of the extracted information (0.0-1.0).

  If no new information is found, return an empty array for the \"memories\" field.
  `,
});

const extractMemoryFromConversationFlow = ai.defineFlow(
  {
    name: 'extractMemoryFromConversationFlow',
    inputSchema: ExtractMemoryFromConversationInputSchema,
    outputSchema: ExtractMemoryFromConversationOutputSchema,
  },
  async input => {
    const {output} = await extractMemoryPrompt(input);
    return output!;
  }
);
