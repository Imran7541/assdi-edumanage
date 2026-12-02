'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AsSunnahLogo } from '../../../components/as-sunnah-logo';
import { LanguageToggle } from '../../../components/language-toggle';
import { ApiClient } from '../../../lib/api-client';
import { OfflineQueue } from '../../../lib/offline-queue';
import { formatNum, formatPercent, formatRatio, toBnDigits } from '../../../lib/format';
import { ProfessionalQrCode } from '../../../components/professional-qr-code';
import {
  LayoutDashboard,
  BookOpen,
  UserCheck,
  MessageSquare,
  TrendingUp,
  Headphones,
  Bell,
  Settings,
  Search,
  QrCode,
  CheckCircle2,
  Clock,
  ChevronRight,
  LogOut,
  AlertCircle,
  Calendar,
  X,
  Star,
  Send,
  Plus,
  FileText,
  Download,
  Check,
  Camera,
  ShieldCheck,
  User,
  Key,
  ArrowLeft,
  Globe,
  Menu,
  Smartphone,
  Monitor,
  Wifi,
  Battery,
  Trophy,
  Flame,
  Sparkles,
  MapPin,
  ShieldAlert,
  Radio,
  Lock,
  KeyRound,
  RefreshCw,
  GraduationCap,
  ChevronDown,
  CheckSquare,
  Play,
  Info,
  Megaphone
} from 'lucide-react';

