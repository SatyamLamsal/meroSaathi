import Link from 'next/link';
import Image from 'next/image';
import type { Persona } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface PersonaCardProps {
  persona: Persona;
}

export default function PersonaCard({ persona }: PersonaCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === persona.id);

  return (
    <Link href={`/chat/${persona.id}`} className="group block">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:-translate-y-1">
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          {placeholder && (
             <Image
                src={placeholder.imageUrl}
                alt={persona.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={placeholder.imageHint}
             />
          )}
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
           <div className="absolute bottom-0 left-0 p-4">
            <CardTitle className="text-2xl font-bold text-white font-headline">{persona.name}</CardTitle>
            <CardDescription className="text-primary-foreground/80 text-sm">{persona.tagline}</CardDescription>
           </div>
        </div>
        <CardContent className="p-4 flex-grow flex flex-col">
            <p className="text-muted-foreground text-sm flex-grow">{persona.description}</p>
            <Button variant="secondary" className="mt-4 w-full">
                Chat with {persona.name}
                <ArrowRight className="ml-2 h-4 w-4"/>
            </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
