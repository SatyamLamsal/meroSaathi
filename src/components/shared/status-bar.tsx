'use client';

import { useUser } from '@/firebase';

export default function StatusBar() {
  const { user } = useUser();
  
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Friend';

  return (
    <div className="flex items-center justify-center px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-medium shadow-sm">
      {/* Centered greeting */}
      <div className="text-center">
        <span className="font-headline font-bold">
          Namaste! {displayName}
        </span>
      </div>
    </div>
  );
}