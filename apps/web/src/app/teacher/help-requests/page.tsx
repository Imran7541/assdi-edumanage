'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../../../components/navbar';
import { toBnDigits } from '../../../lib/format';
import { CheckCircle2, Clock, MessageSquare, Phone, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';

export default function TeacherHelpRequestsPage() {
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'RESOLVED'>('ALL');
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');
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

  const [requests, setRequests] = useState([
    {
      id: 'req-1',
      studentName: 'আব্দুল্লাহ আল মামুন',
      studentNameEn: 'Abdullah Al Mamun',
      studentId: 'S-1001',
      phone: '01711-XXXXXX',
      topic: 'ফেসবুক অ্যাডস ক্যাম্পেইন ও পিক্সেল সেটআপ',
      topicEn: 'Facebook Ads Campaign & Pixel Setup',
      rating: 2,
      pct: '৪০%',
      pctEn: '40%',
      message: 'ফেসবুক পিক্সেল ইভেন্ট ট্র্যাকিং কীভাবে ওয়েবসাইটের সাথে যুক্ত করব স্পষ্ট বুঝতে পারিনি।',
      messageEn: 'Could not clearly understand how to integrate pixel event tracking with the website.',
      time: 'সকাল ১০:৪৫',
      timeEn: '10:45 AM',
      status: 'PENDING',
      note: null,
    },
    {
      id: 'req-2',
      studentName: 'নাঈম হোসেন',
      studentNameEn: 'Nayeem Hossain',
      studentId: 'S-1008',
      phone: '01822-XXXXXX',
      topic: 'কাস্টম অডিয়েন্স ও রিটার্গেটিং ফানেল',
      topicEn: 'Custom Audience & Retargeting Funnel',
      rating: 1,
      pct: '২০%',
      pctEn: '20%',
      message: 'রিটার্গেটিং অ্যাডসের ক্ষেত্রে কাস্টম অডিয়েন্স সাইজ কত হলে ভালো হয় বুঝতে পারিনি।',
      messageEn: 'Unsure about optimal custom audience size for retargeting campaigns.',
      time: 'সকাল ১০:৪২',
      timeEn: '10:42 AM',
      status: 'PENDING',
      note: null,
    },
    {
      id: 'req-3',
      studentName: 'সাইফুল ইসলাম',
      studentNameEn: 'Saiful Islam',
      studentId: 'S-1014',
      phone: '01933-XXXXXX',
      topic: 'বিজ্ঞাপনের দৈনিক বাজেট নির্ধারণ',
      topicEn: 'Daily Advertising Budget Estimation',
      rating: 2,
      pct: '৪০%',
      pctEn: '40%',
      message: 'ক্ষুদ্র ব্যবসার জন্য টেস্ট ক্যাম্পেইনে দৈনিক বাজেট কীভাবে নির্ধারণ করব?',
      messageEn: 'How to calculate test campaign daily budget for small businesses?',
      time: 'সকাল ১০:৪০',
      timeEn: '10:40 AM',
      status: 'PENDING',
      note: null,
    },
    {
      id: 'req-4',
      studentName: 'রাকিবুল হাসান',
      studentNameEn: 'Rakibul Hasan',
      studentId: 'S-1005',
      phone: '01544-XXXXXX',
      topic: 'ক্যাশফ্লো ম্যানেজমেন্ট ও ইনভেন্টরি ট্র্যাকিং',
      topicEn: 'Cash Flow Management & Inventory Tracking',
      rating: 3,
      pct: '৬০%',
      pctEn: '60%',
      message: 'ইনভেন্টরি সফটওয়্যারে ডেবিট-ক্রেডিট হিসাব মেলানো নিয়ে প্রশ্ন ছিল।',
      messageEn: 'Question regarding balancing debit-credit accounts in inventory software.',
      time: 'গতকাল',
      timeEn: 'Yesterday',
      status: 'RESOLVED',
      note: 'ক্লাস শেষে ফোনে ১০ মিনিট কথা বলে সফটওয়্যারের এন্ট্রি বুঝিয়ে দেওয়া হয়েছে।',
      noteEn: 'Explained software entry over a 10-minute phone call after class.',
    },
  ]);

  const handleResolve = (id: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: 'RESOLVED',
              note: resolutionNote || (isEn ? 'Teacher resolved directly.' : 'শিক্ষক সরাসরি সমাধান প্রদান করেছেন।'),
            }
          : r
      )
    );
    setResolvingId(null);
    setResolutionNote('');
  };

  const filteredRequests = requests.filter((r) => {
    if (filter === 'PENDING') return r.status === 'PENDING';
    if (filter === 'RESOLVED') return r.status === 'RESOLVED';
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F3F7F5] pb-12 flex flex-col font-sans antialiased text-[15px]">
      <Navbar userRole="Teacher" userName={isEn ? "Md. Mizanur Rahman" : "মুহাম্মদ মিজানুর রহমান"} />

      <main className="max-w-5xl mx-auto px-4 py-8 w-full space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Link
              href="/teacher/dashboard"
              className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition shadow-xs cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 text-slate-700" />
            </Link>
            <div>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-[#13884D]">
                {isEn ? 'Student Help Request Queue' : 'শিক্ষার্থী সহায়তা রিকোয়েস্ট কিউ'}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {isEn
                  ? 'List of help requests automatically generated from class feedback'
                  : 'ক্লাস ফিডব্যাক থেকে শিক্ষার্থীদের তৈরি হওয়া হেল্প রিকোয়েস্ট তালিকা'}
              </p>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap bg-slate-200/70 p-1 rounded-xl text-xs font-bold gap-1">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer whitespace-nowrap assdi-pill-btn ${
                filter === 'ALL' ? 'bg-white text-[#13884D] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isEn ? `All (${requests.length})` : `সবগুলো (${toBnDigits(requests.length)})`}
            </button>
            <button
              onClick={() => setFilter('PENDING')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer whitespace-nowrap assdi-pill-btn ${
                filter === 'PENDING' ? 'bg-white text-amber-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isEn
                ? `Pending (${requests.filter((r) => r.status === 'PENDING').length})`
                : `পেন্ডিং (${toBnDigits(requests.filter((r) => r.status === 'PENDING').length)})`}
            </button>
            <button
              onClick={() => setFilter('RESOLVED')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer whitespace-nowrap assdi-pill-btn ${
                filter === 'RESOLVED' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isEn
                ? `Resolved (${requests.filter((r) => r.status === 'RESOLVED').length})`
                : `সমাধানকৃত (${toBnDigits(requests.filter((r) => r.status === 'RESOLVED').length)})`}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredRequests.map((req) => (
            <div
              key={req.id}
              className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4 transition hover:border-[#13884D]/60"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#13884D]/10 text-[#13884D] font-bold flex items-center justify-center text-sm shadow-xs">
                    {req.studentName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      {isEn ? req.studentNameEn : req.studentName}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {isEn ? 'ID: ' : 'আইডি: '}
                      <span className="font-mono text-slate-700 font-bold">{req.studentId}</span> | {isEn ? 'Phone: ' : 'ফোন: '}{isEn ? req.phone : toBnDigits(req.phone)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-xs font-bold whitespace-nowrap">
                    {isEn ? `Rating ${req.rating}/5 (${req.pctEn})` : `রেটিং ${toBnDigits(req.rating)}/৫ (${req.pct})`}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                      req.status === 'PENDING'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {req.status === 'PENDING' ? (isEn ? 'Pending' : 'পেন্ডিং') : (isEn ? 'Resolved' : 'সমাধানকৃত')}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-700">
                  {isEn ? 'Feedback Topic: ' : 'ফিডব্যাক টপিক: '}
                  <span className="text-[#13884D]">{isEn ? req.topicEn : req.topic}</span>
                </p>
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  {isEn ? req.messageEn : req.message}
                </div>
              </div>

              {req.status === 'RESOLVED' && req.note && (
                <div className="p-3 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl text-xs text-emerald-900 flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-bold">{isEn ? 'Resolution Note: ' : 'সমাধান নোট: '}</span>
                    <span>{isEn && req.noteEn ? req.noteEn : req.note}</span>
                  </div>
                </div>
              )}

              {req.status === 'PENDING' && (
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-slate-100">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                    {isEn ? `Requested at ${req.timeEn}` : `অনুরোধের সময়: ${req.time}`}
                  </span>

                  {resolvingId === req.id ? (
                    <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2">
                      <input
                        type="text"
                        value={resolutionNote}
                        onChange={(e) => setResolutionNote(e.target.value)}
                        placeholder={isEn ? "Resolution note (e.g. called & explained)" : "সমাধান নোট (যেমন: ফোনে বুঝিয়ে দেওয়া হয়েছে)"}
                        className="w-full sm:w-72 px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white focus:border-[#13884D] outline-none"
                      />
                      <button
                        onClick={() => handleResolve(req.id)}
                        className="w-full sm:w-auto px-4 py-2 bg-[#13884D] hover:bg-[#0F7642] text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isEn ? 'Save' : 'সংরক্ষণ'}</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setResolvingId(req.id)}
                      className="px-4 py-2 bg-[#13884D] hover:bg-[#0F7642] text-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer"
                    >
                      {isEn ? 'Resolve Request' : 'সমাধান সম্পন্ন করুন'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
