'use client';

import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, CheckCircle } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function PWAInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

  useEffect(() => {
    // Check saved language
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') {
      setLang(saved);
    }

    const handleLangChange = () => {
      const current = (localStorage.getItem('assdi_lang') as 'bn' | 'en') || 'bn';
      setLang(current);
    };
    window.addEventListener('assdi_lang_changed', handleLangChange);

    // Check if already in standalone display mode
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    // Check if user recently dismissed banner (within 3 days)
    const dismissedAt = localStorage.getItem('assdi_pwa_dismissed');
    if (dismissedAt) {
      const daysSinceDismissed = (Date.now() - parseInt(dismissedAt, 10)) / (1000 * 60 * 60 * 24);
      if (daysSinceDismissed < 3) {
        return;
      }
    }

    // Capture beforeinstallprompt event
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Listen for appinstalled
    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setShowBanner(false);
      setDeferredPrompt(null);
      console.log('[ASSDI PWA] App was installed successfully');
    });

    return () => {
      window.removeEventListener('assdi_lang_changed', handleLangChange);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`[ASSDI PWA] User response to install prompt: ${outcome}`);

    setDeferredPrompt(null);
    setShowBanner(false);
  };

  const handleDismiss = () => {
    setShowBanner(false);
    localStorage.setItem('assdi_pwa_dismissed', Date.now().toString());
  };

  if (!showBanner || isInstalled) return null;

  const isEn = lang === 'en';

  return (
    <aside
      aria-label="PWA Install Promotion"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-[#13884D] text-white p-4 rounded-2xl shadow-2xl border border-emerald-500/40 animate-in slide-in-from-bottom duration-300 flex items-center justify-between gap-3"
    >
      <div className="flex items-center space-x-3 truncate">
        <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-sm border border-emerald-300/30">
          <img src="/assdi-logo.png" alt="ASSDI" className="w-full h-full object-contain" />
        </div>
        <div className="truncate">
          <div className="flex items-center space-x-1.5">
            <h4 className="font-bold text-xs sm:text-sm text-white truncate">
              {isEn ? 'Install ASSDI App' : 'আস-সুন্নাহ অ্যাপ ইনস্টল করুন'}
            </h4>
            <span className="px-1.5 py-0.2 bg-white/20 text-white rounded-full text-[9px] font-bold font-mono uppercase tracking-wider">
              PWA
            </span>
          </div>
          <p className="text-[11px] text-emerald-100/80 truncate">
            {isEn
              ? 'Add to mobile home screen for quick offline access'
              : 'দ্রুত ব্যবহার ও অফলাইন ফিডব্যাকের জন্য ইনস্টল করুন'}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-2 shrink-0">
        <button
          onClick={handleInstallClick}
          className="px-3.5 py-2 bg-white hover:bg-emerald-50 text-[#13884D] font-bold rounded-xl text-xs shadow-xs transition flex items-center space-x-1.5 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isEn ? 'Install' : 'ইনস্টল'}</span>
        </button>
        <button
          onClick={handleDismiss}
          title={isEn ? 'Dismiss' : 'বন্ধ করুন'}
          className="p-1.5 text-emerald-200 hover:text-white rounded-lg hover:bg-emerald-800/60 transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
