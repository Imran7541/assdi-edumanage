'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../../../components/navbar';
import { formatNum, formatRatio, formatPercent, toBnDigits } from '../../../lib/format';
import { ProfessionalQrCode } from '../../../components/professional-qr-code';
import { RefreshCw, Users, ShieldAlert, CheckCircle2, Clock, MapPin, Wifi, KeyRound, Smartphone, Lock } from 'lucide-react';

export default function TeacherQrPage() {
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [tokenHash, setTokenHash] = useState('tok_4f89d3a1e2c90b');
  const [qrPin, setQrPin] = useState('৭৮৪৬');
  const [checkedInCount, setCheckedInCount] = useState(36);
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const totalStudents = 40;

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') setLang(saved);

    const handleStorage = () => {
      const current = (localStorage.getItem('assdi_lang') as 'bn' | 'en') || 'bn';
      setLang(current);
    };
    window.addEventListener('assdi_lang_changed', handleStorage);
    return () => window.removeEventListener('assdi_lang_changed', handleStorage);
  }, []);

  const isEn = lang === 'en';

  const recentScans = [
    { name: isEn ? 'Abdullah Al Mamun (S-1001)' : 'আব্দুল্লাহ আল মামুন (S-1001)', time: isEn ? '10:04 AM' : 'সকাল ১০:০৪', status: isEn ? 'Present' : 'উপস্থিত' },
    { name: isEn ? 'Nayeem Hossain (S-1008)' : 'নাঈম হোসেন (S-1008)', time: isEn ? '10:03 AM' : 'সকাল ১০:০৩', status: isEn ? 'Present' : 'উপস্থিত' },
    { name: isEn ? 'Saiful Islam (S-1014)' : 'সাইফুল ইসলাম (S-1014)', time: isEn ? '10:02 AM' : 'সকাল ১০:০২', status: isEn ? 'Present' : 'উপস্থিত' },
    { name: isEn ? 'Tanvir Ahmed (S-1004)' : 'তানভীর আহমেদ (S-1004)', time: isEn ? '10:02 AM' : 'সকাল ১০:০২', status: isEn ? 'Present' : 'উপস্থিত' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Rotate token & PIN
          const pinPool = ['৭৮৪৬', '৫৯২০', '৩৪১২', '৮১৩৭', '৯৬৫০', '২৩৭১', '৪৫৯৮'];
          setQrPin(pinPool[Math.floor(Math.random() * pinPool.length)]);
          setTokenHash(`tok_${Math.random().toString(36).substring(2, 10)}`);
          return 20;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F7F5] pb-12 flex flex-col font-sans antialiased text-[15px]">
      <Navbar userRole="Teacher" userName={isEn ? "Md. Mizanur Rahman" : "মুহাম্মদ মিজানুর রহমান"} />

      <main className="max-w-6xl mx-auto px-4 py-8 w-full space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#13884D] text-white p-6 rounded-3xl shadow-md">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200 font-mono">
              {isEn ? 'Classroom Projector Display' : 'ক্লাসরুম প্রজেক্টর ডিসপ্লে'}
            </span>
            <h2 className="text-2xl font-display font-bold mt-1 text-white">
              {isEn ? 'Live Dynamic QR Attendance Screen' : 'লাইভ ডায়নামিক QR হাজিরা স্ক্রিন'}
            </h2>
            <p className="text-xs text-emerald-100 mt-1 font-medium">
              {isEn
                ? 'Session 12: Facebook Ads Campaign | Batch: SBMC-01'
                : 'সেশন ১২: ফেসবুক অ্যাডস ক্যাম্পেইন | ব্যাচ: SBMC-01'}
            </p>
          </div>

          <div className="flex items-center space-x-4 bg-[#0F7642] px-4 py-2.5 rounded-2xl border border-emerald-700/60 shadow-xs">
            <div className="text-right">
              <span className="text-[11px] text-emerald-200 block font-medium">
                {isEn ? 'Present Students' : 'উপস্থিত শিক্ষার্থী'}
              </span>
              <span className="text-xl font-bold text-white font-numeric tracking-tight">{formatRatio(checkedInCount, totalStudents, isEn)}</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/15 text-white border border-white/20 flex items-center justify-center font-bold font-numeric">
              {formatPercent(Math.round((checkedInCount / totalStudents) * 100), isEn)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main QR Display (Projector Centerpiece) */}
          <div className="lg:col-span-2 bg-white p-4 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xl flex flex-col items-center justify-center text-center space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-display font-bold text-slate-900">
                {isEn ? 'Scan QR Code with Student Mobile App' : 'মোবাইল অ্যাপ দিয়ে কিউআর কোড স্ক্যান করুন'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {isEn
                  ? 'Anti-proxy protection active: Code and PIN rotate every 20 seconds. 100m Geofence locked.'
                  : 'অ্যান্টি-প্রক্সি গার্ড সক্রিয়: কিউআর কোড ও পিন প্রতি ২০ সেকেন্ড পর পর পরিবর্তিত হচ্ছে। ১০০মি জিওফেন্স লকড।'}
              </p>

              {/* Security Pillars Badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-[11px] font-bold">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isEn ? '100m Campus Geofence' : '১০০মি ক্যাম্পাস জিওফেন্স'}</span>
                </span>
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200 rounded-lg text-[11px] font-bold">
                  <Wifi className="w-3.5 h-3.5 text-sky-600" />
                  <span>ASSDI-Campus-5G</span>
                </span>
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-purple-50 text-purple-800 border border-purple-200 rounded-lg text-[11px] font-bold">
                  <Smartphone className="w-3.5 h-3.5 text-purple-600" />
                  <span>{isEn ? '1 Device = 1 Student' : '১ ডিভাইস = ১ শিক্ষার্থী'}</span>
                </span>
              </div>
            </div>

            {/* Simulated Live High-Res QR Box */}
            <div className="relative p-3 sm:p-6 bg-white rounded-3xl shadow-2xl border-4 border-[#13884D] flex items-center justify-center max-w-full">
              <div className="w-56 h-56 sm:w-72 sm:h-72 bg-white rounded-2xl p-3 sm:p-4 flex flex-col items-center justify-center relative overflow-hidden border border-slate-200">
                <ProfessionalQrCode className="w-44 h-44 sm:w-56 sm:h-56" />
                <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-bounce pointer-events-none"></div>
                <div className="absolute inset-x-0 bottom-2 bg-black/80 backdrop-blur-xs py-1 px-3 rounded-full text-[10px] text-emerald-300 font-mono">
                  {tokenHash}
                </div>
              </div>
            </div>

            {/* Rotating Classroom Security PIN */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-center space-y-1 w-full max-w-sm shadow-2xs">
              <div className="flex items-center justify-center space-x-2 text-xs font-bold text-amber-900">
                <KeyRound className="w-4 h-4 text-amber-700" />
                <span>{isEn ? 'Classroom Dynamic Security PIN:' : 'ক্লাসরুম ডায়নামিক সিকিউরিটি পিন:'}</span>
                <span className="px-3 py-1 bg-amber-400 text-slate-950 rounded-lg font-mono text-base font-black tracking-widest shadow-2xs">
                  {qrPin}
                </span>
              </div>
              <p className="text-[10px] text-amber-800/90 font-medium">
                {isEn ? 'Rotates synchronously with QR. Remote photos cannot be used.' : 'দূরবর্তী বন্ধুদের পাঠানো ছবি ২০ সেকেন্ড পর স্বয়ংক্রিয়ভাবে বাতিল হয়ে যাবে।'}
              </p>
            </div>

            {/* Countdown Progress */}
            <div className="w-full max-w-sm space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-slate-600">
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                  {isEn ? 'Token & PIN Rotation in' : 'টোকেন ও পিন রোটেশন বাকি'}
                </span>
                <span className="font-mono text-emerald-700 font-bold">
                  {isEn ? `${secondsLeft} seconds` : `${toBnDigits(secondsLeft)} সেকেন্ড`}
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-[#13884D] h-2.5 rounded-full transition-all duration-1000 ease-linear"
                  style={{ width: `${(secondsLeft / 20) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs text-emerald-800 bg-emerald-50 px-4 py-2.5 rounded-xl border border-emerald-200 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>
                {isEn
                  ? 'Secure Session Active: Anti-replay and fake scan filters enabled.'
                  : 'নিরাপদ সেশন সক্রিয়: ডুপ্লিকেট ও ফেক স্ক্যান ফিল্টার অন'}
              </span>
            </div>
          </div>

          {/* Real-time Scan Ticker */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-bold text-slate-900 text-sm flex items-center">
                <Users className="w-4 h-4 mr-2 text-emerald-600" />
                {isEn ? 'Recent Check-ins' : 'সাম্প্রতিক চেক-ইন'}
              </h3>
              <span className="text-[10px] bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold">
                {isEn ? 'Live Stream' : 'লাইভ স্ট্রিম'}
              </span>
            </div>

            <div className="space-y-3">
              {recentScans.map((scan, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs animate-in slide-in-from-top-2 duration-300">
                  <div>
                    <p className="font-bold text-slate-800">{scan.name}</p>
                    <p className="text-[11px] text-slate-400">{scan.time}</p>
                  </div>
                  <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded-md text-[10px]">
                    {scan.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs text-slate-500 text-center font-medium">
                {isEn ? 'Absent Students: ' : 'অনুপস্থিত শিক্ষার্থী: '}
                <strong className="text-rose-600 font-bold">{isEn ? '4 Students' : '৪ জন'}</strong>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
