'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../../../components/navbar';
import { BottomNav } from '../../../components/bottom-nav';
import { toBnDigits } from '../../../lib/format';
import { CheckCircle2, AlertCircle, Clock, BookOpen, Calendar } from 'lucide-react';

export default function StudentProgressPage() {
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

  const sessionHistory = [
    {
      date: isEn ? 'Nov 20, 2026' : '২০ নভে ২০২৬',
      topic: isEn ? 'Facebook Ads Campaign & Retargeting' : 'ফেসবুক অ্যাডস ক্যাম্পেইন ও রিটার্গেটিং',
      rating: 4,
      pct: isEn ? '80%' : '৮০%',
      status: isEn ? 'Present' : 'উপস্থিত',
      help: isEn ? 'Resolved' : 'সমাধানকৃত',
    },
    {
      date: isEn ? 'Nov 18, 2026' : '১৮ নভে ২০২৬',
      topic: isEn ? 'Cash Flow & Budget for Small Business' : 'ক্ষুদ্র ব্যবসার জন্য ক্যাশফ্লো ও বাজেট',
      rating: 5,
      pct: isEn ? '100%' : '১০০%',
      status: isEn ? 'Present' : 'উপস্থিত',
      help: isEn ? 'Not needed' : 'প্রয়োজন হয়নি',
    },
    {
      date: isEn ? 'Nov 15, 2026' : '১৫ নভে ২০২৬',
      topic: isEn ? 'Product Pricing & Profit Margin' : 'পণ্য মূল্য নির্ধারণ ও প্রফিট মার্জিন',
      rating: 3,
      pct: isEn ? '60%' : '৬০%',
      status: isEn ? 'Present' : 'উপস্থিত',
      help: isEn ? 'Resolved' : 'সমাধানকৃত',
    },
    {
      date: isEn ? 'Nov 12, 2026' : '১২ নভে ২০২৬',
      topic: isEn ? 'Market Research & Customer Segmentation' : 'মার্কেট রিসার্চ ও কাস্টমার সেগমেন্টেশন',
      rating: 5,
      pct: isEn ? '100%' : '১০০%',
      status: isEn ? 'Present' : 'উপস্থিত',
      help: isEn ? 'Not needed' : 'প্রয়োজন হয়নি',
    },
    {
      date: isEn ? 'Nov 10, 2026' : '১০ নভে ২০২৬',
      topic: isEn ? 'Business License & Trade License Rules' : 'ব্যবসায়িক লাইসেন্স ও ট্রেড লাইসেন্স নিয়মাবলী',
      rating: 4,
      pct: isEn ? '80%' : '৮০%',
      status: isEn ? 'Present' : 'উপস্থিত',
      help: isEn ? 'Not needed' : 'প্রয়োজন হয়নি',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F7F5] pb-20 sm:pb-8 flex flex-col font-sans antialiased text-[15px]">
      <Navbar userRole="Student" userName={isEn ? "Abdullah Al Mamun" : "আব্দুল্লাহ আল মামুন"} />

      <main className="max-w-4xl mx-auto px-4 py-6 w-full space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#13884D]">
            {isEn ? 'My Learning Journey & Progress' : 'আমার লার্নিং জার্নি ও অগ্রগতি'}
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            {isEn ? 'Small Business Management Course (SBMC) - Batch 01' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC) - ব্যাচ ০১'}
          </p>
        </div>

        {/* 4 Metric KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-center">
            <span className="text-xs text-slate-500 font-medium">{isEn ? 'Total Classes' : 'মোট ক্লাস'}</span>
            <p className="text-2xl font-bold text-slate-900 mt-1">{isEn ? '12' : '১২'}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-center">
            <span className="text-xs text-slate-500 font-medium">{isEn ? 'Attendance' : 'উপস্থিতি'}</span>
            <p className="text-2xl font-bold text-emerald-600 mt-1">{isEn ? '92%' : '৯২%'}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-center">
            <span className="text-xs text-slate-500 font-medium">{isEn ? 'Average Rating' : 'গড় রেটিং'}</span>
            <p className="text-2xl font-bold text-[#13884D] mt-1">{isEn ? '4.2 / 5' : '৪.২ / ৫'}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm text-center">
            <span className="text-xs text-slate-500 font-medium">{isEn ? 'Help Requests' : 'হেল্প রিকোয়েস্ট'}</span>
            <p className="text-2xl font-bold text-amber-600 mt-1">{isEn ? '2 / 2' : '২ / ২'}</p>
          </div>
        </div>

        {/* Weekly Understanding Curve (Visual representation) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
          <h3 className="font-display font-bold text-sm text-slate-900">
            {isEn ? 'Comprehension Trend across Last 5 Classes' : 'গত ৫টি ক্লাসের বোধগম্যতা ট্রেন্ড'}
          </h3>
          <div className="grid grid-cols-5 gap-2 items-end h-40 pt-6 px-2 border-b border-slate-100">
            <div className="flex flex-col items-center space-y-2">
              <span className="text-[11px] font-bold text-slate-700">{isEn ? '80%' : toBnDigits('80%')}</span>
              <div className="w-full max-w-[40px] bg-[#13884D]/80 rounded-t-lg h-[80%]"></div>
              <span className="text-[10px] text-slate-400 font-medium text-center">{isEn ? 'Session 8' : 'সেশন ৮'}</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <span className="text-[11px] font-bold text-slate-700">{isEn ? '100%' : toBnDigits('100%')}</span>
              <div className="w-full max-w-[40px] bg-[#13884D] rounded-t-lg h-[100%]"></div>
              <span className="text-[10px] text-slate-400 font-medium text-center">{isEn ? 'Session 9' : 'সেশন ৯'}</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <span className="text-[11px] font-bold text-slate-700">{isEn ? '60%' : toBnDigits('60%')}</span>
              <div className="w-full max-w-[40px] bg-[#E0A96D] rounded-t-lg h-[60%]"></div>
              <span className="text-[10px] text-slate-400 font-medium text-center">{isEn ? 'Session 10' : 'সেশন ১০'}</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <span className="text-[11px] font-bold text-slate-700">{isEn ? '100%' : toBnDigits('100%')}</span>
              <div className="w-full max-w-[40px] bg-[#13884D] rounded-t-lg h-[100%]"></div>
              <span className="text-[10px] text-slate-400 font-medium text-center">{isEn ? 'Session 11' : 'সেশন ১১'}</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <span className="text-[11px] font-bold text-slate-700">{isEn ? '80%' : toBnDigits('80%')}</span>
              <div className="w-full max-w-[40px] bg-[#13884D]/80 rounded-t-lg h-[80%]"></div>
              <span className="text-[10px] text-slate-400 font-medium text-center">{isEn ? 'Session 12' : 'সেশন ১২'}</span>
            </div>
          </div>
        </div>

        {/* Historical Table */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900">
              {isEn ? 'Class by Class Detailed History' : 'ক্লাস ভিত্তিক বিস্তারিত হিস্ট্রি'}
            </h3>
            <span className="text-xs text-slate-400 font-medium">{isEn ? 'Recent 5 sessions' : 'সাম্প্রতিক ৫টি সেশন'}</span>
          </div>
          <div className="divide-y divide-slate-100 text-xs">
            {sessionHistory.map((item, idx) => (
              <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 transition">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-medium text-slate-500">{item.date}</span>
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded font-bold text-[10px] border border-emerald-200">
                      {item.status}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">{item.topic}</h4>
                </div>
                <div className="flex items-center space-x-4 self-end sm:self-auto">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-medium">{isEn ? 'Rating' : 'রেটিং'}</span>
                    <span className="font-bold text-slate-800 text-xs">
                      {isEn ? `${item.rating}/5 (${item.pct})` : `${toBnDigits(item.rating)}/৫ (${item.pct})`}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-medium">{isEn ? 'Teacher Help' : 'টিচার হেল্প'}</span>
                    <span className={`font-bold text-xs ${item.help === 'সমাধানকৃত' || item.help === 'Resolved' ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {item.help}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
