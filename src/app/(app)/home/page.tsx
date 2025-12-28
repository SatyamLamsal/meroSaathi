'use client';
import Link from 'next/link';
import Image from 'next/image';
import { personas } from '@/lib/personas';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlusCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import CustomPersonas from '@/components/personas/custom-personas';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function HomePage() {
  const recentChats = personas.slice(0, 3);
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
        <div className="container mx-auto max-w-4xl p-4 sm:p-6">
             <div className="flex items-center justify-center min-h-[60vh]">
                <p>Loading...</p>
             </div>
        </div>
    )
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline text-foreground">
          Namaste, {user.displayName || 'Friend'}!
        </h1>
        <p className="text-muted-foreground">Continue your conversations and build deeper connections.</p>
      </header>

      <section>
        <h2 className="text-xl font-semibold font-headline mb-4">Recent Chats</h2>
        {recentChats.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {recentChats.map((persona) => {
              const placeholder = PlaceHolderImages.find(p => p.id === persona.id);
              return (
                <Link href={`/chat/${persona.id}`} key={persona.id} className="block">
                  <Card className="hover:bg-card/90 transition-colors shadow-sm hover:shadow-md">
                    <div className="flex items-center p-4">
                      <Avatar className="h-12 w-12 mr-4">
                        <AvatarImage src={placeholder?.imageUrl} alt={persona.name} data-ai-hint={placeholder?.imageHint} />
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
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold">No recent chats</h3>
            <p className="text-muted-foreground mb-4">Start a new conversation to see it here.</p>
            <Button asChild>
              <Link href="/personas">Find a Companion</Link>
            </Button>
          </div>
        )}
      </section>
      
      <CustomPersonas />

      <section className="mt-12">
         <Card className="p-6 bg-secondary">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                  <h2 className="text-xl font-semibold font-headline text-secondary-foreground">Create Your Own Companion</h2>
                  <p className="text-secondary-foreground/80 mt-1">Design a persona that perfectly matches your preferences.</p>
              </div>
              <Button asChild className="shrink-0">
                  <Link href="/create-persona">Get Started <PlusCircle className="ml-2 h-4 w-4" /></Link>
              </Button>
          </div>
        </Card>
      </section>

      <section className="mt-12">
        <div className="bg-primary/10 border-2 border-primary/20 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
                <h2 className="text-xl font-semibold font-headline text-primary">Discover New Companions</h2>
                <p className="text-primary/80 mt-1">Explore our gallery of unique personalities.</p>
            </div>
            <Button asChild className="shrink-0">
                <Link href="/personas">Browse Personas <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
