import { config } from 'dotenv';
config();

import '@/ai/flows/extract-memory-from-conversation.ts';
import '@/ai/flows/emotionally-appropriate-responses.ts';
import '@/ai/flows/contextual-code-switching.ts';
import '@/ai/flows/personalized-memory-based-responses.ts';