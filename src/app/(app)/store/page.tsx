'use client';
import { ShoppingBag } from "lucide-react";

export default function StorePage() {
  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6">
      <header className="mb-8 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-primary" />
        <h1 className="text-4xl font-bold font-headline text-foreground mt-4">
          Store
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Unlock premium features to enhance your connection.
        </p>
      </header>
       <div className="text-center py-20 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold">Coming Soon!</h3>
            <p className="text-muted-foreground">Premium subscriptions and features will be available here.</p>
        </div>
    </div>
  );
}
