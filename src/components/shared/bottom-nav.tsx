'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, BrainCircuit, ShoppingBag, UserCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/home', icon: Home, label: 'Home' },
  { href: '/personas', icon: Users, label: 'Personas' },
  { href: '/memory', icon: BrainCircuit, label: 'Memory' },
  { href: '/store', icon: ShoppingBag, label: 'Store' },
  { href: '/profile', icon: UserCircle, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/80 bg-background/90 backdrop-blur-sm">
      <nav className="flex h-16 items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link href={item.href} key={item.href} className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-primary">
              <item.icon className={cn('h-6 w-6', isActive && 'text-primary')} />
              <span className={cn('text-xs font-medium', isActive && 'text-primary')}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}
