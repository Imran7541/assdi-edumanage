'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, User } from 'lucide-react';
import { ApiClient } from '../lib/api-client';
import { LanguageToggle } from './language-toggle';
import { AsSunnahLogo } from './as-sunnah-logo';

interface NavbarProps {
  userRole?: string;
  userName?: string;
}

export function Navbar({ userRole = 'Student', userName = 'ব্যবহারকারী' }: NavbarProps) {
  const router = useRouter();
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') setLang(saved);
  }, []);

  const isEn = lang === 'en';

  const handleLogout = () => {
    ApiClient.clearToken();
    router.push('/login');
  };

  return (
    <header className="bg-[#13884D] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center space-x-3 group shrink-0">
          <AsSunnahLogo size="sm" showCard={true} />
          <div className="hidden sm:block">
            <h1 className="font-display font-bold text-base leading-tight tracking-tight text-white group-hover:text-emerald-100 transition">
              {isEn ? 'ASSDI Portal' : 'আস-সুন্নাহ স্কিল'}
            </h1>
            <p className="text-[11px] text-emerald-200/90 font-medium">
              {isEn ? 'As-Sunnah Skill Development Institute' : 'দক্ষতা অর্জনে আপনার বিশ্বস্ত সঙ্গী'}
            </p>
          </div>
        </Link>

        <div className="flex items-center space-x-1.5 sm:space-x-3 min-w-0">
          <div className="hidden md:flex items-center bg-[#0F7642] px-3.5 py-1.5 rounded-full text-xs text-emerald-100 border border-emerald-700/60 font-semibold font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-300 mr-2"></span>
            {isEn ? 'SBMC Batch-01' : 'SBMC ব্যাচ-০১'}
          </div>

          {/* Universal BN | EN Switcher */}
          <LanguageToggle onChange={setLang} className="shrink-0" />

          {/* User Profile Pill */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 text-xs sm:text-sm bg-[#0F7642] px-2 sm:px-3 py-1.5 rounded-xl border border-emerald-700/60 shadow-xs min-w-0">
            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-200 shrink-0" />
            <span className="font-bold text-white max-w-[78px] sm:max-w-[120px] truncate">{userName}</span>
            <span className="hidden sm:inline-block text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-md border border-white/30 font-bold uppercase font-mono shrink-0">
              {userRole}
            </span>
          </div>

          <button
            onClick={handleLogout}
            title={isEn ? "Logout" : "লগআউট"}
            className="p-1.5 sm:p-2 text-emerald-200 hover:text-white hover:bg-[#0F7642] rounded-xl transition cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
