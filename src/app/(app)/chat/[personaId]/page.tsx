'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getPersonaById } from '@/lib/personas';
import type { Persona, Message } from '@/lib/types';
import ChatHeader from '@/components/chat/chat-header';
import ChatMessages from '@/components/chat/chat-messages';
import ChatInput from '@/components/chat/chat-input';
import { Skeleton } from '@/components/ui/skeleton';
import { generateEmotionallyAppropriateResponse } from '@/ai/flows/emotionally-appropriate-responses';
import { extractMemoryFromConversation, type ExtractMemoryFromConversationOutput } from '@/ai/flows/extract-memory-from-conversation';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';

export default function ChatPage() {
  const params = useParams();
  const { user } = useUser();
  const firestore = useFirestore();
  const [persona, setPersona] = useState<Persona | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [customPersonas] = useLocalStorage<Persona[]>('custom-personas', []);

  useEffect(() => {
    const personaId = params.personaId as string;
    const foundPersona = getPersonaById(personaId, customPersonas);
    setPersona(foundPersona);
    if(foundPersona) {
        setMessages([
            { id: '1', text: foundPersona.conversationStarters[0], sender: 'ai', timestamp: new Date() }
        ]);
    }
    setIsLoading(false);
  }, [params.personaId, customPersonas]);

  const handleSendMessage = async (text: string) => {
    if (!persona || !user || !firestore) return;

    const newUserMessage: Message = {
      id: String(Date.now()),
      text,
      sender: 'user',
      timestamp: new Date(),
    };
    
    // Optimistically update messages
    const currentMessages = [...messages, newUserMessage];
    setMessages(currentMessages);
    setIsAiTyping(true);

    try {
      // Extract memory in parallel
      extractMemoryFromConversation({
          userId: user.uid,
          conversationId: persona.id,
          message: text,
      }).then(memoryOutput => {
          if (memoryOutput.memories && memoryOutput.memories.length > 0) {
              const memoriesCollection = collection(firestore, 'users', user.uid, 'memories');
              memoryOutput.memories.forEach(memory => {
                addDocumentNonBlocking(memoriesCollection, {
                    ...memory,
                    userId: user.uid,
                    extractedDate: new Date().toISOString(),
                });
              });
          }
      }).catch(err => console.error("Error extracting memory:", err));


      const conversationHistory = currentMessages.map(m => `${m.sender}: ${m.text}`).join('\n');
      const response = await generateEmotionallyAppropriateResponse({
        currentMessage: text,
        personaName: persona.name,
        personalityTraits: persona.personality,
        relationshipStage: 'getting_to_know',
        userEmotionalState: 'neutral', 
        conversationHistory,
        userName: user.displayName || 'Friend',
        userInterests: '', 
        importantDates: '', 
        userGoals: '',
      });

      const aiResponse: Message = {
        id: String(Date.now() + 1),
        text: response.response,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Error generating AI response:", error);
      const errorResponse: Message = {
        id: String(Date.now() + 1),
        text: "Mero saathi is having trouble responding right now. Please try again later.",
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
        setIsAiTyping(false);
    }
  };

  if (isLoading || !persona) {
    return (
        <div className="flex flex-col h-screen">
            <div className="flex items-center p-2 border-b">
                <Skeleton className="h-10 w-10 rounded-full mr-3" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-3 w-[150px]" />
                </div>
            </div>
            <div className="flex-1 p-4 space-y-4">
                <Skeleton className="h-16 w-3/4" />
                <Skeleton className="h-12 w-1/2 ml-auto" />
                <Skeleton className="h-20 w-4/5" />
            </div>
            <div className="p-4 border-t">
                <Skeleton className="h-10 w-full" />
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <ChatHeader persona={persona} />
      <ChatMessages messages={messages} persona={persona} isAiTyping={isAiTyping} />
      <ChatInput onSendMessage={handleSendMessage} disabled={isAiTyping || !user} />
    </div>
  );
}
