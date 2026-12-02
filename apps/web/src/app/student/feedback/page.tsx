'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AsSunnahLogo } from '../../../components/as-sunnah-logo';
import { LanguageToggle } from '../../../components/language-toggle';
import { OfflineQueue } from '../../../lib/offline-queue';
import { toBnDigits } from '../../../lib/format';
import { CheckCircle2, Send, ArrowLeft, Check, Sparkles, WifiOff, Headphones } from 'lucide-react';

export default function StudentFeedbackPage() {
  const router = useRouter();
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [isOfflineSubmitted, setIsOfflineSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') {
      setLang(saved);
    }
    OfflineQueue.initAutoSync();
  }, []);

  const isEn = lang === 'en';

  const [selectedRating, setSelectedRating] = useState<number>(2);
  const [needHelp, setNeedHelp] = useState<boolean>(true);
  const [feedbackComment, setFeedbackComment] = useState(
    'ফেসবুক পিক্সেল সেটআপ বুঝতে পারছি না, সাহায্য প্রয়োজন।'
  );
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const ratingOptions = [
    {
      r: 1,
      num: isEn ? '1' : '১',
      tag: isEn ? 'Poor' : 'বুঝিনি',
      label: isEn ? "Didn't Understand" : 'একদম বুঝিনি',
      pct: isEn ? '20%' : '২০%',
      desc: isEn
        ? 'Could not follow the topic, need teacher assistance & re-explanation.'
        : 'বিষয়বস্তু বুঝতে পারিনি, বিশেষ সহায়তা ও পুনরায় বুঝিয়ে দেওয়া প্রয়োজন।',
      stars: 1,
      bgLight: 'bg-rose-50/70',
      borderDefault: 'border-rose-200/80',
      borderSelected: 'border-rose-500 ring-2 ring-rose-400 bg-rose-50',
      numColor: 'text-rose-600',
      textColor: 'text-rose-700',
      badgeBg: 'bg-rose-100 text-rose-700',
    },
    {
      r: 2,
      num: isEn ? '2' : '২',
      tag: isEn ? 'Fair' : 'অল্প',
      label: isEn ? 'Partially Understood' : 'অল্প কিছু বুঝেছি',
      pct: isEn ? '40%' : '৪০%',
      desc: isEn
        ? 'Understood a few points, but significant confusion remains.'
        : 'কিছু পয়েন্ট বুঝতে পেরেছি, তবে বেশ কিছু জায়গায় অস্পষ্টতা রয়ে গেছে।',
      stars: 2,
      bgLight: 'bg-orange-50/70',
      borderDefault: 'border-orange-200/80',
      borderSelected: 'border-orange-500 ring-2 ring-orange-400 bg-orange-50',
      numColor: 'text-orange-600',
      textColor: 'text-orange-800',
      badgeBg: 'bg-orange-100 text-orange-700',
    },
    {
      r: 3,
      num: isEn ? '3' : '৩',
      tag: isEn ? 'Moderate' : 'মাঝারি',
      label: isEn ? 'Moderately Understood' : 'মোটামুটি বুঝেছি',
      pct: isEn ? '60%' : '৬০%',
      desc: isEn
        ? 'Basic concept is clear, need more practical exercise.'
        : 'সাধারণ ধারণা পরিষ্কার হয়েছে, নিজে আরও প্র্যাকটিস করতে হবে।',
      stars: 3,
      bgLight: 'bg-amber-50/70',
      borderDefault: 'border-amber-200/80',
      borderSelected: 'border-amber-500 ring-2 ring-amber-400 bg-amber-50',
      numColor: 'text-amber-600',
      textColor: 'text-amber-800',
      badgeBg: 'bg-amber-100 text-amber-700',
    },
    {
      r: 4,
      num: isEn ? '4' : '৪',
      tag: isEn ? 'Good' : 'ভালো',
      label: isEn ? 'Well Understood' : 'ভালোভাবে বুঝেছি',
      pct: isEn ? '80%' : '৮০%',
      desc: isEn
        ? 'Understood most core topics and ready for practical assignment.'
        : 'ক্লাসের অধিকাংশ বিষয় ভালোভাবে বুঝেছি এবং কাজ করতে প্রস্তুত।',
      stars: 4,
      bgLight: 'bg-emerald-50/70',
      borderDefault: 'border-emerald-200/80',
      borderSelected: 'border-emerald-500 ring-2 ring-emerald-400 bg-emerald-50',
      numColor: 'text-emerald-600',
      textColor: 'text-emerald-800',
      badgeBg: 'bg-emerald-100 text-emerald-700',
    },
    {
      r: 5,
      num: isEn ? '5' : '৫',
      tag: isEn ? 'Excellent' : 'সম্পূর্ণ',
      label: isEn ? 'Fully Understood' : 'সম্পূর্ণ বুঝেছি',
      pct: isEn ? '100%' : '১০০%',
      desc: isEn
        ? 'Fully mastered all topics with zero confusion. Alhamdulillah!'
        : 'সম্পূর্ণ টপিক পরিষ্কারভাবে আয়ত্তে এসেছে, কোনো সংশয় নেই। আলহামদুলিল্লাহ!',
      stars: 5,
      bgLight: 'bg-green-50/70',
      borderDefault: 'border-green-200/80',
      borderSelected: 'border-green-600 ring-2 ring-green-500 bg-green-50',
      numColor: 'text-green-600',
      textColor: 'text-green-800',
      badgeBg: 'bg-green-100 text-green-700',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    OfflineQueue.triggerHaptic('success');

    const isOffline = typeof window !== 'undefined' && !navigator.onLine;

    if (isOffline) {
      OfflineQueue.enqueueFeedback({
        rating: selectedRating,
        topic: 'Session 12: Facebook Ads Campaign',
        comment: feedbackComment,
        needHelp,
        studentId: 'S-1001',
      });
      setIsOfflineSubmitted(true);
    }

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F3F7F5] flex flex-col font-sans antialiased text-slate-800 text-[15px]">
      {/* Top Header Navbar */}
      <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <Link href="/student/dashboard" className="flex items-center space-x-2">
            <AsSunnahLogo size="sm" showCard={false} />
            <div className="hidden sm:block">
              <span className="font-black text-slate-900 text-sm sm:text-base block leading-tight">ASSDI</span>
              <span className="text-[11px] text-slate-400 font-medium">As-Sunnah Skill Development Institute</span>
            </div>
          </Link>
          <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs flex items-center whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mr-1.5"></span>
            {isEn ? 'SBMC Batch-01' : 'SBMC ব্যাচ-০১'}
          </span>
        </div>

        <div className="flex items-center space-x-3">
          {/* Segmented BN | EN Toggle */}
          <LanguageToggle onChange={setLang} />

          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-[#13884D] text-white font-bold flex items-center justify-center text-xs shadow-sm">
              {isEn ? 'A' : 'আ'}
            </div>
            <div className="hidden md:block text-left">
              <p className="font-bold text-slate-900 leading-tight text-xs sm:text-sm">
                {isEn ? 'Abdullah Al Mamun' : 'আব্দুল্লাহ আল মামুন'}
              </p>
              <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded">
                {isEn ? 'Student' : 'শিক্ষার্থী'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-8 space-y-5">
        {/* Back Link */}
        <div>
          <button
            onClick={() => router.push('/student/dashboard')}
            className="text-emerald-800 hover:text-emerald-950 font-bold text-xs sm:text-sm flex items-center transition group"
          >
            <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-0.5 transition-transform" />
            <span>{isEn ? 'Back to Dashboard' : 'ড্যাশবোর্ডে ফিরুন'}</span>
          </button>
        </div>

        {/* Page Title & Badges */}
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
              {isEn ? 'Daily Class Feedback' : 'দৈনিক ক্লাসের ফিডব্যাক'}
            </h1>
            <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
              {isEn ? 'Only 10-15s' : 'মাত্র ১০-১৫ সেকেন্ড'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {isEn
              ? 'Session 12 • Facebook Ads Campaign & Audience Strategy • Md. Mizanur Rahman • Saturday, Nov 21, 2026'
              : 'সেশন ১২ • ফেসবুক অ্যাডস ক্যাম্পেইন ও অডিয়েন্স স্ট্র্যাটেজি • মুহাম্মদ মিজানুর রহমান • শনিবার, ২১ নভেম্বর ২০২৬'}
          </p>
        </div>

        {/* Feedback Card Form */}
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md space-y-6"
          >
            {/* Question 1: Comprehension Rating */}
            <div className="space-y-3">
              <label className="block text-xs sm:text-sm font-bold text-slate-900">
                {isEn ? '1. How well did you understand today’s class?' : '১. আজকের ক্লাস আপনি কতটুকু বুঝতে পেরেছেন?'}{' '}
                <span className="text-rose-500">*</span>
              </label>

              {/* 5 Rating Buttons Grid - Clean, spacious, NO text overflow */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
                {ratingOptions.map((opt) => {
                  const isSelected = selectedRating === opt.r;
                  return (
                    <button
                      key={opt.r}
                      type="button"
                      onClick={() => setSelectedRating(opt.r)}
                      className={`relative rounded-2xl border py-2.5 px-1 sm:p-3 flex flex-col items-center justify-between text-center transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? `${opt.borderSelected} shadow-sm scale-[1.02]`
                          : `${opt.bgLight} ${opt.borderDefault} hover:border-slate-300 opacity-80 hover:opacity-100`
                      }`}
                    >
                      {/* Rating Number */}
                      <span className={`text-lg sm:text-2xl font-black ${opt.numColor} leading-none`}>
                        {opt.num}
                      </span>

                      {/* 1-Word Clean Tag (zero truncation, fits in 50px) */}
                      <span className={`text-[11px] sm:text-xs font-bold ${opt.textColor} leading-tight my-1 truncate max-w-full`}>
                        {opt.tag}
                      </span>

                      {/* Percentage Pill */}
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${opt.badgeBg}`}>
                        {opt.pct}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Selected Detail Banner - Full legible title, stars & description */}
              {(() => {
                const currentRating = ratingOptions.find((o) => o.r === selectedRating) || ratingOptions[3];
                return (
                  <div className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex items-start sm:items-center justify-between gap-3 ${
                    currentRating.r >= 4
                      ? 'bg-emerald-50/80 border-emerald-200/90'
                      : currentRating.r === 3
                      ? 'bg-amber-50/80 border-amber-200/90'
                      : 'bg-rose-50/80 border-rose-200/90'
                  }`}>
                    <div className="flex items-start sm:items-center space-x-3 min-w-0">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-black text-sm text-white shadow-xs ${
                        currentRating.r >= 4 ? 'bg-[#13884D]' : currentRating.r === 3 ? 'bg-amber-600' : 'bg-rose-600'
                      }`}>
                        {currentRating.num}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className="font-black text-slate-900 text-xs sm:text-sm">
                            {currentRating.label} ({currentRating.pct})
                          </h4>
                          <span className="text-amber-500 text-xs font-bold tracking-tight">
                            {'★'.repeat(currentRating.stars)}{'☆'.repeat(5 - currentRating.stars)}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-relaxed mt-0.5">
                          {currentRating.desc}
                        </p>
                      </div>
                    </div>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-white shadow-2xs ${
                      currentRating.r >= 4 ? 'bg-[#13884D]' : currentRating.r === 3 ? 'bg-amber-600' : 'bg-rose-600'
                    }`}>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Question 2: Help Request */}
            <div className="space-y-3 pt-1">
              <label className="block text-xs sm:text-sm font-bold text-slate-900">
                {isEn ? '2. Do you need teacher assistance on this topic?' : '২. এই বিষয়ে আপনার কি শিক্ষকের সহযোগিতা প্রয়োজন?'}{' '}
                <span className="text-rose-500">*</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setNeedHelp(false)}
                  className={`p-3.5 rounded-2xl border text-left transition flex items-center space-x-3 cursor-pointer ${
                    !needHelp
                      ? 'bg-emerald-50/80 border-2 border-[#13884D] text-[#13884D] shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    !needHelp ? 'bg-[#13884D] text-white shadow-2xs' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                      {isEn ? 'No, I understood well' : 'না, বুঝতে পেরেছি'}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">
                      {isEn ? 'No extra assistance needed' : 'কোনো সহায়তার প্রয়োজন নেই'}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setNeedHelp(true)}
                  className={`p-3.5 rounded-2xl border text-left transition flex items-center space-x-3 cursor-pointer ${
                    needHelp
                      ? 'bg-amber-50/80 border-2 border-amber-600 text-amber-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    needHelp ? 'bg-amber-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                      {isEn ? 'Yes, I need help' : 'হ্যাঁ, শিক্ষকের সাহায্য চাই'}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">
                      {isEn ? 'Add to help request queue' : 'টিচারের কাছে সাহায্য রিকোয়েস্ট যাবে'}
                    </p>
                  </div>
                </button>
              </div>

              {/* Conditional Help Details */}
              {needHelp && (
                <div className="space-y-2 pt-2 animate-in fade-in duration-200">
                  <div className="flex items-center space-x-2">
                    <label className="text-xs sm:text-sm font-bold text-slate-800">
                      {isEn ? 'Which part are you struggling with? (Optional)' : 'কোন বিষয়ে সাহায্য চান? লিখুন'}
                    </label>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                      {isEn ? 'Optional' : 'ঐচ্ছিক'}
                    </span>
                  </div>

                  <textarea
                    rows={3}
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    placeholder={
                      isEn
                        ? 'Describe your specific issue or topic...'
                        : 'নির্দিষ্ট সমস্যা বা বিষয়বস্তুর বিবরণ লিখুন...'
                    }
                    className="w-full p-3 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-800 outline-none focus:border-[#13884D] transition shadow-xs"
                  />

                  <p className="text-xs text-slate-400 font-medium">
                    {isEn
                      ? 'This message will appear in your teacher’s help request queue.'
                      : 'এই মেসেজটি আপনার টিচারের কাছে হেল্প রিকোয়েস্ট হিসেবে যাবে। না লিখলেও চলবে।'}
                  </p>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="space-y-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-2xl shadow-md transition flex items-center justify-center space-x-2 text-sm sm:text-base disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>
                  {submitting
                    ? (isEn ? 'Submitting...' : 'জমা হচ্ছে...')
                    : (isEn ? 'Submit Feedback' : 'ফিডব্যাক জমা দিন')}
                </span>
              </button>

              {/* Footnotes */}
              <div className="text-center text-xs text-slate-500 space-y-0.5">
                <p>
                  {isEn
                    ? 'Feedback can be given only once per session.'
                    : 'একটি সেশনে একবারই ফিডব্যাক দেওয়া যায়।'}
                </p>
                <p>
                  {isEn
                    ? 'Feedback does not count as attendance — QR Scan is required separately.'
                    : 'ফিডব্যাক দিলে হাজিরা হয় না — হাজিরার জন্য QR স্ক্যান আলাদা করতে হয়।'}
                </p>
              </div>
            </div>
          </form>
        ) : (
          <div className="bg-white p-8 rounded-3xl border border-emerald-200 shadow-xl text-center space-y-5 animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl mx-auto flex items-center justify-center border-2 border-emerald-200">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                {isEn ? 'Thank You! Your feedback was submitted.' : 'ধন্যবাদ! আপনার ফিডব্যাক সফলভাবে গৃহীত হয়েছে'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                {isEn
                  ? `Rating: ${selectedRating} / 5 (${selectedRating * 20}%) • Session 12`
                  : `রেটিং: ${toBnDigits(selectedRating)} / ৫ (${toBnDigits(selectedRating * 20)}%) • সেশন ১২`}
              </p>
              {isOfflineSubmitted && (
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full mt-2">
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>
                    {isEn
                      ? 'Saved to offline queue — will auto-sync when online'
                      : 'অফলাইন কিউতে সংরক্ষিত হয়েছে — নেটওয়ার্ক ফিরলে স্বয়ংক্রিয়ভাবে সিঙ্ক হবে'}
                  </span>
                </div>
              )}
            </div>

            {needHelp && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs sm:text-sm text-amber-900 font-medium max-w-md mx-auto">
                {isEn
                  ? 'Your help request has been forwarded directly to Instructor Md. Mizanur Rahman’s dashboard.'
                  : 'আপনার হেল্প রিকোয়েস্ট সরাসরি শিক্ষক মুহাম্মদ মিজানুর রহমানের ড্যাশবোর্ডে পাঠানো হয়েছে।'}
              </div>
            )}

            <button
              onClick={() => router.push('/student/dashboard')}
              className="px-6 py-2.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-md transition text-xs sm:text-sm"
            >
              {isEn ? 'Return to Dashboard' : 'ড্যাশবোর্ডে ফিরে যান'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
