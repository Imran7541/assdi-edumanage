'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AsSunnahLogo } from '../../components/as-sunnah-logo';
import { LanguageToggle } from '../../components/language-toggle';
import { WifiOff, RefreshCw, ArrowLeft, ShieldAlert } from 'lucide-react';

export default function OfflinePage() {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [retrying, setRetrying] = useState(false);
  const [targetDashboard, setTargetDashboard] = useState<string>('/login');
  const [dashboardName, setDashboardName] = useState<string>('ড্যাশবোর্ড');

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') {
      setLang(saved);
    }

    try {
      const userStr = localStorage.getItem('assdi_user');
      if (userStr) {
        const u = JSON.parse(userStr);
        if (u.role === 'coordinator') {
          setTargetDashboard('/coordinator/dashboard');
          setDashboardName(saved === 'en' ? 'Coordinator Dashboard' : 'কোঅর্ডিনেটর ড্যাশবোর্ড');
        } else if (u.role === 'observer') {
          setTargetDashboard('/observer/dashboard');
          setDashboardName(saved === 'en' ? 'Management Console' : 'ম্যানেজমেন্ট ড্যাশবোর্ড');
        } else if (u.role === 'teacher') {
          setTargetDashboard('/teacher/dashboard');
          setDashboardName(saved === 'en' ? 'Teacher Dashboard' : 'শিক্ষক ড্যাশবোর্ড');
        } else if (u.role === 'admin') {
          setTargetDashboard('/admin/dashboard');
          setDashboardName(saved === 'en' ? 'Super Admin Dashboard' : 'অ্যাডমিন ড্যাশবোর্ড');
        } else {
          setTargetDashboard('/student/dashboard');
          setDashboardName(saved === 'en' ? 'Student Dashboard' : 'শিক্ষার্থী ড্যাশবোর্ড');
        }
      } else {
        setTargetDashboard('/login');
        setDashboardName(saved === 'en' ? 'Login Portal' : 'লগইন পোর্টাল');
      }
    } catch (e) {
      setTargetDashboard('/login');
    }
  }, []);

  const isEn = lang === 'en';

  const handleRetry = async () => {
    setRetrying(true);
    try {
      if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const reg of registrations) {
          await reg.update().catch(() => {});
        }
      }
    } catch (e) {}

    setTimeout(() => {
      window.location.reload();
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#F3F7F5] flex flex-col justify-between items-center p-4 sm:p-6 text-slate-800 font-sans antialiased text-[15px]">
      {/* Top Header */}
      <header className="w-full max-w-4xl flex items-center justify-between py-4">
        <div className="flex items-center space-x-3">
          <AsSunnahLogo size="sm" showCard={false} />
          <div>
            <span className="font-display font-bold text-slate-900 text-base sm:text-lg block leading-tight">
              {isEn ? 'ASSDI Portal' : 'আস-সুন্নাহ স্কিল'}
            </span>
            <span className="text-xs text-slate-400 font-medium">As-Sunnah Skill Development Institute</span>
          </div>
        </div>

        {/* Universal BN | EN Switcher */}
        <LanguageToggle onChange={setLang} />
      </header>

      {/* Main Offline Card */}
      <main className="max-w-md w-full bg-white p-7 sm:p-9 rounded-3xl shadow-xl shadow-emerald-900/5 border border-slate-200/90 text-center space-y-6 my-auto">
        <div className="w-20 h-20 rounded-3xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mx-auto shadow-inner animate-pulse">
          <WifiOff className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="px-3.5 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold inline-block">
            {isEn ? 'No Internet Connection' : 'ইন্টারনেট সংযোগ নেই'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            {isEn ? 'You are Currently Offline' : 'আপনি অফলাইনে আছেন'}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isEn
              ? 'Please check your mobile data or classroom Wi-Fi connection. Your submitted feedback will automatically sync once connection is restored.'
              : 'অনুগ্রহ করে আপনার মোবাইল ডেটা বা ক্লাসরুমের ওয়াই-ফাই সংযোগ চেক করুন। আপনার সাবমিট করা ফিডব্যাক ইন্টারনেট ফিরলে স্বয়ংক্রিয়ভাবে সিঙ্ক হবে।'}
          </p>
        </div>

        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-left space-y-2 text-xs sm:text-sm">
          <p className="font-bold text-slate-800 flex items-center">
            <ShieldAlert className="w-4 h-4 text-emerald-600 mr-2 shrink-0" />
            <span>{isEn ? 'Offline Troubleshooting Tips:' : 'অফলাইন নির্দেশিকা:'}</span>
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600 text-xs">
            <li>{isEn ? 'Ensure Wi-Fi or cellular data is enabled' : 'ফোনের ওয়াই-ফাই বা ডেটা অন আছে কিনা দেখুন'}</li>
            <li>{isEn ? 'Reconnect to ASSDI classroom router' : 'আস-সুন্নাহ ইনস্টিটিউটের ক্লাসরুম রাউটারে যুক্ত হন'}</li>
            <li>{isEn ? 'Airplane mode toggle can refresh network' : 'প্রয়োজনে ফ্লাইট মোড একবার অন-অফ করুন'}</li>
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <button
            onClick={handleRetry}
            disabled={retrying}
            className="w-full py-3.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center space-x-2 text-sm disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${retrying ? 'animate-spin' : ''}`} />
            <span>{retrying ? (isEn ? 'Reconnecting...' : 'পুনরায় যুক্ত হচ্ছে...') : (isEn ? 'Retry Connection' : 'পুনরায় চেষ্টা করুন')}</span>
          </button>

          <div className="flex flex-col sm:flex-row gap-2 justify-center pt-1">
            <Link
              href={targetDashboard}
              className="inline-block text-center text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-900 hover:underline transition py-1"
            >
              {isEn ? `← Open ${dashboardName}` : `← ${dashboardName}-এ প্রবেশের চেষ্টা করুন`}
            </Link>
            <span className="hidden sm:inline text-slate-300">|</span>
            <Link
              href="/login"
              className="inline-block text-center text-xs sm:text-sm font-medium text-slate-500 hover:text-emerald-800 hover:underline transition py-1"
            >
              {isEn ? 'Go to Login' : 'লগইন পেজে যান'}
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-slate-400 font-medium">
        {isEn ? '© 2026 As-Sunnah Skill Development Institute' : '© ২০২৬ আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট'}
      </footer>
    </div>
  );
}
