import type { Message, Persona } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';

interface ChatMessageProps {
  message: Message;
  persona: Persona;
}

export default function ChatMessage({ message, persona }: ChatMessageProps) {
  const isUser = message.sender === 'user';
  const placeholder = PlaceHolderImages.find(p => p.id === persona.id);

  return (
    <div className={cn('flex items-end gap-2', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && (
        <Avatar className="h-8 w-8">
            <AvatarImage src={placeholder?.imageUrl} alt={persona.name} data-ai-hint={placeholder?.imageHint} />
            <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-[75%] rounded-2xl px-4 py-2.5 shadow-sm',
          isUser
            ? 'rounded-br-none bg-primary text-primary-foreground'
            : 'rounded-bl-none bg-card text-card-foreground'
        )}
      >
        <p className="text-sm">{message.text}</p>
        <div className={cn("text-xs mt-1", isUser ? "text-primary-foreground/70" : "text-muted-foreground/80")}>
            {format(message.timestamp, 'p')}
        </div>
      </div>
    </div>
  );
}