export default function StudentDashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState<'ড্যাশবোর্ড' | 'আমার ক্লাস' | 'হাজিরা' | 'ফিডব্যাক' | 'আমার প্রগ্রেস' | 'হেল্প রিকোয়েস্ট' | 'নোটিশ' | 'সেটিংস'>('ড্যাশবোর্ড');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('desktop');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  // Searchable Student items
  const studentSearchItems = [
    { type: 'class', titleEn: 'SBMC Batch 01: Business Operation', titleBn: 'এসবিএমসি ব্যাচ ০১: বিজনেস অপারেশন', subEn: 'Today 10:00 AM • Room 101', subBn: 'আজ সকাল ১০:০০ • রুম ১০১', tab: 'আমার ক্লাস' },
    { type: 'class', titleEn: 'Session 12: Facebook Ads Campaign', titleBn: 'সেশন ১২: ফেসবুক অ্যাডস ক্যাম্পেইন', subEn: 'Upcoming • Room 202', subBn: 'আসন্ন • রুম ২০২', tab: 'আমার ক্লাস' },
    { type: 'class', titleEn: 'Session 13: E-Commerce Strategy', titleBn: 'সেশন ১৩: ইকমার্স স্ট্র্যাটেজি', subEn: 'Upcoming • Room 202', subBn: 'আসন্ন • রুম ২০২', tab: 'আমার ক্লাস' },
    { type: 'topic', titleEn: 'Attendance Record: 99%', titleBn: 'উপস্থিতির হার: ৯৯%', subEn: '12 out of 12 classes attended', subBn: '১২টির মধ্যে ১২টি ক্লাসে উপস্থিত', tab: 'হাজিরা' },
    { type: 'topic', titleEn: 'Learning Progress: 78%', titleBn: 'লার্নিং প্রগ্রেস: ৭৮%', subEn: 'On track with syllabus', subBn: 'সিলেবাস অনুযায়ী চলমান', tab: 'আমার প্রগ্রেস' },
    { type: 'help', titleEn: 'Help: Facebook Pixel Setup', titleBn: 'সহায়তা: ফেসবুক পিক্সেল সেটআপ', subEn: 'Pending instructor review', subBn: 'শিক্ষকের পর্যালোচনায় অপেক্ষমাণ', tab: 'হেল্প রিকোয়েস্ট' },
    { type: 'help', titleEn: 'Help: Chapter 3 Questions', titleBn: 'সহায়তা: অধ্যায় ৩ প্রশ্নাবলি', subEn: 'Submitted 2 hours ago', subBn: '২ ঘণ্টা আগে দাখিলকৃত', tab: 'হেল্প রিকোয়েস্ট' },
    { type: 'nav', titleEn: 'Give Class Feedback', titleBn: 'ক্লাস ফিডব্যাক দিন', subEn: "Rate today's class", subBn: 'আজকের ক্লাসের রেটিং দিন', tab: 'ফিডব্যাক' },
    { type: 'nav', titleEn: 'Notice Board', titleBn: 'নোটিশ বোর্ড', subEn: 'View recent announcements', subBn: 'সাম্প্রতিক নোটিশ দেখুন', tab: 'নোটিশ' },
  ];

  const filteredStudentItems = studentSearchItems.filter(item => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      item.titleEn.toLowerCase().includes(q) ||
      item.titleBn.includes(q) ||
      item.subEn.toLowerCase().includes(q) ||
      item.subBn.includes(q) ||
      item.tab.toLowerCase().includes(q) ||
      q === 'class' ||
      q === 'ক্লাস'
    );
  });

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') {
      setLang(saved);
    }

    const mq = window.matchMedia('(max-width: 639px)');
    const syncViewport = () => setIsCompactViewport(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  const isEn = lang === 'en';

  // Dynamic Student State
  const [hasScannedAttendance, setHasScannedAttendance] = useState(false);
  const [hasSubmittedFeedback, setHasSubmittedFeedback] = useState(false);
  const [attendanceRate, setAttendanceRate] = useState(92);
  const [feedbackCount, setFeedbackCount] = useState(18);

  // Modals state
  const [showQrModal, setShowQrModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showNewHelpModal, setShowNewHelpModal] = useState(false);

  // Anti-Proxy & Location Security State
  const [studentLocationMode, setStudentLocationMode] = useState<'in_class' | 'remote'>('in_class');
  const [enteredPin, setEnteredPin] = useState('৭৮৪৬');
  const [scanError, setScanError] = useState<string | null>(null);
  const [isScanningActive, setIsScanningActive] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);

  // Feedback form state
  const [selectedRating, setSelectedRating] = useState<number>(4);
  const [feedbackTopic, setFeedbackTopic] = useState('ফেসবুক পিক্সেল সেটআপ');
  const [feedbackComment, setFeedbackComment] = useState('');
  const [needHelp, setNeedHelp] = useState(false);

  // Help Requests state
  const [helpRequests, setHelpRequests] = useState([
    {
      id: 1,
      topic: 'ফেসবুক পিক্সেল সেটআপ',
      details: 'ফেসবুক পিক্সেল সেটআপ বুঝতে পারছি না, সাহায্য প্রয়োজন।',
      session: 'সেশন ১২ • আজ সকাল ১১:৪০',
      rating: '২/৫',
      status: 'Pending',
    },
    {
      id: 2,
      topic: 'বাজেট নির্ধারণের ফর্মুলা',
      details: 'বাজেট নির্ধারণের ফর্মুলাটা আরেকবার বুঝিয়ে দিলে ভালো হতো।',
      session: 'সেশন ১০ • ১৯ নভেম্বর',
      rating: '২/৫',
      status: 'সমাধানকৃত',
    },
    {
      id: 3,
      topic: 'অডিয়েন্স সেটআপ',
      details: 'কাস্টম অডিয়েন্স কীভাবে তৈরি করব বুঝতে পারছি না।',
      session: 'সেশন ৮ • ১৮ নভেম্বর',
      rating: '২/৫',
      status: 'সমাধানকৃত',
    },
  ]);

  const [newHelpTopic, setNewHelpTopic] = useState('');
  const [newHelpDetails, setNewHelpDetails] = useState('');

  // Handle QR scanning simulation with Geofence & Anti-Proxy Check
  const handleSimulateScan = () => {
    setIsScanningActive(true);
    setScanError(null);
    setScanSuccess(false);
    setTimeout(() => {
      setIsScanningActive(false);
      if (studentLocationMode === 'remote') {
        OfflineQueue.triggerHaptic('error');
        setScanError(
          isEn
            ? 'Attendance Blocked: You are 3.5 km away from As-Sunnah Campus. Remote proxy attendance is strictly prohibited.'
            : 'প্রক্সি প্রতিরোধ: আপনি আস-সুন্নাহ ক্যাম্পাস থেকে ৩.৫ কিমি দূরে শনাক্ত হয়েছেন। ক্লাসরুমে সশরীরে উপস্থিত না থাকলে হাজিরা দেওয়া সম্ভব নয়।'
        );
      } else {
        OfflineQueue.triggerHaptic('success');
        setHasScannedAttendance(true);
        setAttendanceRate(96);
        setScanSuccess(true);
      }
    }, 850);
  };

  // Handle feedback submission
  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    OfflineQueue.triggerHaptic('success');
    setHasSubmittedFeedback(true);
    setFeedbackCount((prev) => prev + 1);

    if (needHelp && feedbackComment) {
      setHelpRequests((prev) => [
        {
          id: Date.now(),
          topic: feedbackTopic || 'সেশন ১২ সহায়তা',
          details: feedbackComment,
          session: 'সেশন ১২ • আজ ' + toBnDigits(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })),
          rating: `${selectedRating}/৫`,
          status: 'Pending',
        },
        ...prev,
      ]);
    }

    setShowFeedbackModal(false);
  };

  // Handle create new help request
  const handleCreateHelp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHelpTopic) return;
    setHelpRequests((prev) => [
      {
        id: Date.now(),
        topic: newHelpTopic,
        details: newHelpDetails || 'শিক্ষকের সহায়তা প্রয়োজন।',
        session: 'সেশন ১২ • আজ ' + toBnDigits(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })),
        rating: 'সহায়তা কিউ',
        status: 'Pending',
      },
      ...prev,
    ]);
    setNewHelpTopic('');
    setNewHelpDetails('');
    setShowNewHelpModal(false);
  };

  const handleLogout = () => {
    ApiClient.clearToken();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#F3F7F5] flex flex-col text-slate-800 font-sans antialiased text-[15px]">
      {/* Main Container Wrapper */}
      <div className={`flex-1 flex ${viewMode === 'mobile' ? 'sm:bg-slate-900/10 sm:py-6 sm:items-center sm:justify-center sm:overflow-y-auto' : ''}`}>
        {/* ======================================================== */}
        {/* 1. LEFT SIDEBAR (LIGHT MINT THEME & BOTTOM WAVES)       */}
        {/* ======================================================== */}
        {viewMode === 'desktop' && (
          <aside className="hidden lg:flex w-64 lg:w-72 bg-gradient-to-b from-[#FCFEFD] via-[#F3FEF7] to-[#EAF8F0] text-slate-800 flex-col shrink-0 sticky top-0 h-screen z-20 relative select-none">
            {/* Top Connected Institutional Brand Header (Exact h-14 sm:h-16 match with Main Header, seamless zero vertical border) */}
            <div className="h-14 sm:h-16 px-4 flex items-center space-x-3 border-b border-slate-200/80 bg-white shrink-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center p-0.5 shrink-0">
                <img src="/assdi-logo.png" alt="As-Sunnah" className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] lg:text-xs font-black tracking-wider text-[#128B47] uppercase leading-tight truncate">
                  AS-SUNNAH
                </div>
                <div className="text-[7.5px] lg:text-[8px] font-bold tracking-widest text-[#128B47] uppercase leading-none truncate">
                  SKILL DEVELOPMENT INSTITUTE
                </div>
                <div className="text-[10px] lg:text-[11px] font-extrabold text-slate-900 leading-tight truncate mt-0.5">
                  ASSDI <span className="text-[#13884D]">EduManage</span>
                </div>
              </div>
            </div>

            {/* Sidebar Body & Footer (border-r starts cleanly below the top header bar) */}
            <div className="flex-1 flex flex-col justify-between min-h-0 overflow-y-auto border-r border-emerald-100/90">
              <div className="flex flex-col flex-1 min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-emerald-200/60 z-10">
                {/* 8 Navigation Menu Items matching reference image */}
                <nav className="px-3 py-2 space-y-1.5 font-bold text-xs lg:text-[14px]">
                  {[
                    { id: 'ড্যাশবোর্ড', label: isEn ? 'Dashboard' : 'ড্যাশবোর্ড', icon: LayoutDashboard },
                    { id: 'আমার ক্লাস', label: isEn ? 'My Classes' : 'আমার ক্লাস', icon: BookOpen },
                    { id: 'হাজিরা', label: isEn ? 'Attendance' : 'হাজিরা', icon: UserCheck },
                    { id: 'আমার প্রগ্রেস', label: isEn ? 'Learning Progress' : 'লার্নিং প্রগ্রেস', icon: TrendingUp },
                    { id: 'ফিডব্যাক', label: isEn ? 'Feedback' : 'ফিডব্যাক', icon: MessageSquare },
                    { id: 'হেল্প রিকোয়েস্ট', label: isEn ? 'Help Requests' : 'হেল্প রিকোয়েস্ট', icon: Headphones, badge: helpRequests.filter(h => h.status === 'Pending').length || 1 },
                    { id: 'নোটিশ', label: isEn ? 'Notices' : 'নোটিশ', icon: Bell },
                    { id: 'সেটিংস', label: isEn ? 'Settings' : 'সেটিংস', icon: Settings },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = activeMenu === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveMenu(item.id as any)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition text-left cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                            : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                        }`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-[#14A34E]'}`} />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {Boolean(item.badge) && (
                          <span className="w-5 h-5 rounded-full text-[10px] font-bold bg-[#E53935] text-white flex items-center justify-center shrink-0 shadow-xs tabular-nums">
                            {isEn ? item.badge : toBnDigits(item.badge as number)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Bottom Profile, Logout & Organic Waves Footer */}
              <div className="pt-3 border-t border-emerald-100/90 space-y-2.5 bg-transparent shrink-0 relative z-10">
                <div className="px-3.5 space-y-2.5">
                  {/* Profile Card */}
                  <div className="bg-[#EAF8F0] border border-[#C5EBD4] rounded-2xl p-2.5 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300/60 overflow-hidden shrink-0 shadow-2xs">
                        <img src="/images/student_imran_avatar.png" alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs lg:text-sm font-extrabold text-slate-900 truncate">{isEn ? 'Imran Hossain' : 'ইমরান হোসেন'}</div>
                        <div className="text-[10px] lg:text-xs text-slate-600 font-medium truncate">
                          {isEn ? 'Student • SBMC-01' : 'শিক্ষার্থী • এসবিএমসি-০১'}
                        </div>
                      </div>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-[#14A34E] ring-4 ring-[#C5EBD4]" />
                  </div>

                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-2xl text-xs lg:text-sm font-bold text-[#E53935] bg-white hover:bg-rose-50/60 border border-emerald-200/90 transition cursor-pointer shadow-2xs"
                  >
                    <LogOut className="w-4 h-4 text-[#E53935]" />
                    <span>{isEn ? 'Logout' : 'লগআউট'}</span>
                  </button>

                  {/* Sidebar Foundation Footer */}
                  <div className="pt-2 pb-3 text-center">
                    <div className="text-[11px] lg:text-xs font-semibold text-[#128B47] uppercase tracking-wider">
                      {isEn ? 'As-Sunnah Foundation' : 'আস-সুন্নাহ ফাউন্ডেশন'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* ======================================================== */}
        {/* MOBILE SLIDE-OVER DRAWER (SHOWN WHEN mobileMenuOpen)    */}
        {/* ======================================================== */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Slide-out drawer with unified light mint theme */}
            <aside className="fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-[#FCFEFD] via-[#F3FEF7] to-[#EAF8F0] text-slate-800 border-r border-emerald-100 flex flex-col justify-between shadow-2xl z-50 animate-in slide-in-from-left duration-200">
              <div className="p-4 space-y-4 flex-1 overflow-y-auto">
                {/* 1. Official As-Sunnah Institutional Brand Header */}
                <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 flex items-center justify-center p-0.5 shrink-0">
                      <img src="/assdi-logo.png" alt="Logo" className="w-full h-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-xs text-[#128B47] uppercase tracking-wider">AS-SUNNAH</h3>
                      <p className="text-[8px] text-[#128B47] uppercase tracking-wide font-bold">Skill Development Institute</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-emerald-100/60 cursor-pointer transition"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* 2. Sub-Brand / Student Role Card */}
                <div className="bg-[#EAF8F0] border border-[#C5EBD4] rounded-2xl p-2.5 text-center shadow-2xs">
                  <div className="text-xs font-extrabold text-slate-900 truncate">ASSDI EduManage</div>
                  <div className="text-[10px] text-[#128B47] font-semibold truncate mt-0.5">
                    {isEn ? 'Student Academic Portal' : 'শিক্ষার্থী একাডেমি পোর্টাল'}
                  </div>
                </div>

                {/* 3. Navigation Menu Items */}
                <nav className="space-y-1.5 font-bold text-xs pt-1">
                  {[
                    { id: 'ড্যাশবোর্ড', label: isEn ? 'Dashboard' : 'ড্যাশবোর্ড', icon: LayoutDashboard },
                    { id: 'আমার ক্লাস', label: isEn ? 'My Classes' : 'আমার ক্লাস', icon: BookOpen },
                    { id: 'হাজিরা', label: isEn ? 'Attendance' : 'হাজিরা', icon: UserCheck },
                    { id: 'আমার প্রগ্রেস', label: isEn ? 'Learning Progress' : 'লার্নিং প্রগ্রেস', icon: TrendingUp },
                    { id: 'ফিডব্যাক', label: isEn ? 'Feedback' : 'ফিডব্যাক', icon: MessageSquare },
                    { id: 'হেল্প রিকোয়েস্ট', label: isEn ? 'Help Requests' : 'হেল্প রিকোয়েস্ট', icon: Headphones, badge: helpRequests.filter(h => h.status === 'Pending').length || 1 },
                    { id: 'নোটিশ', label: isEn ? 'Notices' : 'নোটিশ', icon: Bell },
                    { id: 'সেটিংস', label: isEn ? 'Settings' : 'সেটিংস', icon: Settings },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = activeMenu === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveMenu(item.id as any);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl transition text-left cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                            : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                        }`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#14A34E]'}`} />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {Boolean(item.badge) && (
                          <span className="w-4 h-4 rounded-full text-[9px] font-bold bg-[#E53935] text-white flex items-center justify-center shrink-0">
                            {isEn ? item.badge : toBnDigits(item.badge as number)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* 4. Drawer Footer: Logout & Waves */}
              <div className="pt-3 border-t border-emerald-100 text-center relative overflow-hidden bg-transparent">
                <div className="px-3 pb-2 space-y-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-2xl text-xs font-bold text-[#E53935] bg-white hover:bg-rose-50/60 border border-emerald-200/90 transition cursor-pointer shadow-2xs"
                  >
                    <LogOut className="w-4 h-4 text-[#E53935]" />
                    <span>{isEn ? 'Logout' : 'লগআউট'}</span>
                  </button>
                  <p className="text-[10px] text-[#128B47] font-semibold tracking-wide uppercase pb-2">
                    {isEn ? 'As-Sunnah Foundation' : 'আস-সুন্নাহ ফাউন্ডেশন'}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* ======================================================== */}
        {/* 2. MAIN WORKSPACE / PHONE DEVICE FRAME                   */}
        {/* ======================================================== */}
        <div
          className={`flex-1 flex flex-col min-w-0 ${
            viewMode === 'mobile'
              ? 'w-full max-w-full sm:max-w-[420px] sm:h-[860px] sm:max-h-[92vh] sm:rounded-[44px] sm:shadow-2xl sm:border-[10px] sm:border-slate-900 sm:bg-[#F3F7F5] overflow-x-hidden relative sm:ring-4 sm:ring-slate-900/10'
              : 'h-screen overflow-y-auto'
          }`}
        >
          {/* Top Notch & Status Bar for Desktop Phone Simulator */}
          {viewMode === 'mobile' && (
            <div className="hidden sm:block bg-white shrink-0 z-40 border-b border-slate-100 select-none">
              <div className="h-4 flex items-center justify-center pt-1">
                <div className="w-24 h-3.5 bg-slate-900 rounded-full flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-slate-800 ring-1 ring-slate-700"></div>
                </div>
              </div>
              <div className="px-6 py-1 flex items-center justify-between text-[11px] font-bold text-slate-700">
                <span>9:41</span>
                <div className="flex items-center space-x-2 text-slate-600">
                  <Wifi className="w-3 h-3" />
                  <span className="text-[10px]">5G</span>
                  <Battery className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          )}

          {/* Inner scrollable area when in mobile simulator or fluid */}
          <div className={`flex-1 flex flex-col min-w-0 ${viewMode === 'mobile' ? 'overflow-y-auto overflow-x-hidden relative max-w-full' : ''}`}>
            {/* Top Header matching reference (Expanded & Mobile-Optimized) */}
            <header className="h-16 bg-white border-b border-slate-200/80 px-2.5 sm:px-6 flex items-center justify-between gap-2 sticky top-0 z-30 shrink-0 w-full">
              <div className="flex items-center shrink-0">
                {/* Hamburger button */}
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className={`p-1.5 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 cursor-pointer shrink-0 assdi-pill-btn ${viewMode === 'mobile' ? 'block' : 'lg:hidden'}`}
                  title={isEn ? "Open menu" : "মেন্যু খুলুন"}
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>

              {/* Centered Search Bar with Live Dropdown Palette */}
              <div className="flex-1 min-w-0 sm:mx-2 max-w-none sm:max-w-md relative">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isEn ? 'Search...' : (viewMode === 'mobile' || isCompactViewport ? 'খুঁজুন...' : 'অনুসন্ধান...')}
                    className={`w-full pl-8 ${searchQuery ? 'pr-7' : 'pr-3'} py-1.5 sm:py-2 bg-slate-50 border border-slate-200/80 rounded-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#13884D]/30 focus:border-[#13884D] transition`}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer assdi-pill-btn"
                      title={isEn ? "Clear" : "মুছুন"}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Instant Live Search Palette Dropdown */}
                {searchQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-slate-200/90 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150 max-h-80 overflow-y-auto">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 text-[11px] font-semibold text-slate-500">
                      <span>{isEn ? 'Search Results' : 'অনুসন্ধান ফলাফল'}</span>
                      <button
                        onClick={() => setSearchQuery('')}
                        className="text-slate-400 hover:text-slate-600 text-xs cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    {filteredStudentItems.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-500">
                        {isEn
                          ? `No results found for "${searchQuery}"`
                          : `"${searchQuery}" সম্পর্কিত কোনো ফলাফল পাওয়া যায়নি`}
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {filteredStudentItems.map((item, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              setActiveMenu(item.tab as any);
                              setSearchQuery('');
                            }}
                            className="p-2 hover:bg-emerald-50/70 rounded-xl cursor-pointer flex items-center justify-between group transition-colors"
                          >
                            <div className="flex items-center space-x-2.5 min-w-0">
                              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#13884D] border border-emerald-100 flex items-center justify-center shrink-0">
                                <BookOpen className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-slate-800 group-hover:text-[#13884D] truncate">
                                  {isEn ? item.titleEn : item.titleBn}
                                </p>
                                <p className="text-[10px] text-slate-400 truncate">
                                  {isEn ? item.subEn : item.subBn}
                                </p>
                              </div>
                            </div>
                            <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full shrink-0 group-hover:bg-[#13884D] group-hover:text-white transition-colors">
                              {item.tab}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Controls: Simulator Toggle (Desktop Only), Language, Notifications, Student Profile, Quick Logout */}
              <div className="flex items-center space-x-1 sm:space-x-2.5 shrink-0">
                {/* Simulator view toggle (Desktop Only) */}
                {viewMode === 'desktop' && (
                  <div className="hidden xl:inline-flex bg-slate-100 p-0.5 rounded-full border border-slate-200 shrink-0">
                    <button
                      type="button"
                      onClick={() => setViewMode('desktop')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer flex items-center space-x-1 whitespace-nowrap assdi-pill-btn ${
                        viewMode === 'desktop' ? 'bg-white text-[#13884D] shadow-xs' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <Monitor className="w-3 h-3" />
                      <span>{isEn ? 'Desktop' : 'ডেস্কটপ'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('mobile')}
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer flex items-center space-x-1 text-slate-500 hover:text-slate-800 whitespace-nowrap assdi-pill-btn"
                    >
                      <Smartphone className="w-3 h-3" />
                      <span>{isEn ? 'Mobile' : 'মোবাইল'}</span>
                    </button>
                  </div>
                )}

                {/* Language Switcher [ BN | EN ] */}
                <div className="flex items-center shrink-0">
                  <LanguageToggle onChange={setLang} className="assdi-pill-btn" />
                </div>

                {/* Notification Bell with red badge 2 */}
                <button
                  onClick={() => setActiveMenu('নোটিশ')}
                  title={isEn ? "Notifications" : "নোটিফিকেশন"}
                  className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl relative cursor-pointer shrink-0 assdi-pill-btn"
                >
                  <Bell className="w-4 h-4" />
                  <span className="w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full absolute -top-0.5 -right-0.5 flex items-center justify-center ring-2 ring-white">
                    {isEn ? '2' : toBnDigits(2)}
                  </span>
                </button>

                {/* Student Profile matching reference image */}
                <div className="flex items-center space-x-1 sm:space-x-2 pl-1 sm:pl-2 border-l border-slate-200 shrink-0">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                    <img src="/images/student_imran_avatar.png" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  {viewMode !== 'mobile' && (
                    <div className="items-center space-x-1 text-left cursor-pointer hidden md:flex" onClick={() => setActiveMenu('সেটিংস')}>
                      <div>
                        <p className="font-bold text-slate-900 leading-tight text-xs">
                          {isEn ? 'Imran Hossain' : 'ইমরান হোসেন'}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium leading-none mt-0.5">{isEn ? 'Student' : 'শিক্ষার্থী'}</p>
                      </div>
                      <ChevronDown className="w-3 h-3 text-slate-400 ml-0.5" />
                    </div>
                  )}
                  <button
                    onClick={handleLogout}
                    title={isEn ? "Logout" : "লগআউট"}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer shrink-0 assdi-pill-btn"
                  >
                    <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500 hover:text-rose-600" />
                  </button>
                </div>
              </div>
            </header>

        {/* Dynamic Main Body (Spans 100% full width with zero empty dead space) */}
        <main className="p-3.5 sm:p-5 lg:p-6 space-y-4 sm:space-y-5 w-full flex-1 pb-24 lg:pb-8 overflow-x-hidden max-w-full">
          {/* ==================================================== */}
          {/* TAB 1: ড্যাশবোর্ড (DASHBOARD OVERVIEW)               */}
          {/* ==================================================== */}
          {activeMenu === 'ড্যাশবোর্ড' && (
            <div className="space-y-4 sm:space-y-5 w-full">
              {/* ==================================================== */}
              {/* HERO WELCOME BANNER (DESKTOP ONLY - HIDDEN ON MOBILE)*/}
              {/* ==================================================== */}
              <div className={`relative w-full rounded-2xl overflow-hidden border border-emerald-200/80 shadow-2xs bg-gradient-to-r from-[#D7F0DF] via-[#E8F7ED] to-[#E5F5EB] ${viewMode === 'mobile' ? 'hidden' : 'hidden lg:flex'} items-center justify-between p-3.5 sm:p-4 lg:p-5 min-h-[92px] lg:min-h-[105px]`}>
                {/* Right background desk graphic */}
                <div className="absolute right-0 top-0 bottom-0 w-1/2 max-w-[440px] pointer-events-none flex items-center justify-end overflow-hidden">
                  <img
                    src="/images/student_desk_graphic_fade.png"
                    alt="Study Desk"
                    className="h-full object-cover object-right"
                  />
                </div>

                {/* Left: Avatar & Greeting */}
                <div className="flex items-center space-x-3 sm:space-x-4 relative z-10 min-w-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-15 lg:h-15 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0 bg-white ring-2 ring-emerald-500/20">
                    <img
                      src="/images/student_imran_avatar.png"
                      alt="Student Avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base sm:text-xl lg:text-2xl font-black text-slate-900 leading-tight truncate">
                      {isEn ? 'Welcome, Imran!' : 'স্বাগতম, ইমরান!'}
                    </h2>
                    <p className="text-xs sm:hidden font-bold text-[#128B47] italic mt-0.5">
                      “দক্ষতা, সততা, সমৃদ্ধি”
                    </p>
                  </div>
                </div>

                {/* Center: Quote "দক্ষতা, সততা, সমৃদ্ধি" */}
                <div className="hidden md:flex flex-col items-center justify-center relative z-10 px-2 lg:px-6">
                  <div className="flex items-center space-x-2">
                    {/* Left Leaf branch */}
                    <svg className="w-7 h-4 text-[#13884D] transform scale-x-[-1]" viewBox="0 0 32 16" fill="currentColor">
                      <path d="M2,14 C12,12 24,6 30,2 C22,6 14,10 6,12 Z" />
                      <circle cx="10" cy="9" r="2.5" />
                      <circle cx="18" cy="6" r="2.5" />
                      <circle cx="26" cy="3" r="2" />
                    </svg>
                    <span className="text-xl lg:text-2xl font-black tracking-wide text-[#0B4A2B] font-serif italic drop-shadow-xs">
                      “দক্ষতা, সততা, সমৃদ্ধি”
                    </span>
                    {/* Right Leaf branch */}
                    <svg className="w-7 h-4 text-[#13884D]" viewBox="0 0 32 16" fill="currentColor">
                      <path d="M2,14 C12,12 24,6 30,2 C22,6 14,10 6,12 Z" />
                      <circle cx="10" cy="9" r="2.5" />
                      <circle cx="18" cy="6" r="2.5" />
                      <circle cx="26" cy="3" r="2" />
                    </svg>
                  </div>
                </div>

                {/* Right spacer for desk layout balance */}
                <div className="hidden lg:block w-72 shrink-0 pointer-events-none" />
              </div>

              {/* ==================================================== */}
              {/* 6 TOP KPI METRIC CARDS (EXACT MATCH REFERENCE IMAGE) */}
              {/* ==================================================== */}
              <div className={`w-full ${viewMode === 'mobile' ? 'grid grid-cols-2 gap-2.5 sm:gap-3' : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4'}`}>
                {/* 1. Total Classes */}
                <div
                  onClick={() => setActiveMenu('আমার ক্লাস')}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#13884D]/40 cursor-pointer flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-0"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="mt-3 min-w-0">
                    <p className="text-xs text-slate-500 font-medium leading-none truncate">{isEn ? 'Total Classes' : 'মোট ক্লাস'}</p>
                    <p className="text-2xl font-bold font-numeric tabular-nums text-slate-900 mt-1">{isEn ? '12' : '১২'}</p>
                  </div>
                </div>

                {/* 2. Attendance */}
                <div
                  onClick={() => setActiveMenu('হাজিরা')}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#13884D]/40 cursor-pointer flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-70"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                    <CheckSquare className="w-4 h-4" />
                  </div>
                  <div className="mt-3 min-w-0">
                    <p className="text-xs text-slate-500 font-medium leading-none truncate">{isEn ? 'Attendance' : 'উপস্থিতি'}</p>
                    <div className="flex items-center flex-wrap gap-1.5 mt-1">
                      <span className="text-2xl font-bold font-numeric tabular-nums text-slate-900">
                        {isEn ? '99%' : '৯৯%'}
                      </span>
                      <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-1.5 py-0.5 rounded-full whitespace-nowrap shrink-0">
                        {isEn ? '↑ 2%' : `↑ ${toBnDigits(2)}%`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. Total Grade */}
                <div
                  onClick={() => setActiveMenu('আমার প্রগ্রেস')}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#13884D]/40 cursor-pointer flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-140"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                    <Star className="w-4 h-4" />
                  </div>
                  <div className="mt-3 min-w-0">
                    <p className="text-xs text-slate-500 font-medium leading-none truncate">{isEn ? 'Total Grade' : 'মোট গ্রেড'}</p>
                    <p className="text-2xl font-bold font-numeric tabular-nums text-slate-900 mt-1">{isEn ? '4.7/5' : '৪.৭/৫'}</p>
                  </div>
                </div>

                {/* 4. Feedback */}
                <div
                  onClick={() => setActiveMenu('ফিডব্যাক')}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#13884D]/40 cursor-pointer flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-210"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div className="mt-3 min-w-0">
                    <p className="text-xs text-slate-500 font-medium leading-none truncate">{isEn ? 'Feedback' : 'ফিডব্যাক'}</p>
                    <p className="text-2xl font-bold font-numeric tabular-nums text-slate-900 mt-1">{isEn ? '18' : '১৮'}</p>
                  </div>
                </div>

                {/* 5. Help Requests */}
                <div
                  onClick={() => setActiveMenu('হেল্প রিকোয়েস্ট')}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#13884D]/40 cursor-pointer flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-280"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div className="mt-3 min-w-0">
                    <p className="text-xs text-slate-500 font-medium leading-none truncate">{isEn ? 'Help Requests' : 'হেল্প রিকোয়েস্ট'}</p>
                    <p className="text-2xl font-bold font-numeric tabular-nums text-slate-900 mt-1">{isEn ? '3' : '৩'}</p>
                  </div>
                </div>

                {/* 6. Resolved */}
                <div
                  onClick={() => setActiveMenu('হেল্প রিকোয়েস্ট')}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#13884D]/40 cursor-pointer flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-280"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                    <CheckSquare className="w-4 h-4" />
                  </div>
                  <div className="mt-3 min-w-0">
                    <p className="text-xs text-slate-500 font-medium leading-none truncate">{isEn ? 'Resolved' : 'সমাধানকৃত'}</p>
                    <p className="text-2xl font-bold font-numeric tabular-nums text-slate-900 mt-1">
                      {isEn ? '2' : '২'}
                    </p>
                  </div>
                </div>
              </div>

              {/* ==================================================== */}
              {/* MIDDLE SECTION: TODAY'S CLASS & LEARNING PROGRESS    */}
              {/* ==================================================== */}
              <div className={`w-full ${viewMode === 'mobile' ? 'flex flex-col space-y-4' : 'grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5'}`}>
                {/* Left Column (5 cols): Today's Class */}
                <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-5'} bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 flex flex-col justify-between space-y-4 assdi-dash-card assdi-enter-up assdi-delay-70`}>
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center space-x-2 min-w-0">
                        <GraduationCap className="w-5 h-5 text-[#13884D] shrink-0" />
                        <h3 className="font-bold text-sm sm:text-base text-slate-900 truncate">{isEn ? "Today's Class" : "আজকের ক্লাস"}</h3>
                      </div>
                      <button
                        onClick={() => setActiveMenu('আমার ক্লাস')}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50/80 hover:bg-emerald-100 text-[#13884D] border border-emerald-200/70 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                      >
                        <span>{isEn ? 'View All' : 'দেখুন সব'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Class Info Box */}
                    <div className="bg-emerald-50/60 border border-emerald-100/90 rounded-xl p-3.5 sm:p-4 flex items-center space-x-3.5">
                      <div className="w-11 h-11 rounded-xl bg-emerald-100/80 text-[#13884D] flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-sm sm:text-base text-slate-900 leading-tight truncate">
                          {isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১'}
                        </h4>
                        <p className="text-xs text-slate-600 font-medium mt-0.5 truncate">
                          {isEn ? 'Topic: Business Operation' : 'টপিক: বিজনেস অপারেশন'}
                        </p>
                        <p className="text-[11px] text-slate-500 font-medium mt-1 truncate">
                          {isEn ? '10:00 AM – 11:30 AM • Room: 101' : 'সকাল ১০:০০ – ১১:৩০ • রুম ১০১'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                    <button
                      onClick={() => setShowQrModal(true)}
                      className="py-2.5 sm:py-3 px-3.5 bg-[#13884D] hover:bg-[#0f6f3e] text-white text-xs sm:text-sm font-bold rounded-xl flex items-center justify-center space-x-2 shadow-xs cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <QrCode className="w-4 h-4 shrink-0" />
                      <span className="truncate">{isEn ? 'Scan QR Attendance' : 'QR কোড দিয়ে উপস্থিতি'}</span>
                    </button>

                    <button
                      onClick={() => setShowFeedbackModal(true)}
                      className="py-2.5 sm:py-3 px-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 text-xs sm:text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-2xs cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                      <span className="truncate">{isEn ? 'Give Feedback' : 'ফিডব্যাক দিন'}</span>
                    </button>
                  </div>
                </div>

                {/* Right Column (7 cols): My Learning Progress */}
                <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-7'} bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 flex flex-col justify-between space-y-4 assdi-dash-card assdi-enter-up assdi-delay-140`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2 min-w-0">
                      <TrendingUp className="w-5 h-5 text-[#13884D] shrink-0" />
                      <h3 className="font-bold text-sm sm:text-base text-slate-900 truncate">{isEn ? 'My Learning Progress' : 'আমার লার্নিং প্রগ্রেস'}</h3>
                    </div>
                    <button className="flex items-center space-x-1 px-2.5 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-full text-[11px] sm:text-xs font-semibold text-slate-600 cursor-pointer whitespace-nowrap shrink-0 assdi-pill-btn">
                      <span>{isEn ? 'Last 1 Month' : 'গত ১ মাস'}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>

                  {/* Progress Visual: Donut chart on left, 7-day Line Chart on right */}
                  <div className={`items-center pt-1 ${viewMode === 'mobile' ? 'flex flex-col space-y-4' : 'grid grid-cols-1 sm:grid-cols-12 gap-4'}`}>
                    {/* Donut Progress on Left (4 cols) */}
                    <div className={`${viewMode === 'mobile' ? 'w-full' : 'sm:col-span-4'} flex flex-col items-center justify-center p-2 text-center`}>
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          {/* Background Track */}
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="#E2E8F0"
                            strokeWidth="8"
                            fill="none"
                          />
                          {/* Progress Fill (78%) */}
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="#13884D"
                            strokeWidth="8"
                            strokeDasharray="251.2"
                            strokeDashoffset="55.26"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-xl sm:text-2xl font-bold font-numeric text-slate-900">{isEn ? '78%' : '৭৮%'}</span>
                        </div>
                      </div>
                      <div className="mt-2 text-center">
                        <div className="text-xs font-bold text-[#13884D]">{isEn ? 'Progress' : 'অগ্রগতি'}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{isEn ? 'Great Performance!' : 'চমৎকার পারফরম্যান্স!'}</div>
                      </div>
                    </div>

                    {/* 7-Day Trend Line Chart on Right (8 cols) */}
                    <div className={`${viewMode === 'mobile' ? 'w-full' : 'sm:col-span-8'} flex flex-col justify-end h-36 relative pt-4`}>
                      {/* Axis percentage guides */}
                      <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[9px] font-medium text-slate-400">
                        <span>{isEn ? '100%' : toBnDigits('100%')}</span>
                        <span>{isEn ? '75%' : toBnDigits('75%')}</span>
                        <span>{isEn ? '50%' : toBnDigits('50%')}</span>
                        <span>{isEn ? '25%' : toBnDigits('25%')}</span>
                        <span>{isEn ? '0%' : toBnDigits('0%')}</span>
                      </div>

                      <div className="pl-8 w-full flex-1 flex flex-col justify-end">
                        {/* SVG Smooth Area Chart */}
                        <svg className="w-full h-24 overflow-visible" viewBox="0 0 350 90" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="progressGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#13884D" stopOpacity="0.25" />
                              <stop offset="100%" stopColor="#13884D" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          {/* Horizontal subtle guide lines */}
                          <line x1="0" y1="0" x2="350" y2="0" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                          <line x1="0" y1="22" x2="350" y2="22" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                          <line x1="0" y1="45" x2="350" y2="45" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                          <line x1="0" y1="67" x2="350" y2="67" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                          <line x1="0" y1="90" x2="350" y2="90" stroke="#F1F5F9" strokeWidth="1" />

                          {/* Area Fill */}
                          <path
                            d="M 10,65 L 65,58 L 120,62 L 175,45 L 230,42 L 285,30 L 340,22 L 340,90 L 10,90 Z"
                            fill="url(#progressGrad)"
                          />
                          {/* Trend Line */}
                          <path
                            d="M 10,65 L 65,58 L 120,62 L 175,45 L 230,42 L 285,30 L 340,22"
                            fill="none"
                            stroke="#13884D"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Data Points */}
                          {[
                            { x: 10, y: 65 },
                            { x: 65, y: 58 },
                            { x: 120, y: 62 },
                            { x: 175, y: 45 },
                            { x: 230, y: 42 },
                            { x: 285, y: 30 },
                            { x: 340, y: 22 },
                          ].map((pt, i) => (
                            <circle
                              key={i}
                              cx={pt.x}
                              cy={pt.y}
                              r="3.5"
                              fill="#13884D"
                              stroke="#FFFFFF"
                              strokeWidth="2"
                            />
                          ))}
                        </svg>

                        {/* Day Labels */}
                        <div className="flex justify-between text-[11px] font-medium text-slate-400 pt-2 px-1 border-t border-slate-100">
                          <span>{isEn ? 'Sat' : 'শনি'}</span>
                          <span>{isEn ? 'Sun' : 'রবি'}</span>
                          <span>{isEn ? 'Mon' : 'সোম'}</span>
                          <span>{isEn ? 'Tue' : 'মঙ্গল'}</span>
                          <span>{isEn ? 'Wed' : 'বুধ'}</span>
                          <span>{isEn ? 'Thu' : 'বৃহঃ'}</span>
                          <span>{isEn ? 'Fri' : 'শুক্র'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ==================================================== */}
              {/* BOTTOM SECTION: 3 COLUMN CARDS                      */}
              {/* ==================================================== */}
              <div className={`w-full ${viewMode === 'mobile' ? 'flex flex-col space-y-4' : 'grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5'}`}>
                {/* 1. My Help Requests */}
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 flex flex-col justify-between space-y-3.5 assdi-dash-card assdi-enter-up assdi-delay-210">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <div className="flex items-center space-x-2 min-w-0">
                      <Headphones className="w-4 h-4 text-[#13884D] shrink-0" />
                      <h3 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{isEn ? 'My Help Requests' : 'আমার হেল্প রিকোয়েস্ট'}</h3>
                    </div>
                    <button
                      onClick={() => setActiveMenu('হেল্প রিকোয়েস্ট')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50/80 hover:bg-emerald-100 text-[#13884D] border border-emerald-200/70 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                    >
                      <span>{isEn ? 'View All' : 'সব দেখুন'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {/* Request 1: Pending */}
                    <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-800 truncate leading-snug">
                            {isEn ? 'Need help with Chapter 3' : 'অধ্যায় ৩ বুঝতে পারছি না'}
                          </p>
                          <p className="text-[10px] text-slate-400 font-medium">
                            {isEn ? '2 hours ago' : '২ ঘণ্টা আগে'}
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/80 shrink-0 whitespace-nowrap">
                        {isEn ? 'Pending' : 'পেন্ডিং'}
                      </span>
                    </div>

                    {/* Request 2: Resolved / Confusion */}
                    <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                          <Play className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-800 truncate leading-snug">
                            {isEn ? 'Confusion on Excel Function' : 'এক্সেল ফাংশনে দ্বিধা'}
                          </p>
                          <p className="text-[10px] text-slate-400 font-medium">
                            {isEn ? '1 day ago' : '১ দিন আগে'}
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200/80 shrink-0 whitespace-nowrap">
                        {isEn ? 'Resolved' : 'সমাধানকৃত'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. My Classes */}
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 flex flex-col justify-between space-y-3.5 assdi-dash-card assdi-enter-up assdi-delay-210">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <div className="flex items-center space-x-2 min-w-0">
                      <Calendar className="w-4 h-4 text-[#13884D] shrink-0" />
                      <h3 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{isEn ? 'My Classes' : 'আমার ক্লাস'}</h3>
                    </div>
                    <button
                      onClick={() => setActiveMenu('আমার ক্লাস')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50/80 hover:bg-emerald-100 text-[#13884D] border border-emerald-200/70 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                    >
                      <span>{isEn ? 'View All' : 'সব দেখুন'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {/* Class 1 */}
                    <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#13884D] border border-emerald-200/60 flex items-center justify-center shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-900 leading-snug truncate">
                          {isEn ? '15 Nov, 10:00 AM' : '১৫ নভেম্বর, সকাল ১০:০০'}
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium truncate">
                          {isEn ? 'Graphic Design – Module 1' : 'গ্রাফিক ডিজাইন - মডিউল ১'}
                        </p>
                      </div>
                    </div>

                    {/* Class 2 */}
                    <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#13884D] border border-emerald-200/60 flex items-center justify-center shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-900 leading-snug truncate">
                          {isEn ? '16 Nov, 10:00 AM' : '১৬ নভেম্বর, সকাল ১০:০০'}
                        </p>
                        <p className="text-[10px] text-slate-500 font-medium truncate">
                          {isEn ? 'Web Development – Basics' : 'ওয়েব ডেভেলপমেন্ট - বেসিকস'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Notices & Notifications */}
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs p-4 sm:p-5 flex flex-col justify-between space-y-3.5 assdi-dash-card assdi-enter-up assdi-delay-280">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <div className="flex items-center space-x-2 min-w-0">
                      <Bell className="w-4 h-4 text-[#13884D] shrink-0" />
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <h3 className="font-bold text-xs sm:text-sm text-slate-900 truncate">{isEn ? 'Notices & Messages' : 'নোটিশ ও বার্তা'}</h3>
                        <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center shrink-0">
                          {isEn ? '2' : toBnDigits(2)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveMenu('নোটিশ')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50/80 hover:bg-emerald-100 text-[#13884D] border border-emerald-200/70 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                    >
                      <span>{isEn ? 'View All' : 'সব দেখুন'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {/* Notice 1 */}
                    <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center shrink-0">
                        <Megaphone className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-900 leading-snug truncate">
                          {isEn ? 'Class schedule updated' : 'ক্লাস শিডিউল আপডেট করা হয়েছে'}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium truncate">
                          {isEn ? 'Today, 09:00 AM' : 'আজ, সকাল ০৯:০০'}
                        </p>
                      </div>
                    </div>

                    {/* Notice 2 */}
                    <div className="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 border border-blue-200/60 flex items-center justify-center shrink-0">
                        <Info className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-900 leading-snug truncate">
                          {isEn ? 'Feedback submission deadline' : 'ফিডব্যাক জমা দেওয়ার শেষ সময়'}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium truncate">
                          {isEn ? 'Today, 08:00 AM' : 'আজ, সকাল ০৮:০০'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 2: আমার ক্লাস (MY CLASSES & SCHEDULE)            */}
          {/* ==================================================== */}
          {activeMenu === 'আমার ক্লাস' && (
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4 w-full assdi-dash-card">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between border-b border-slate-100 pb-3 gap-2.5`}>
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-bold text-slate-900">
                    {isEn ? 'Class Schedule & Modules' : 'আমার ক্লাস মডিউল ও সেশন সূচি'}
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    {isEn ? 'SBMC Course • Total 24 Sessions' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC) • ২৪টি সেশন'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveMenu('ড্যাশবোর্ড')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-bold text-xs shrink-0 whitespace-nowrap cursor-pointer assdi-pill-btn"
                >
                  &larr; {isEn ? 'Dashboard' : 'ড্যাশবোর্ড'}
                </button>
              </div>

              <div className="space-y-3">
                {[
                  { session: '১২', title: 'ফেসবুক অ্যাডস ক্যাম্পেইন ও অডিয়েন্স স্ট্র্যাটেজি', titleEn: 'Facebook Ads Campaign & Audience Strategy', instructor: 'মুহাম্মদ মিজানুর রহমান', instructorEn: 'Md. Mizanur Rahman', date: '২১ নভেম্বর ২০২৬', dateEn: '21 Nov 2026', time: 'সকাল ১০:০০ - ১২:০০', timeEn: '10:00 AM - 12:00 PM', status: 'চলমান', statusEn: 'Live', active: true },
                  { session: '১৩', title: 'অডিয়েন্স ইনসাইট ও রিটার্গেটিং ফানেল সেটআপ', titleEn: 'Audience Insights & Retargeting Funnel', instructor: 'মুহাম্মদ মিজানুর রহমান', instructorEn: 'Md. Mizanur Rahman', date: '২২ নভেম্বর ২০২৬', dateEn: '22 Nov 2026', time: 'সকাল ১০:০০ - ১২:০০', timeEn: '10:00 AM - 12:00 PM', status: 'আসন্ন', statusEn: 'Upcoming', active: false },
                  { session: '১৪', title: 'বাজেট অপ্টিমাইজেশন ও ক্যাম্পেইন স্কেলিং', titleEn: 'Budget Optimization & Campaign Scaling', instructor: 'মুহাম্মদ মিজানুর রহমান', instructorEn: 'Md. Mizanur Rahman', date: '২৪ নভেম্বর ২০২৬', dateEn: '24 Nov 2026', time: 'সকাল ১০:০০ - ১২:০০', timeEn: '10:00 AM - 12:00 PM', status: 'আসন্ন', statusEn: 'Upcoming', active: false },
                  { session: '১৫', title: 'কাস্টমার রিলেশনশিপ ও সেলস ক্লোজিং টেকনিক', titleEn: 'Customer Relationship & Sales Closing', instructor: 'আব্দুল আহাদ', instructorEn: 'Abdul Ahad', date: '২৬ নভেম্বর ২০২৬', dateEn: '26 Nov 2026', time: 'সকাল ১০:০০ - ১২:০০', timeEn: '10:00 AM - 12:00 PM', status: 'আসন্ন', statusEn: 'Upcoming', active: false },
                  { session: '১১', title: 'বিজনেস প্ল্যান বেসিকস ও ফাইন্যান্সিয়াল মডেল', titleEn: 'Business Plan Basics & Financial Model', instructor: 'আব্দুল আহাদ', instructorEn: 'Abdul Ahad', date: '২০ নভেম্বর ২০২৬', dateEn: '20 Nov 2026', time: 'সকাল ১০:০০ - ১২:০০', timeEn: '10:00 AM - 12:00 PM', status: 'সম্পন্ন', statusEn: 'Completed', active: false },
                  { session: '১০', title: 'ক্যাশ ফ্লো ম্যানেজমেন্ট ও একাউন্টিং সফটওয়্যার', titleEn: 'Cash Flow Management & Accounting', instructor: 'আব্দুল আহাদ', instructorEn: 'Abdul Ahad', date: '১৯ নভেম্বর ২০২৬', dateEn: '19 Nov 2026', time: 'সকাল ১০:০০ - ১২:০০', timeEn: '10:00 AM - 12:00 PM', status: 'সম্পন্ন', statusEn: 'Completed', active: false },
                ].map((cls, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border transition ${
                      cls.active ? 'bg-emerald-50/60 border-emerald-200' : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    {/* Top Row: Session Badge, Title & Status */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start space-x-2.5 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                          cls.active ? 'bg-[#13884D] text-white shadow-xs' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {formatNum(cls.session, isEn)}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug">{isEn ? cls.titleEn : cls.title}</h4>
                          <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5">
                            {isEn ? `${cls.instructorEn} • ${cls.dateEn}` : `${cls.instructor} • ${cls.date}`}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {isEn ? cls.timeEn : cls.time}
                          </p>
                        </div>
                      </div>

                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] shrink-0 whitespace-nowrap ${
                        cls.status === 'চলমান'
                          ? 'bg-emerald-600 text-white animate-pulse'
                          : cls.status === 'আসন্ন'
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}>
                        {isEn ? cls.statusEn : cls.status}
                      </span>
                    </div>

                    {cls.active && (
                      <div className="mt-3 pt-2.5 border-t border-emerald-200/60 flex items-center justify-end">
                        <button
                          onClick={() => setShowQrModal(true)}
                          className={`${viewMode === 'mobile' ? 'w-full' : 'w-full sm:w-auto'} px-4 py-1.5 bg-[#13884D] text-white font-bold rounded-lg text-xs hover:bg-[#0F7642] cursor-pointer flex items-center justify-center space-x-1.5 shadow-2xs whitespace-nowrap assdi-pill-btn`}
                        >
                          <QrCode className="w-3.5 h-3.5 shrink-0" />
                          <span>{isEn ? 'Submit Attendance' : 'হাজিরা দিন'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 3: হাজিরা (ATTENDANCE LEDGER)                    */}
          {/* ==================================================== */}
          {activeMenu === 'হাজিরা' && (
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4 w-full assdi-dash-card">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between gap-3 border-b border-slate-100 pb-3`}>
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-slate-900">
                    {isEn ? 'Attendance Records & History' : 'উপস্থিতি রেকর্ড ও হিস্ট্রি'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Overall Attendance: ' : 'সার্বিক উপস্থিতি হার: '}
                    <strong className="text-emerald-700 font-numeric font-bold">{formatPercent(attendanceRate, isEn)}</strong>
                    {isEn ? ` (${hasScannedAttendance ? 23 : 22} of 24 attended)` : ` (২৪ ক্লাসে ${hasScannedAttendance ? '২৩টি' : '২২টি'} উপস্থিত)`}
                  </p>
                </div>
                <div className={`flex flex-wrap items-center gap-2 ${viewMode === 'mobile' ? 'w-full' : 'self-stretch sm:self-auto'}`}>
                  <button
                    onClick={() => setShowQrModal(true)}
                    className={`${viewMode === 'mobile' ? 'flex-1' : 'flex-1 sm:flex-initial'} px-3 py-1.5 bg-[#13884D] hover:bg-[#0F7642] text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs whitespace-nowrap assdi-pill-btn`}
                  >
                    <QrCode className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'QR Scan' : 'QR স্ক্যান'}</span>
                  </button>
                  <button
                    onClick={() => setActiveMenu('ড্যাশবোর্ড')}
                    className={`${viewMode === 'mobile' ? 'flex-1' : 'flex-1 sm:flex-initial'} px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs cursor-pointer text-center whitespace-nowrap assdi-pill-btn`}
                  >
                    {isEn ? 'Dashboard' : 'ড্যাশবোর্ড'}
                  </button>
                </div>
              </div>

              {/* Attendance Card Stream for Mobile (Zero horizontal scrollbar) */}
              <div className="space-y-2.5">
                {[
                  {
                    day: '২১',
                    dayEn: '21',
                    month: 'নভে',
                    monthEn: 'Nov',
                    session: 'সেশন ১২',
                    sessionEn: 'Session 12',
                    topic: 'ফেসবুক অ্যাডস ক্যাম্পেইন',
                    topicEn: 'Facebook Ads Campaign',
                    time: hasScannedAttendance ? 'সকাল ১০:০৩' : '—',
                    timeEn: hasScannedAttendance ? '10:03 AM' : '—',
                    status: hasScannedAttendance ? 'উপস্থিত' : 'বাকি আছে',
                    statusEn: hasScannedAttendance ? 'Present' : 'Pending',
                    present: hasScannedAttendance,
                  },
                  { day: '২০', dayEn: '20', month: 'নভে', monthEn: 'Nov', session: 'সেশন ১১', sessionEn: 'Session 11', topic: 'বিজনেস প্ল্যান বেসিকস', topicEn: 'Business Plan Basics', time: 'সকাল ১০:০২', timeEn: '10:02 AM', status: 'উপস্থিত', statusEn: 'Present', present: true },
                  { day: '১৯', dayEn: '19', month: 'নভে', monthEn: 'Nov', session: 'সেশন ১০', sessionEn: 'Session 10', topic: 'ক্যাশ ফ্লো বেসিকস', topicEn: 'Cash Flow Basics', time: 'সকাল ১০:০৫', timeEn: '10:05 AM', status: 'উপস্থিত', statusEn: 'Present', present: true },
                  { day: '১৮', dayEn: '18', month: 'নভে', monthEn: 'Nov', session: 'সেশন ৯', sessionEn: 'Session 9', topic: 'মার্কেট রিসার্চ টেকনিক', topicEn: 'Market Research', time: 'সকাল ১০:২১', timeEn: '10:21 AM', status: 'দেরি', statusEn: 'Late', present: true },
                  { day: '১৭', dayEn: '17', month: 'নভে', monthEn: 'Nov', session: 'সেশন ৮', sessionEn: 'Session 8', topic: 'ব্র্যান্ডিং ও কালার প্যালেট', topicEn: 'Branding & Colors', time: 'সকাল ১০:০১', timeEn: '10:01 AM', status: 'উপস্থিত', statusEn: 'Present', present: true },
                  { day: '১৬', dayEn: '16', month: 'নভে', monthEn: 'Nov', session: 'সেশন ৭', sessionEn: 'Session 7', topic: 'মার্কেট ভ্যালিডেশন', topicEn: 'Market Validation', time: 'সকাল ১০:০৪', timeEn: '10:04 AM', status: 'উপস্থিত', statusEn: 'Present', present: true },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50/80 hover:bg-emerald-50/30 border border-slate-200/80 rounded-xl flex items-center justify-between gap-2.5 transition"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex flex-col items-center justify-center shrink-0 shadow-2xs">
                        <span className="text-[12px] font-bold text-slate-900 leading-none font-mono">{isEn ? row.dayEn : row.day}</span>
                        <span className="text-[9px] text-slate-400 leading-none mt-0.5">{isEn ? row.monthEn : row.month}</span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center space-x-1.5 min-w-0">
                          <span className="text-xs font-bold text-slate-900 shrink-0">{isEn ? row.sessionEn : row.session}</span>
                          <span className="text-[10px] text-slate-400 shrink-0">•</span>
                          <span className="text-[11px] text-slate-600 font-medium truncate">{isEn ? row.topicEn : row.topic}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {isEn ? 'Scan Time: ' : 'স্ক্যান সময়: '}<span className="font-mono text-slate-600">{isEn ? row.timeEn : row.time}</span>
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center space-x-1.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center space-x-1 whitespace-nowrap ${
                        row.status === 'উপস্থিত'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : row.status === 'বাকি আছে'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {row.present && <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />}
                        <span>{isEn ? row.statusEn : row.status}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 4: ফিডব্যাক (FEEDBACK SUBMISSION FORM - IMAGE 2) */}
          {/* ==================================================== */}
          {activeMenu === 'ফিডব্যাক' && (() => {
            const feedbackRatingLevels = [
              {
                r: 1,
                num: isEn ? '1' : '১',
                tag: isEn ? 'Poor' : 'বুঝিনি',
                title: isEn ? "Didn't Understand" : 'একদম বুঝিনি',
                pct: isEn ? '20%' : '২০%',
                desc: isEn
                  ? 'Could not follow the topic, need teacher assistance & re-explanation.'
                  : 'বিষয়বস্তু বুঝতে পারিনি, বিশেষ সহায়তা ও পুনরায় বুঝিয়ে দেওয়া প্রয়োজন।',
                stars: 1,
                bgLight: 'bg-rose-50/70',
                borderDefault: 'border-rose-200/80',
                borderSelected: 'border-rose-500 ring-2 ring-rose-400 bg-rose-50',
                numColor: 'text-rose-600',
                tagColor: 'text-rose-700',
                badgeBg: 'bg-rose-100 text-rose-700',
              },
              {
                r: 2,
                num: isEn ? '2' : '২',
                tag: isEn ? 'Fair' : 'অল্প',
                title: isEn ? 'Partially Understood' : 'অল্প কিছু বুঝেছি',
                pct: isEn ? '40%' : '৪০%',
                desc: isEn
                  ? 'Understood a few points, but significant confusion remains.'
                  : 'কিছু পয়েন্ট বুঝতে পেরেছি, তবে বেশ কিছু জায়গায় অস্পষ্টতা রয়ে গেছে।',
                stars: 2,
                bgLight: 'bg-orange-50/70',
                borderDefault: 'border-orange-200/80',
                borderSelected: 'border-orange-500 ring-2 ring-orange-400 bg-orange-50',
                numColor: 'text-orange-600',
                tagColor: 'text-orange-700',
                badgeBg: 'bg-orange-100 text-orange-700',
              },
              {
                r: 3,
                num: isEn ? '3' : '৩',
                tag: isEn ? 'Moderate' : 'মাঝারি',
                title: isEn ? 'Moderately Understood' : 'মোটামুটি বুঝেছি',
                pct: isEn ? '60%' : '৬০%',
                desc: isEn
                  ? 'Basic concept is clear, need more practical exercise.'
                  : 'সাধারণ ধারণা পরিষ্কার হয়েছে, নিজে আরও প্র্যাকটিস করতে হবে।',
                stars: 3,
                bgLight: 'bg-amber-50/70',
                borderDefault: 'border-amber-200/80',
                borderSelected: 'border-amber-500 ring-2 ring-amber-400 bg-amber-50',
                numColor: 'text-amber-600',
                tagColor: 'text-amber-700',
                badgeBg: 'bg-amber-100 text-amber-700',
              },
              {
                r: 4,
                num: isEn ? '4' : '৪',
                tag: isEn ? 'Good' : 'ভালো',
                title: isEn ? 'Well Understood' : 'ভালোভাবে বুঝেছি',
                pct: isEn ? '80%' : '৮০%',
                desc: isEn
                  ? 'Understood most core topics and ready for practical assignment.'
                  : 'ক্লাসের অধিকাংশ বিষয় ভালোভাবে বুঝেছি এবং কাজ করতে প্রস্তুত।',
                stars: 4,
                bgLight: 'bg-emerald-50/70',
                borderDefault: 'border-emerald-200/80',
                borderSelected: 'border-emerald-500 ring-2 ring-emerald-400 bg-emerald-50',
                numColor: 'text-emerald-600',
                tagColor: 'text-emerald-700',
                badgeBg: 'bg-emerald-100 text-emerald-700',
              },
              {
                r: 5,
                num: isEn ? '5' : '৫',
                tag: isEn ? 'Excellent' : 'সম্পূর্ণ',
                title: isEn ? 'Fully Understood' : 'সম্পূর্ণ বুঝেছি',
                pct: isEn ? '100%' : '১০০%',
                desc: isEn
                  ? 'Fully mastered all topics with zero confusion. Alhamdulillah!'
                  : 'সম্পূর্ণ টপিক পরিষ্কারভাবে আয়ত্তে এসেছে, কোনো সংশয় নেই। আলহামদুলিল্লাহ!',
                stars: 5,
                bgLight: 'bg-green-50/70',
                borderDefault: 'border-green-200/80',
                borderSelected: 'border-green-600 ring-2 ring-green-500 bg-green-50',
                numColor: 'text-green-600',
                tagColor: 'text-green-700',
                badgeBg: 'bg-green-100 text-green-700',
              },
            ];

            const currentRating = feedbackRatingLevels.find((o) => o.r === selectedRating) || feedbackRatingLevels[3];

            return (
              <div className="space-y-4 max-w-2xl w-full mx-auto">
                {/* Back Link */}
                <div>
                  <button
                    onClick={() => setActiveMenu('ড্যাশবোর্ড')}
                    className="text-emerald-800 hover:text-emerald-950 font-bold text-xs flex items-center transition group cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 mr-1 group-hover:-translate-x-0.5 transition-transform" />
                    <span>{isEn ? 'Back to Dashboard' : 'ড্যাশবোর্ডে ফিরুন'}</span>
                  </button>
                </div>

                {/* Page Title & Badges */}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                      {isEn ? 'Daily Class Feedback' : 'দৈনিক ক্লাসের ফিডব্যাক'}
                    </h1>
                    <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-bold">
                      {isEn ? 'Only 10-15s' : 'মাত্র ১০-১৫ সেকেন্ড'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    {isEn
                      ? 'Session 12 • Facebook Ads Campaign & Audience Strategy • Md. Mizanur Rahman • Saturday, Nov 21, 2026'
                      : 'সেশন ১২ • ফেসবুক অ্যাডস ক্যাম্পেইন ও অডিয়েন্স স্ট্র্যাটেজি • মুহাম্মদ মিজানুর রহমান • শনিবার, ২১ নভেম্বর ২০২৬'}
                  </p>
                </div>

                {/* Form Container */}
                <form
                  onSubmit={handleSubmitFeedback}
                  className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-md space-y-6"
                >
                  {/* Question 1: Comprehension Rating */}
                  <div className="space-y-3">
                    <label className="block text-xs sm:text-sm font-bold text-slate-900">
                      {isEn ? '1. How well did you understand today’s class?' : '১. আজকের ক্লাস আপনি কতটুকু বুঝতে পেরেছেন?'}{' '}
                      <span className="text-rose-500">*</span>
                    </label>

                    {/* 5 Rating Buttons Grid - Clean, spacious, NO text overflow */}
                    <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
                      {feedbackRatingLevels.map((opt) => {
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
                            <span className={`text-[11px] sm:text-xs font-bold ${opt.tagColor} leading-tight my-1 truncate max-w-full`}>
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
                              {currentRating.title} ({currentRating.pct})
                            </h4>
                            <div className="flex items-center space-x-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${
                                    s <= currentRating.stars
                                      ? 'text-amber-500 fill-amber-500'
                                      : 'text-slate-300'
                                  }`}
                                />
                              ))}
                            </div>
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
                  </div>

                  {/* Question 2: Help Request */}
                  <div className="space-y-3 pt-1">
                    <label className="block text-xs sm:text-sm font-bold text-slate-900">
                      {isEn ? '2. Do you need teacher assistance on this topic?' : '২. এই বিষয়ে আপনার কি শিক্ষকের সহযোগিতা প্রয়োজন?'}{' '}
                      <span className="text-rose-500">*</span>
                    </label>

                    <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'} gap-2.5 sm:gap-3`}>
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
                          <label className="text-xs font-bold text-slate-800">
                            {isEn ? 'Which topic do you need help with?' : 'কোন বিষয়ে সাহায্য চান? লিখুন'}
                          </label>
                          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                            {isEn ? 'Optional' : 'ঐচ্ছিক'}
                          </span>
                        </div>

                        <textarea
                          rows={3}
                          value={feedbackComment}
                          onChange={(e) => setFeedbackComment(e.target.value)}
                          placeholder={isEn ? 'e.g. Trouble setting up Facebook Pixel, need guidance.' : 'ফেসবুক পিক্সেল সেটআপ বুঝতে পারছি না, সাহায্য প্রয়োজন।'}
                          className="w-full p-3.5 bg-white border border-slate-200 rounded-2xl text-xs text-slate-800 outline-none focus:border-[#13884D] transition shadow-xs"
                        />

                        <p className="text-[11px] text-slate-400 font-medium">
                          {isEn
                            ? 'This will create an urgent help request in your teacher’s queue.'
                            : 'এই মেসেজটি আপনার টিচারের কাছে হেল্প রিকোয়েস্ট হিসেবে যাবে। না লিখলেও চলবে।'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="space-y-3 pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-2xl shadow-md transition flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isEn ? 'Submit Feedback' : 'ফিডব্যাক জমা দিন'}</span>
                    </button>

                    {/* Footnotes */}
                    <div className="text-center text-[11px] text-slate-500 space-y-0.5">
                      <p>
                        {isEn ? (
                          <>Feedback can only be submitted <strong>once per session</strong>.</>
                        ) : (
                          <>একটি সেশনে <strong>একবারই</strong> ফিডব্যাক দেওয়া যায়।</>
                        )}
                      </p>
                      <p>
                        {isEn ? (
                          <>Feedback does not count as attendance — <strong>QR scan is required</strong> for attendance.</>
                        ) : (
                          <>ফিডব্যাক দিলে হাজিরা হয় না — হাজিরার জন্য <strong>QR স্ক্যান আলাদা</strong> করতে হয়।</>
                        )}
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            );
          })()}

          {/* ==================================================== */}
          {/* TAB 5: আমার প্রগ্রেস (PROGRESS ANALYTICS)            */}
          {/* ==================================================== */}
          {activeMenu === 'আমার প্রগ্রেস' && (
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-6 w-full assdi-dash-card">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between border-b border-slate-100 pb-4 gap-2.5`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Learning Progress & Comprehension Analytics' : 'শিক্ষা অগ্রগতি ও বোধগম্যতা অ্যানালিটিক্স'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Small Business Management Course (SBMC) • Comprehensive Evaluation' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC) • সামগ্রিক মূল্যায়ন'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveMenu('ড্যাশবোর্ড')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-bold text-xs cursor-pointer whitespace-nowrap assdi-pill-btn shrink-0"
                >
                  &larr; {isEn ? 'Dashboard' : 'ড্যাশবোর্ডে ফিরুন'}
                </button>
              </div>

              {/* Progress Summary Cards */}
              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-3' : 'grid-cols-1 sm:grid-cols-3 gap-4'}`}>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                  <span className="text-[10px] text-emerald-800 font-bold block">{isEn ? 'Overall Course Progress' : 'সার্বিক কোর্স অগ্রগতি'}</span>
                  <h3 className="text-2xl font-black text-[#13884D]">{isEn ? '50%' : '৫০%'}</h3>
                  <p className="text-[10px] text-slate-500">{isEn ? '12 of 24 classes completed' : '২৪টি ক্লাসের মধ্যে ১২টি সম্পন্ন'}</p>
                </div>
                <div className="p-4 bg-teal-50 rounded-xl border border-teal-200">
                  <span className="text-[10px] text-teal-800 font-bold block">{isEn ? 'Average Comprehension Score' : 'গড় বোধগম্যতা স্কোর'}</span>
                  <h3 className="text-2xl font-black text-teal-900">{isEn ? '4.2 / 5' : '৪.২ / ৫'}</h3>
                  <p className="text-[10px] text-slate-500">{isEn ? '84% Average Comprehension Rate' : '৮৪% গড় বোধগম্যতার হার'}</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                  <span className="text-[10px] text-purple-800 font-bold block">{isEn ? 'Resolved Help Requests' : 'সলভড হেল্প রিকোয়েস্ট'}</span>
                  <h3 className="text-2xl font-black text-purple-900">{isEn ? '2' : '২টি'}</h3>
                  <p className="text-[10px] text-slate-500">{isEn ? 'Direct teacher assistance provided' : 'শিক্ষক সরাসরি সহায়তা প্রদান করেছেন'}</p>
                </div>
              </div>

              {/* Topic Mastery Distribution */}
              <div className="space-y-3 pt-2">
                <h3 className="font-bold text-xs text-slate-900">{isEn ? 'Topic-wise Skills & Performance' : 'টপিক ভিত্তিক দক্ষতা ও ফলাফল'}</h3>
                {[
                  { topic: isEn ? 'Business Model & Idea Generation' : 'বিজনেস মডেল ও আইডিয়া জেনারেশন', score: 95, color: 'bg-emerald-500' },
                  { topic: isEn ? 'Market Research & Customer Audience' : 'মার্কেট রিসার্চ ও কাস্টমার অডিয়েন্স', score: 85, color: 'bg-emerald-500' },
                  { topic: isEn ? 'Cash Flow Management & Budget' : 'ক্যাশ ফ্লো ম্যানেজমেন্ট ও বাজেট', score: 78, color: 'bg-[#13884D]' },
                  { topic: isEn ? 'Digital Marketing & Facebook Ads' : 'ডিজিটাল মার্কেটিং ও ফেসবুক অ্যাডস', score: 70, color: 'bg-amber-400' },
                  { topic: isEn ? 'Pixel & Conversion Tracking' : 'পিক্সেল ও কনভার্সন ট্র্যাকিং', score: 60, color: 'bg-amber-500' },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{item.topic}</span>
                      <span className="font-bold text-slate-800">{isEn ? `${item.score}%` : `${toBnDigits(item.score)}%`}</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div style={{ width: `${item.score}%` }} className={`h-full rounded-full ${item.color}`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 6: হেল্প রিকোয়েস্ট (HELP REQUESTS QUEUE)         */}
          {/* ==================================================== */}
          {activeMenu === 'হেল্প রিকোয়েস্ট' && (
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-6 w-full assdi-dash-card">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between gap-3 border-b border-slate-100 pb-4`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Personal Teacher Help Queue' : 'ব্যক্তিগত শিক্ষক সহায়তা কিউ'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Get direct assistance from your instructor if you have trouble understanding any topic in class' : 'ক্লাসে কোনো টপিক বুঝতে অসুবিধা হলে সরাসরি শিক্ষকের সহায়তা নিন'}
                  </p>
                </div>
                <div className={`flex flex-wrap items-center gap-2 ${viewMode === 'mobile' ? 'w-full' : ''}`}>
                  <button
                    onClick={() => setShowNewHelpModal(true)}
                    className={`${viewMode === 'mobile' ? 'flex-1 justify-center' : ''} px-3 py-2 bg-[#13884D] hover:bg-[#0F7642] text-white rounded-xl font-bold text-xs flex items-center space-x-1 cursor-pointer whitespace-nowrap assdi-pill-btn`}
                  >
                    <Plus className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'New Help Request' : 'নতুন হেল্প রিকোয়েস্ট'}</span>
                  </button>
                  <button
                    onClick={() => setActiveMenu('ড্যাশবোর্ড')}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs cursor-pointer whitespace-nowrap assdi-pill-btn"
                  >
                    {isEn ? 'Dashboard' : 'ড্যাশবোর্ড'}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {helpRequests.map((req) => (
                  <div
                    key={req.id}
                    className={`p-4 rounded-xl border space-y-2 ${
                      req.status === 'Pending'
                        ? 'bg-amber-50/60 border-amber-200/80'
                        : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <div className="flex justify-between items-center gap-2">
                      <div className="flex items-center space-x-2 min-w-0">
                        <Headphones className="w-4 h-4 text-emerald-700 shrink-0" />
                        <h4 className="font-bold text-slate-900 text-sm truncate">{req.topic}</h4>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] whitespace-nowrap shrink-0 ${
                          req.status === 'Pending'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {isEn ? (req.status === 'Pending' ? 'Pending' : 'Resolved') : (req.status === 'Pending' ? 'পেন্ডিং' : 'সমাধানকৃত')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed bg-white/70 p-3 rounded-lg border border-slate-200/50">
                      &quot;{req.details}&quot;
                    </p>
                    <div className="flex flex-wrap justify-between items-center gap-2 text-[10px] text-slate-400 pt-1">
                      <span>{req.session}</span>
                      <span>{isEn ? 'Rating: ' : 'রেটিং: '}{isEn ? req.rating.replace('সহায়তা কিউ', 'Help Queue').replace('২/৫', '2/5') : req.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 7: নোটিশ (NOTICE BOARD)                         */}
          {/* ==================================================== */}
          {activeMenu === 'নোটিশ' && (
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-6 w-full assdi-dash-card">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between border-b border-slate-100 pb-4 gap-2.5`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'As-Sunnah Institutional Notice Board' : 'আস-সুন্নাহ প্রাতিষ্ঠানিক নোটিশ বোর্ড'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Latest class schedules, announcements, and examination notices' : 'ইনস্টিটিউটের সর্বশেষ ক্লাস শিডিউল, ঘোষণা ও পরীক্ষার নোটিশ'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveMenu('ড্যাশবোর্ড')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-bold text-xs cursor-pointer whitespace-nowrap assdi-pill-btn shrink-0"
                >
                  &larr; {isEn ? 'Dashboard' : 'ড্যাশবোর্ডে ফিরুন'}
                </button>
              </div>

              <div className="space-y-3">
                {[
                  {
                    title: isEn ? 'Submit Session 12 feedback by 10:00 PM tonight' : 'সেশন ১২-এর ফিডব্যাক আজ রাত ১০টার মধ্যে জমা দিন',
                    date: isEn ? '21 November 2026 • 09:00 AM' : '২১ নভেম্বর ২০২৬ • সকাল ৯:০০',
                    author: isEn ? 'Md. Mizanur Rahman (Lead Instructor)' : 'মুহাম্মদ মিজানুর রহমান (প্রধান প্রশিক্ষক)',
                    body: isEn
                      ? 'Please submit your feedback for today\'s Facebook Ads session and request individual assistance if needed before 10:00 PM.'
                      : 'আজকের ফেসবুক অ্যাডস সেশনের ফিডব্যাক এবং যদি কারো ব্যক্তিগত সহায়তা লাগে তা রাত ১০টার পূর্বে সাবমিট করার অনুরোধ করা হচ্ছে।',
                    priority: 'জরুরি',
                  },
                  {
                    title: isEn ? 'Tomorrow Session 13 at 10:00 AM — in Computer Lab 2' : 'আগামীকাল সেশন ১৩ সকাল ১০টায় — ল্যাব ২-এ হবে',
                    date: isEn ? '20 November 2026 • 04:30 PM' : '২০ নভেম্বর ২০২৬ • বিকাল ৪:৩০',
                    author: isEn ? 'Course Coordinator Office' : 'কোর্স কো-অর্ডিনেটর অফিস',
                    body: isEn
                      ? 'Tomorrow\'s practical Facebook retargeting lab session will be held in Computer Lab 2 instead of the standard classroom. Please arrive on time.'
                      : 'আগামীকালের প্র্যাকটিক্যাল ফেসবুক রিটার্গেটিং ল্যাব ক্লাস সাধারণ ক্লাসরুমের বদলে কম্পিউটার ল্যাব ২-এ অনুষ্ঠিত হবে। প্রত্যেকে নির্ধারিত সময়ে উপস্থিত থাকবেন।',
                    priority: 'সাধারণ',
                  },
                  {
                    title: isEn ? 'Midterm Project Presentation Schedule Published' : 'মিডটার্ম প্রজেক্ট প্রেজেন্টেশন শিডিউল প্রকাশ',
                    date: isEn ? '18 November 2026' : '১৮ নভেম্বর ২০২৬',
                    author: isEn ? 'Academic Council, As-Sunnah Institute' : 'একাডেমিক কাউন্সিল, আস-সুন্নাহ ইনস্টিটিউট',
                    body: isEn
                      ? 'All students in the Small Business Management Course must present their own business plans in Session 16. Detailed guidelines are attached.'
                      : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্সের ১৬তম ক্লাসে সকল শিক্ষার্থীকে নিজস্ব বিজনেস প্ল্যান প্রেজেন্ট করতে হবে। বিস্তারিত গাইডলাইন নোটিশের সাথে সংযুক্ত রয়েছে।',
                    priority: 'সাধারণ',
                  },
                ].map((notice, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-start space-x-2 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0 mt-1.5"></span>
                        <h4 className="font-bold text-slate-900 text-sm">{notice.title}</h4>
                      </div>
                      <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-800 rounded-full font-bold text-[10px] whitespace-nowrap shrink-0">
                        {notice.priority === 'জরুরি' ? (isEn ? 'Urgent' : 'জরুরি') : (isEn ? 'General' : 'সাধারণ')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed pl-4">{notice.body}</p>
                    <p className="text-[10px] text-slate-400 pl-4">
                      {notice.author} • {notice.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 8: সেটিংস (STUDENT PROFILE & SETTINGS)           */}
          {/* ==================================================== */}
          {activeMenu === 'সেটিংস' && (
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-6 w-full max-w-4xl mx-auto assdi-dash-card">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between border-b border-slate-100 pb-4 gap-2.5`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Student Profile & Settings' : 'শিক্ষার্থী প্রোফাইল ও সেটিংস'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isEn ? 'Personal information, contact number, and account settings' : 'আপনার ব্যক্তিগত তথ্য, মোবাইল নম্বর এবং অ্যাকাউন্ট সেটিংস'}
                  </p>
                </div>
                <button
                  onClick={() => setActiveMenu('ড্যাশবোর্ড')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-bold text-xs cursor-pointer whitespace-nowrap assdi-pill-btn shrink-0"
                >
                  &larr; {isEn ? 'Dashboard' : 'ড্যাশবোর্ডে ফিরুন'}
                </button>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-3 gap-6'}`}>
                {/* Profile Card */}
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center space-y-3">
                  <div className="w-20 h-20 rounded-full bg-[#13884D] text-white text-2xl font-black flex items-center justify-center shadow-md">
                    {isEn ? 'IH' : 'ই'}
                  </div>
                  <div>
                    <h3 className="font-black text-sm text-slate-900">{isEn ? 'Imran Hossain' : 'ইমরান হোসেন'}</h3>
                    <p className="text-xs text-slate-500">{isEn ? 'ID: S-1001' : 'আইডি: S-১০০১'}</p>
                    <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-bold mt-1 whitespace-nowrap">
                      {isEn ? 'Active Student' : 'সক্রিয় শিক্ষার্থী'}
                    </span>
                  </div>
                  <div className="w-full pt-3 border-t border-slate-200 text-left space-y-1 text-xs">
                    <p><strong className="text-slate-600">{isEn ? 'Course:' : 'কোর্স:'}</strong> SBMC</p>
                    <p><strong className="text-slate-600">{isEn ? 'Batch:' : 'ব্যাচ:'}</strong> {isEn ? 'Batch 01' : 'ব্যাচ ০১'}</p>
                    <p><strong className="text-slate-600">{isEn ? 'Admission Date:' : 'ভর্তি তারিখ:'}</strong> {isEn ? '01 October 2026' : '০১ অক্টোবর ২০২৬'}</p>
                  </div>
                </div>

                {/* Account Details & Password Change */}
                <div className={`${viewMode === 'mobile' ? 'w-full' : 'md:col-span-2'} space-y-4`}>
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                      {isEn ? 'Contact Information' : 'যোগাযোগের তথ্য'}
                    </h4>
                    <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'} gap-3`}>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          {isEn ? 'Full Name' : 'পূর্ণ নাম'}
                        </label>
                        <input
                          type="text"
                          defaultValue={isEn ? "Imran Hossain" : "ইমরান হোসেন"}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          {isEn ? 'Mobile Number' : 'মোবাইল নম্বর'}
                        </label>
                        <input
                          type="text"
                          defaultValue={isEn ? "01711-XXXXXX" : "০১৭১১-XXXXXX"}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                      {isEn ? 'Change Password' : 'পাসওয়ার্ড পরিবর্তন'}
                    </h4>
                    <div className="space-y-2">
                      <input
                        type="password"
                        placeholder={isEn ? "Current Password" : "বর্তমান পাসওয়ার্ড"}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                      />
                      <input
                        type="password"
                        placeholder={isEn ? "New Password" : "নতুন পাসওয়ার্ড"}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                      />
                    </div>
                    <button
                      onClick={() => alert(isEn ? 'Profile settings saved successfully!' : 'প্রোফাইল সেটিংস সংরক্ষিত হয়েছে!')}
                      className="px-5 py-2.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      {isEn ? 'Save Settings' : 'সেটিংস সংরক্ষণ করুন'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ======================================================== */}
      {/* 3. MOBILE BOTTOM NAVIGATION BAR                          */}
      {/* Anchored inside the phone simulator or fixed on native   */}
      {/* ======================================================== */}
      <nav className={`${viewMode === 'mobile' ? 'shrink-0' : 'fixed bottom-0 left-0 right-0 lg:hidden'} z-40 bg-white border-t border-slate-200/90 shadow-lg`}>
        <div className="grid grid-cols-5 h-16">
          {[
            { id: 'ড্যাশবোর্ড', label: isEn ? 'Home' : 'হোম', icon: LayoutDashboard },
            { id: 'আমার ক্লাস', label: isEn ? 'Classes' : 'ক্লাস', icon: BookOpen },
            { id: 'হাজিরা', label: isEn ? 'Attendance' : 'হাজিরা', icon: UserCheck },
            { id: 'ফিডব্যাক', label: isEn ? 'Feedback' : 'ফিডব্যাক', icon: MessageSquare },
            { id: 'MENU', label: isEn ? 'Menu' : 'মেন্যু', icon: Menu },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = item.id === 'MENU' ? mobileMenuOpen : activeMenu === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'MENU') {
                    setMobileMenuOpen(true);
                  } else {
                    setActiveMenu(item.id as any);
                  }
                }}
                className={`flex flex-col items-center justify-center min-h-[48px] py-1 cursor-pointer assdi-pill-btn ${
                  isActive
                    ? 'text-[#13884D] font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <div className={`px-2.5 py-1 rounded-full transition-colors ${isActive ? 'bg-emerald-100 text-[#13884D]' : ''}`}>
                  <Icon className={`w-4 h-4 ${isActive ? 'stroke-[2.5]' : ''}`} />
                </div>
                <span className="text-[10px] mt-0.5 truncate whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Phone Bottom Home Bar (Desktop simulator only) */}
      {viewMode === 'mobile' && (
        <div className="hidden sm:flex bg-white py-1.5 justify-center shrink-0 border-t border-slate-100 z-50">
          <div className="w-28 h-1 bg-slate-300 rounded-full"></div>
        </div>
      )}
    </div>

      {/* ======================================================== */}
      {/* 3. INTERACTIVE QR SCANNER MODAL (ANTI-PROXY & GEOFENCE)  */}
      {/* ======================================================== */}
      {showQrModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <div className="flex items-center space-x-2 text-left">
                <span className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-black text-sm text-slate-900">{isEn ? 'Live QR Scanner • In-Class Guard' : 'লাইভ QR স্ক্যানার • ক্লাসরুম ভেরিফিকেশন'}</h3>
                  <p className="text-[10px] text-slate-400 font-medium">{isEn ? 'Session 12 • Facebook Ads' : 'সেশন ১২ • ফেসবুক অ্যাডস'}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowQrModal(false);
                  setScanError(null);
                }}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {scanSuccess ? (
              /* Verified Success Screen */
              <div className="py-2 space-y-4 text-center animate-in fade-in zoom-in-95 duration-200">
                <div className="w-16 h-16 bg-emerald-100 text-[#13884D] rounded-full mx-auto flex items-center justify-center border-4 border-emerald-200 shadow-md">
                  <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    {isEn ? 'Attendance Verified & Recorded!' : 'হাজিরা সফলভাবে নিশ্চিত হয়েছে!'}
                  </h3>
                  <p className="text-xs text-emerald-700 font-semibold">
                    {isEn ? 'Classroom GPS & Dynamic QR Token Verified' : 'ক্লাসরুম GPS ও ডাইনামিক QR সফলভাবে নিশ্চিত হয়েছে'}
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-2 text-xs">
                  <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span className="text-slate-500 font-medium">{isEn ? 'Student Name:' : 'শিক্ষার্থীর নাম:'}</span>
                    <span className="font-bold text-slate-800">{isEn ? 'Anwar Hossain (HZB-001)' : 'আনোয়ার হোসেন (HZB-001)'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span className="text-slate-500 font-medium">{isEn ? 'Academic Session:' : 'ক্লাস সেশন:'}</span>
                    <span className="font-bold text-slate-800">{isEn ? 'Session 12: Facebook Ads' : 'সেশন ১২: ফেসবুক অ্যাডস'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span className="text-slate-500 font-medium">{isEn ? 'Scan Time:' : 'স্ক্যান সময়:'}</span>
                    <span className="font-bold font-numeric text-emerald-800">{isEn ? 'Today 10:03 AM' : 'আজ সকাল ১০:০৩'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span className="text-slate-500 font-medium">{isEn ? 'Classroom GPS:' : 'জিপিএস অবস্থান:'}</span>
                    <span className="font-bold text-slate-800 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 inline shrink-0" />
                      <span>{isEn ? 'Classroom 202 (8m inside)' : 'ক্লাসরুম ২০২ (৮মি ভেতরে)'}</span>
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">{isEn ? 'Security Status:' : 'নিরাপত্তা স্ট্যাটাস:'}</span>
                    <span className="font-semibold text-emerald-700">{isEn ? 'Anti-Proxy Verified' : 'প্রক্সি-মুক্ত যাচাইকৃত'}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowQrModal(false);
                    setScanSuccess(false);
                  }}
                  className="w-full py-3.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition cursor-pointer"
                >
                  {isEn ? 'Return to Dashboard (Attendance Updated)' : 'ড্যাশবোর্ডে ফিরুন (হাজিরা আপডেট হয়েছে)'}
                </button>
              </div>
            ) : (
              <>
                {/* Geofence Proximity Tester (Allows Testing Real In-Class vs Remote Proxy) */}
                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="flex items-center space-x-1 text-slate-700">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{isEn ? 'GPS Location Status:' : 'জিপিএস লোকেশন স্থিতি:'}</span>
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                      studentLocationMode === 'in_class'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}>
                      {studentLocationMode === 'in_class' ? (isEn ? 'In-Campus (8m)' : 'ক্যাম্পাসের ভেতরে (৮মি)') : (isEn ? 'Remote (3.5km)' : 'ক্যাম্পাসের বাইরে (৩.৫ কিমি)')}
                    </span>
                  </div>

                  {/* Selector to test both in-class and remote proxy blocking */}
                  <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setStudentLocationMode('in_class');
                        setScanError(null);
                      }}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center space-x-1 cursor-pointer ${
                        studentLocationMode === 'in_class'
                          ? 'bg-[#13884D] text-white shadow-2xs'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Check className="w-3 h-3" />
                      <span>{isEn ? 'In-Classroom (8m)' : 'ক্লাসরুম ২০২ (৮মি)'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStudentLocationMode('remote');
                        setScanError(null);
                      }}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center space-x-1 cursor-pointer ${
                        studentLocationMode === 'remote'
                          ? 'bg-rose-600 text-white shadow-2xs'
                          : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <ShieldAlert className="w-3 h-3" />
                      <span>{isEn ? 'Remote / Home (3.5km)' : 'বাসা / দূর থেকে (৩.৫কিমি)'}</span>
                    </button>
                  </div>
                </div>

                {/* Error Notification if Proxy Attempted */}
                {scanError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl text-left space-y-1 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="flex items-center space-x-2 text-rose-800 font-bold text-xs">
                      <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{isEn ? 'Proxy Attendance Denied' : 'প্রক্সি হাজিরা প্রতিরোধ করা হয়েছে'}</span>
                    </div>
                    <p className="text-[11px] text-rose-700 leading-snug">{scanError}</p>
                  </div>
                )}

                {/* Viewfinder Camera Box with Realistic QR Target */}
                <div className="p-4 bg-slate-950 rounded-2xl flex flex-col items-center justify-center space-y-2 text-white relative overflow-hidden">
                  <div className="w-44 h-44 border-2 border-emerald-400 border-dashed rounded-2xl flex items-center justify-center relative overflow-hidden bg-slate-900/80">
                    {/* Simulated live QR target pattern */}
                    <div className="w-32 h-32 p-1.5 bg-white/95 rounded-xl shadow-md border border-emerald-400/50 flex items-center justify-center">
                      <ProfessionalQrCode className="w-full h-full" />
                    </div>

                    {/* Corner Targeting Brackets */}
                    <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-400 rounded-tl"></div>
                    <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-400 rounded-tr"></div>
                    <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-400 rounded-bl"></div>
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-400 rounded-br"></div>

                    {/* Laser scan line animation */}
                    <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.9)] animate-pulse top-1/2"></div>

                    {isScanningActive && (
                      <div className="absolute inset-0 bg-[#13884D]/90 backdrop-blur-xs flex flex-col items-center justify-center space-y-2 text-white animate-in fade-in duration-100">
                        <RefreshCw className="w-8 h-8 text-white animate-spin" />
                        <p className="text-xs font-bold text-center px-2">
                          {isEn ? 'Verifying Classroom GPS & Dynamic Token...' : 'ক্লাসরুম GPS ও ডাইনামিক টোকেন যাচাই হচ্ছে...'}
                        </p>
                      </div>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-300 font-medium pt-1 text-center">
                    {isEn
                      ? 'Point camera at classroom projector screen (20s dynamic token)'
                      : 'প্রজেক্টরে প্রদর্শিত ২০ সেকেন্ডের ডায়নামিক QR কোডের দিকে ক্যামেরা ধরুন'}
                  </p>
                </div>

                {/* Live Security Verification Badge */}
                <div className="flex items-center justify-between text-[11px] text-slate-500 px-1 font-medium">
                  <span className="flex items-center space-x-1">
                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isEn ? 'Anti-Proxy Security Lock' : 'অ্যান্টি-প্রক্সি সুরক্ষা লক'}</span>
                  </span>
                  <span className="text-emerald-700 font-bold">{isEn ? 'Active' : 'সক্রিয়'}</span>
                </div>

                {/* Action Button */}
                <button
                  onClick={handleSimulateScan}
                  disabled={isScanningActive}
                  className="w-full py-3.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  <QrCode className="w-4 h-4" />
                  <span>
                    {isScanningActive
                      ? (isEn ? 'Verifying...' : 'ভেরিফাই হচ্ছে...')
                      : (isEn ? 'Scan QR & Confirm Attendance' : 'কিউআর স্ক্যান করে হাজিরা নিশ্চিত করুন')}
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. INTERACTIVE 10-15s FEEDBACK MODAL (IMAGE 2 STYLE)    */}
      {/* ======================================================== */}
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full space-y-5 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-black text-base text-slate-900">
                    {isEn ? 'Daily Class Feedback' : 'দৈনিক ক্লাসের ফিডব্যাক'}
                  </h3>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-bold">
                    {isEn ? 'Only 10-15s' : 'মাত্র ১০-১৫ সেকেন্ড'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                  {isEn ? 'Session 12: Facebook Ads Campaign & Audience Strategy' : 'সেশন ১২: ফেসবুক অ্যাডস ক্যাম্পেইন ও অডিয়েন্স স্ট্র্যাটেজি'}
                </p>
              </div>
              <button
                onClick={() => setShowFeedbackModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitFeedback} className="space-y-4">
              {/* Question 1: Rating */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-slate-900">
                  {isEn ? '1. How well did you understand today’s class?' : '১. আজকের ক্লাস আপনি কতটুকু বুঝতে পেরেছেন?'}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {[
                    { r: 1, num: isEn ? '1' : '১', tag: isEn ? 'Poor' : 'বুঝিনি', title: isEn ? "Didn't Understand" : 'একদম বুঝিনি', pct: isEn ? '20%' : '২০%', bg: 'bg-rose-50/70', border: 'border-rose-200', active: 'border-rose-500 ring-2 ring-rose-300 bg-rose-50', text: 'text-rose-600', badge: 'bg-rose-100 text-rose-700' },
                    { r: 2, num: isEn ? '2' : '২', tag: isEn ? 'Fair' : 'অল্প', title: isEn ? 'Partially' : 'অল্প কিছু', pct: isEn ? '40%' : '৪০%', bg: 'bg-orange-50/70', border: 'border-orange-200', active: 'border-orange-500 ring-2 ring-orange-300 bg-orange-50', text: 'text-orange-600', badge: 'bg-orange-100 text-orange-700' },
                    { r: 3, num: isEn ? '3' : '৩', tag: isEn ? 'Moderate' : 'মাঝারি', title: isEn ? 'Moderate' : 'মোটামুটি', pct: isEn ? '60%' : '৬০%', bg: 'bg-amber-50/70', border: 'border-amber-200', active: 'border-amber-500 ring-2 ring-amber-300 bg-amber-50', text: 'text-amber-600', badge: 'bg-amber-100 text-amber-700' },
                    { r: 4, num: isEn ? '4' : '৪', tag: isEn ? 'Good' : 'ভালো', title: isEn ? 'Good' : 'ভালোভাবে', pct: isEn ? '80%' : '৮০%', bg: 'bg-emerald-50/70', border: 'border-emerald-200', active: 'border-emerald-500 ring-2 ring-emerald-300 bg-emerald-50', text: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-700' },
                    { r: 5, num: isEn ? '5' : '৫', tag: isEn ? 'Excellent' : 'সম্পূর্ণ', title: isEn ? 'Excellent' : 'সম্পূর্ণ', pct: isEn ? '100%' : '১০০%', bg: 'bg-green-50/70', border: 'border-green-200', active: 'border-green-600 ring-2 ring-green-300 bg-green-50', text: 'text-green-600', badge: 'bg-green-100 text-green-700' },
                  ].map((opt) => {
                    const isSelected = selectedRating === opt.r;
                    return (
                      <button
                        type="button"
                        key={opt.r}
                        onClick={() => setSelectedRating(opt.r)}
                        className={`relative rounded-xl border py-2 px-1 flex flex-col items-center justify-between text-center transition-all duration-150 cursor-pointer ${
                          isSelected
                            ? `${opt.active} border-2 shadow-sm scale-102`
                            : `${opt.bg} ${opt.border} hover:border-slate-300 opacity-80 hover:opacity-100`
                        }`}
                      >
                        <span className={`text-base sm:text-lg font-black ${opt.text} leading-none`}>{opt.num}</span>
                        <span className={`text-[10px] font-bold ${opt.text} leading-tight truncate my-0.5`}>
                          {opt.tag}
                        </span>
                        <span className={`text-[9px] font-bold px-1 rounded-full ${opt.badge}`}>
                          {opt.pct}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 2: Help Request */}
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-bold text-slate-900">
                  {isEn ? '2. Do you need teacher assistance on this topic?' : '২. এই বিষয়ে আপনার কি শিক্ষকের সহযোগিতা প্রয়োজন?'}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNeedHelp(false)}
                    className={`py-2 px-3 rounded-xl border text-center text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                      !needHelp
                        ? 'bg-[#ECFDF5] border-2 border-[#13884D] text-[#13884D] shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isEn ? 'No, understood' : 'না, বুঝতে পেরেছি'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNeedHelp(true)}
                    className={`py-2 px-3 rounded-xl border text-center text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                      needHelp
                        ? 'bg-amber-50 border-2 border-amber-600 text-amber-900 shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Yes, need help' : 'হ্যাঁ, সাহায্য চাই'}</span>
                  </button>
                </div>

                {needHelp && (
                  <div className="space-y-1.5 pt-1 animate-in fade-in duration-150">
                    <textarea
                      rows={2}
                      value={feedbackComment}
                      onChange={(e) => setFeedbackComment(e.target.value)}
                      placeholder={isEn ? 'Describe your topic...' : 'ফেসবুক পিক্সেল সেটআপ বুঝতে পারছি না, সাহায্য প্রয়োজন।'}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:bg-white focus:border-[#13884D]"
                    />
                    <p className="text-[10px] text-slate-400">
                      {isEn ? 'This message will be added to the teacher’s help queue.' : 'মেসেজটি শিক্ষকের ড্যাশবোর্ডে হেল্প রিকোয়েস্টে যুক্ত হবে।'}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-xs shadow-md transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Submit Feedback' : 'ফিডব্যাক জমা দিন'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. CREATE NEW HELP REQUEST MODAL                         */}
      {/* ======================================================== */}
      {showNewHelpModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="font-black text-sm text-slate-900">
                {isEn ? 'Create New Help Request' : 'নতুন হেল্প রিকোয়েস্ট তৈরি করুন'}
              </h3>
              <button onClick={() => setShowNewHelpModal(false)} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateHelp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isEn ? 'Topic or Subject Name' : 'টপিক বা বিষয়ের নাম'}
                </label>
                <input
                  type="text"
                  required
                  value={newHelpTopic}
                  onChange={(e) => setNewHelpTopic(e.target.value)}
                  placeholder={isEn ? 'e.g. Retargeting campaign budget allocation' : 'উদা: রিটার্গেটিং অ্যাড ক্যাম্পেইন বাজেট নির্ধারণ'}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-[#13884D]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isEn ? 'Describe Problem in Detail' : 'বিস্তারিত সমস্যা বর্ণনা করুন'}
                </label>
                <textarea
                  rows={3}
                  required
                  value={newHelpDetails}
                  onChange={(e) => setNewHelpDetails(e.target.value)}
                  placeholder={isEn ? 'Briefly write what you are struggling with...' : 'আপনার যে অংশে সমস্যা হচ্ছে তা সংক্ষেপে লিখুন...'}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-[#13884D]"
                ></textarea>
              </div>

              <div className="flex space-x-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-xs shadow-md transition cursor-pointer"
                >
                  {isEn ? 'Send to Help Queue' : 'হেল্প কিউতে পাঠান'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewHelpModal(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer"
                >
                  {isEn ? 'Cancel' : 'বাতিল'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  </div>
);
}
