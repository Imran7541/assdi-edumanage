'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, QrCode, MessageSquare, TrendingUp } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'হোম', href: '/student/dashboard', icon: Home },
    { label: 'হাজিরা', href: '/student/scan', icon: QrCode },
    { label: 'ফিডব্যাক', href: '/student/feedback', icon: MessageSquare },
    { label: 'অগ্রগতি', href: '/student/progress', icon: TrendingUp },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-slate-200 shadow-lg z-50">
      <div className="grid grid-cols-4 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center transition-colors ${
                isActive
                  ? 'text-secondary font-bold border-t-2 border-secondary'
                  : 'text-muted hover:text-primary'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
              <span className="text-[11px] mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
