'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../../../components/navbar';
import { BottomNav } from '../../../components/bottom-nav';
import { toBnDigits } from '../../../lib/format';
import { ProfessionalQrCode } from '../../../components/professional-qr-code';
import { QrCode, CheckCircle2, ArrowRight, ShieldCheck, RefreshCw, ShieldAlert, MapPin, Lock, Wifi } from 'lucide-react';

export default function StudentScanPage() {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);
  const [success, setSuccess] = useState(false);
  const [timestamp, setTimestamp] = useState<string | null>(null);
  const [locationMode, setLocationMode] = useState<'in_class' | 'remote'>('in_class');
  const [scanError, setScanError] = useState<string | null>(null);
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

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

  const simulateScan = () => {
    setScanning(true);
    setScanError(null);
    setTimeout(() => {
      setScanning(false);
      if (locationMode === 'remote') {
        setScanError(
          isEn
            ? '🚫 Attendance Blocked: You are 3.5 km away from As-Sunnah Campus! Remote proxy attendance is strictly prohibited.'
            : '🚫 প্রক্সি হাজিরা প্রতিরোধ: আপনি আস-সুন্নাহ ক্যাম্পাস থেকে ৩.৫ কিমি দূরে অবস্থান করছেন! ক্লাসরুমে সশরীরে উপস্থিত না থাকলে হাজিরা গ্রহণ করা হবে না।'
        );
      } else {
        setSuccess(true);
        setTimestamp(
          isEn
            ? new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            : toBnDigits(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))
        );
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F3F7F5] pb-20 sm:pb-8 flex flex-col font-sans antialiased text-[15px]">
      <Navbar userRole="Student" userName={isEn ? "Abdullah Al Mamun" : "আব্দুল্লাহ আল মামুন"} />

      <main className="max-w-md mx-auto px-4 py-8 w-full space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#13884D]">
            {isEn ? 'Attendance QR Scanner' : 'হাজিরা স্ক্যানার'}
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            {isEn
              ? 'Scan the dynamic QR code displayed on the classroom screen'
              : 'শিক্ষকের ড্যাশবোর্ডে প্রদর্শিত ডায়নামিক QR কোডটি স্ক্যান করুন'}
          </p>
        </div>

        {!success ? (
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-lg text-center space-y-5">
            {/* Geofence Proximity Box */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center space-x-1 text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isEn ? 'Campus GPS Status:' : 'ক্যাম্পাস GPS স্থিতি:'}</span>
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                  locationMode === 'in_class'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}>
                  {locationMode === 'in_class' ? (isEn ? 'In-Campus (8m)' : 'ক্যাম্পাসে উপস্থিত (৮মি)') : (isEn ? 'Remote (3.5km)' : 'ক্যাম্পাসের বাইরে (৩.৫কিমি)')}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setLocationMode('in_class');
                    setScanError(null);
                  }}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer ${
                    locationMode === 'in_class'
                      ? 'bg-[#13884D] text-white shadow-2xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  <span>{isEn ? 'In-Classroom (8m)' : 'ক্লাসরুম ২০২ (৮মি)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLocationMode('remote');
                    setScanError(null);
                  }}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer ${
                    locationMode === 'remote'
                      ? 'bg-rose-600 text-white shadow-2xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <ShieldAlert className="w-3 h-3" />
                  <span>{isEn ? 'Remote (3.5km)' : 'বাইরে / দূর থেকে'}</span>
                </button>
              </div>
            </div>

            {/* Error banner if remote proxy attempted */}
            {scanError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-left space-y-1 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center space-x-2 text-rose-800 font-bold text-xs">
                  <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{isEn ? 'Attendance Rejected' : 'প্রক্সি হাজিরা বাতিল'}</span>
                </div>
                <p className="text-xs text-rose-700 leading-snug">{scanError}</p>
              </div>
            )}

            {/* Viewfinder box */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center border-4 border-dashed border-emerald-500/60">
              <div className="w-32 h-32 p-1.5 bg-white/95 rounded-xl shadow-md border border-emerald-400/50 flex items-center justify-center">
                <ProfessionalQrCode className="w-full h-full" />
              </div>
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-400 rounded-tl"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-400 rounded-tr"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-400 rounded-bl"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-400 rounded-br"></div>
              <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.9)] animate-bounce top-1/2"></div>

              {scanning && (
                <div className="absolute inset-0 bg-[#13884D]/90 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-2">
                  <RefreshCw className="w-8 h-8 animate-spin text-white" />
                  <p className="text-xs font-bold">{isEn ? 'Verifying token...' : 'টোকেন ভেরিফাই করা হচ্ছে...'}</p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <button
                onClick={simulateScan}
                disabled={scanning}
                className="w-full py-3.5 px-4 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-xs transition flex items-center justify-center text-sm cursor-pointer"
              >
                <QrCode className="w-4 h-4 mr-2" />
                {isEn ? 'Scan with Camera' : 'ক্যামেরা দিয়ে স্ক্যান করুন'}
              </button>

              <div className="flex items-center justify-center space-x-1.5 text-xs text-slate-500 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{isEn ? 'Time-bound cryptographic protection active' : 'টাইম-বাউন্ড ক্রিপ্টোগ্রাফিক সুরক্ষা সক্রিয়'}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-6 rounded-3xl border border-emerald-200 shadow-xl text-center space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl mx-auto flex items-center justify-center border-2 border-emerald-200">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {isEn ? 'Successfully Recorded' : 'সফলভাবে সম্পন্ন'}
              </span>
              <h3 className="text-xl font-display font-bold text-slate-900 mt-2">
                {isEn ? 'Attendance Confirmed!' : 'হাজিরা নিশ্চিত হয়েছে!'}
              </h3>
              <p className="text-xs text-slate-500">
                {isEn ? 'Time: ' : 'সময়: '}{timestamp} | {isEn ? 'Status: ' : 'স্ট্যাটাস: '}<strong className="text-emerald-700 font-bold">{isEn ? 'Present' : 'উপস্থিত'}</strong>
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-left text-xs space-y-1">
              <p><span className="text-slate-400 font-medium">{isEn ? 'Course:' : 'কোর্স:'}</span> SBMC (Small Business Management)</p>
              <p><span className="text-slate-400 font-medium">{isEn ? 'Session:' : 'সেশন:'}</span> {isEn ? 'Session 12: Facebook Ads Campaign' : 'সেশন ১২: ফেসবুক অ্যাডস ক্যাম্পেইন'}</p>
              <p><span className="text-slate-400 font-medium">{isEn ? 'Student ID:' : 'শিক্ষার্থী আইডি:'}</span> S-1001</p>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => router.push('/student/feedback')}
                className="w-full py-3 px-4 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center text-sm cursor-pointer"
              >
                <span>{isEn ? 'Submit Class Feedback (10s)' : 'ক্লাস ফিডব্যাক জমা দিন (১০ সেকেন্ড)'}</span>
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
