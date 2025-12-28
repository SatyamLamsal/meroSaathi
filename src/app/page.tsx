'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageSquareHeart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { useEffect } from 'react';

export default function SplashPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    // If user is logged in, redirect to home
    if (!isUserLoading && user) {
      router.push('/home');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 bg-primary/20 rounded-full">
            <div className="p-5 bg-primary/80 rounded-full">
              <MessageSquareHeart className="w-12 h-12 text-primary-foreground animate-pulse" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-headline font-bold text-foreground">
            Mero Saathi
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-md">
            Loading your companion...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="p-4 bg-primary/20 rounded-full">
          <div className="p-5 bg-primary/80 rounded-full">
            <MessageSquareHeart className="w-12 h-12 text-primary-foreground" />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-headline font-bold text-foreground">
          Mero Saathi
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-md">
          Find your perfect Nepali companion. Build meaningful connections with AI that understands you.
        </p>
      </div>
      <div className="mt-12">
        <Button asChild size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300">
          <Link href="/login">Get Started</Link>
        </Button>
      </div>
      <footer className="absolute bottom-6 text-sm text-muted-foreground">
        <p>Your journey to a meaningful connection begins here.</p>
      </footer>
    </div>
  );
}
