'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SendHorizonal, Smile, Mic } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !disabled) {
      onSendMessage(text.trim());
      setText('');
    }
  };

  return (
    <footer className="sticky bottom-0 z-10 border-t bg-background p-2 md:p-4">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Button variant="ghost" size="icon" type="button" disabled={disabled}>
            <Smile className="h-5 w-5 text-muted-foreground"/>
        </Button>
        <Input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-full bg-secondary focus-visible:ring-1 focus-visible:ring-ring"
          autoComplete="off"
          disabled={disabled}
        />
         <Button variant="ghost" size="icon" type="button" disabled={disabled}>
            <Mic className="h-5 w-5 text-muted-foreground"/>
        </Button>
        <Button type="submit" size="icon" className="rounded-full" disabled={!text.trim() || disabled}>
          <SendHorizonal className="h-5 w-5" />
        </Button>
      </form>
    </footer>
  );
}
