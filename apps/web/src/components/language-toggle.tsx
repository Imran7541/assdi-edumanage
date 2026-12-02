'use client';

import React, { useEffect, useState } from 'react';

export function LanguageToggle({
  onChange,
  className = '',
}: {
  onChange?: (lang: 'bn' | 'en') => void;
  className?: string;
}) {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    const initial = saved === 'en' || saved === 'bn' ? saved : 'bn';
    setLang(initial);
    document.documentElement.lang = initial;
    if (onChange) onChange(initial);

    const handleStorage = () => {
      const current = (localStorage.getItem('assdi_lang') as 'bn' | 'en') || 'bn';
      setLang(current);
      document.documentElement.lang = current;
      if (onChange) onChange(current);
    };

    window.addEventListener('assdi_lang_changed', handleStorage);
    return () => window.removeEventListener('assdi_lang_changed', handleStorage);
  }, [onChange]);

  const toggle = (newLang: 'bn' | 'en') => {
    if (newLang === lang) return;
    setLang(newLang);
    document.documentElement.lang = newLang;
    localStorage.setItem('assdi_lang', newLang);
    window.dispatchEvent(new Event('assdi_lang_changed'));
    if (onChange) onChange(newLang);
  };

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center p-1 bg-slate-100/90 hover:bg-slate-200/80 rounded-full border border-slate-300/80 shadow-xs transition-all ${className}`}
    >
      <button
        type="button"
        onClick={() => toggle('bn')}
        aria-pressed={lang === 'bn'}
        className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
          lang === 'bn'
            ? 'bg-[#13884D] text-white shadow-sm ring-1 ring-[#13884D]/20 scale-100'
            : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
        }`}
        title="বাংলা ভাষায় পরিবর্তন করুন"
      >
        BN
      </button>
      <button
        type="button"
        onClick={() => toggle('en')}
        aria-pressed={lang === 'en'}
        className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
          lang === 'en'
            ? 'bg-[#13884D] text-white shadow-sm ring-1 ring-[#13884D]/20 scale-100'
            : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
        }`}
        title="Switch to English"
      >
        EN
      </button>
    </div>
  );
}
