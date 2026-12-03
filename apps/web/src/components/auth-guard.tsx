'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ApiClient } from '../lib/api-client';

const PUBLIC_PATHS = new Set(['/', '/login', '/offline']);

function normalizePath(pathname: string | null): string {
  if (!pathname) return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const normalized = normalizePath(pathname);
  const isPublic = PUBLIC_PATHS.has(normalized);

  const [authorized, setAuthorized] = useState<boolean>(isPublic);

  useEffect(() => {
    const validateSession = () => {
      const current = normalizePath(window.location.pathname);
      if (PUBLIC_PATHS.has(current)) {
        setAuthorized(true);
        return;
      }

      if (!ApiClient.isSessionValid()) {
        ApiClient.clearToken();
        setAuthorized(false);
        router.replace('/login');
        return;
      }

      setAuthorized(true);
    };

    validateSession();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        validateSession();
      }
    };

    window.addEventListener('focus', validateSession);
    window.addEventListener('storage', validateSession);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('focus', validateSession);
      window.removeEventListener('storage', validateSession);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [pathname, router]);

  if (!isPublic && !authorized) {
    return (
      <div className="min-h-screen bg-[#F3F7F5] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#13884D]/30 border-t-[#13884D] rounded-full animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}
