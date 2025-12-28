'use client';

import { useEffect, useRef } from 'react';
import type { Message, Persona } from '@/lib/types';
import ChatMessage from './chat-message';
import { Skeleton } from '../ui/skeleton';

interface ChatMessagesProps {
  messages: Message[];
  persona: Persona;
  isAiTyping?: boolean;
}

export default function ChatMessages({ messages, persona, isAiTyping }: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAiTyping]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6">
      <div className="flex flex-col gap-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} persona={persona} />
        ))}
        {isAiTyping && (
          <div className="flex items-end gap-2 justify-start">
             <Skeleton className="h-8 w-8 rounded-full" />
             <div className="max-w-[75%] rounded-2xl px-4 py-2.5 shadow-sm rounded-bl-none bg-card text-card-foreground">
                <div className="flex gap-1.5 items-center">
                    <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse"></span>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
