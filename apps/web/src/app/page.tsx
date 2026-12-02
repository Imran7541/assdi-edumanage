'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/login');
  }, [router]);

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 border-4 border-primary border-t-accent rounded-full animate-spin mx-auto"></div>
        <p className="text-xs text-muted font-medium">লোড হচ্ছে...</p>
      </div>
    </div>
  );
}
