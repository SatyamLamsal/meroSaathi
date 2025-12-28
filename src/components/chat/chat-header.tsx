import Link from 'next/link';
import { ArrowLeft, MoreVertical } from 'lucide-react';
import type { Persona } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface ChatHeaderProps {
  persona: Persona;
}

export default function ChatHeader({ persona }: ChatHeaderProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === persona.id);

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-background p-2 md:p-3 shadow-sm">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="md:hidden" asChild>
          <Link href="/home">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <Link href={`/personas`} className="hidden md:block">
            <Avatar className="h-11 w-11 border-2 border-primary/50">
              <AvatarImage src={placeholder?.imageUrl} alt={persona.name} data-ai-hint={placeholder?.imageHint} />
              <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
            </Avatar>
        </Link>
         <div className="flex items-center gap-3">
             <Avatar className="h-11 w-11 border-2 border-primary/50 md:hidden">
              <AvatarImage src={placeholder?.imageUrl} alt={persona.name} data-ai-hint={placeholder?.imageHint} />
              <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <h2 className="text-base md:text-lg font-bold font-headline">{persona.name}</h2>
                <p className="text-xs text-muted-foreground">online</p>
            </div>
         </div>
      </div>
      <Button variant="ghost" size="icon">
        <MoreVertical className="h-5 w-5" />
      </Button>
    </header>
  );
}
