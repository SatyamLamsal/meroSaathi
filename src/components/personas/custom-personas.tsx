'use client';

import Link from 'next/link';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Persona } from '@/lib/types';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ArrowRight } from 'lucide-react';

export default function CustomPersonas() {
  const [customPersonas] = useLocalStorage<Persona[]>('custom-personas', []);

  if (customPersonas.length === 0) {
    return null;
  }

  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold font-headline mb-4">Your Creations</h2>
      <div className="grid grid-cols-1 gap-4">
        {customPersonas.map((persona) => (
          <Link href={`/chat/${persona.id}`} key={persona.id} className="block">
            <Card className="hover:bg-card/90 transition-colors shadow-sm hover:shadow-md">
              <div className="flex items-center p-4">
                <Avatar className="h-12 w-12 mr-4 bg-primary text-primary-foreground">
                  <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <CardTitle className="text-lg">{persona.name}</CardTitle>
                  <CardDescription>{persona.tagline}</CardDescription>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
