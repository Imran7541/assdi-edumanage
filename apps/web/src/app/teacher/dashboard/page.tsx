'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AsSunnahLogo } from '../../../components/as-sunnah-logo';
import { LanguageToggle } from '../../../components/language-toggle';
import { ApiClient } from '../../../lib/api-client';
import { formatNum, formatPercent, formatRatio, toBnDigits } from '../../../lib/format';
import { ProfessionalQrCode } from '../../../components/professional-qr-code';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  UserCheck,
  MessageSquare,
  Headphones,
  FileSpreadsheet,
  Settings,
  Search,
  Bell,
  LogOut,
  QrCode,
  ArrowUpRight,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  X,
  Download,
  Filter,
  Check,
  Phone,
  Mail,
  Calendar,
  Maximize2,
  Menu,
  Smartphone,
  Monitor,
  Wifi,
  Battery,
  ShieldCheck,
  ShieldAlert,
  MapPin,
  Radio,
  Lock,
  RefreshCw,
  KeyRound,
  Minimize2,
  ChevronDown,
  AlertTriangle,
  Star,
  Play,
  BarChart2,
  Home,
  Globe,
  TrendingUp,
  Video,
  Zap,
  User
} from 'lucide-react';

export default function TeacherDashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState('ড্যাশবোর্ড');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('desktop');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeRangeFilter, setTimeRangeFilter] = useState('Last 30 Days');
  const [isCompactViewport, setIsCompactViewport] = useState(false);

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
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrCountdown, setQrCountdown] = useState(20);
  const [qrPin, setQrPin] = useState('৭৮৪৬');
  const [qrToken, setQrToken] = useState('tok_8a9f2e71');
  const [isQrFullscreen, setIsQrFullscreen] = useState(false);
  const [recentLiveScans, setRecentLiveScans] = useState([
    { name: 'তানভীর আহমেদ', id: 'S-1004', timeBn: 'সকাল ১০:০৪', timeEn: '10:04 AM', distBn: '৮ মি.', distEn: '8m' },
    { name: 'সাইফুল ইসলাম', id: 'S-1014', timeBn: 'সকাল ১০:০৩', timeEn: '10:03 AM', distBn: '১২ মি.', distEn: '12m' },
    { name: 'নাঈম হোসেন', id: 'S-1008', timeBn: 'সকাল ১০:০৩', timeEn: '10:03 AM', distBn: '১৫ মি.', distEn: '15m' },
    { name: 'আব্দুল্লাহ আল মামুন', id: 'S-1001', timeBn: 'সকাল ১০:০২', timeEn: '10:02 AM', distBn: '৬ মি.', distEn: '6m' },
  ]);

  // Dynamic rotating QR countdown with automatic token & PIN regeneration
  useEffect(() => {
    if (!showQrModal) return;
    const interval = setInterval(() => {
      setQrCountdown((prev) => {
        if (prev <= 1) {
          const pinPool = ['৭৮৪৬', '৫৯২০', '৩৪১২', '৮১৩৭', '৯৬৫০', '২৩৭১', '৪৫৯৮'];
          setQrPin(pinPool[Math.floor(Math.random() * pinPool.length)]);
          setQrToken(`tok_${Math.random().toString(36).substring(2, 10)}`);
          return 20;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [showQrModal]);

  const [selectedBatchFilter, setSelectedBatchFilter] = useState('সবগুলো');
  const [studentSearch, setStudentSearch] = useState('');
  const [notificationMsg, setNotificationMsg] = useState('');

  // Upcoming Classes dynamic data
  const upcomingClasses = [
    {
      id: 'c1',
      timeEn: '09:00 AM',
      timeBn: 'সকাল ০৯:০০',
      batchEn: 'SBMC Batch 01',
      batchBn: 'এসবিএমসি ব্যাচ ০১',
      topicEn: 'Business Management',
      topicBn: 'বিজনেস ম্যানেজমেন্ট',
      roomEn: 'Room 202',
      roomBn: 'রুম ২০২',
      statusEn: 'Today',
      statusBn: 'আজ',
    },
    {
      id: 'c2',
      timeEn: '11:00 AM',
      timeBn: 'সকাল ১১:০০',
      batchEn: 'Graphic Design 02',
      batchBn: 'গ্রাফিক ডিজাইন ০২',
      topicEn: 'Creative Design',
      topicBn: 'ক্রিয়েটিভ ডিজাইন',
      roomEn: 'Room 203',
      roomBn: 'রুম ২০৩',
      statusEn: 'Today',
      statusBn: 'আজ',
    },
    {
      id: 'c3',
      timeEn: '02:00 PM',
      timeBn: 'দুপুর ০২:০০',
      batchEn: 'AI Automation',
      batchBn: 'এআই অটোমেশন',
      topicEn: 'Automation Tools',
      topicBn: 'অটোমেশন টুলস',
      roomEn: 'Lab 01',
      roomBn: 'ল্যাব ০১',
      statusEn: 'Today',
      statusBn: 'আজ',
    },
  ];

  // Recent Activities dynamic data
  const recentActivities = [
    {
      id: 'act1',
      timeEn: '2h ago',
      timeBn: '২ ঘণ্টা আগে',
      textEn: 'Attendance marked for SBMC Batch 01',
      textBn: 'এসবিএমসি ব্যাচ ০১-এর হাজিরা সম্পন্ন হয়েছে',
      icon: CheckCircle2,
      iconColor: 'bg-emerald-50 text-[#0d6b3c] border-emerald-100',
    },
    {
      id: 'act2',
      timeEn: '3h ago',
      timeBn: '৩ ঘণ্টা আগে',
      textEn: 'Feedback submitted for Graphic Design 02',
      textBn: 'গ্রাফিক ডিজাইন ০২-এর ফিডব্যাক জমা হয়েছে',
      icon: MessageSquare,
      iconColor: 'bg-slate-100 text-slate-700 border-slate-200/60',
    },
    {
      id: 'act3',
      timeEn: '5h ago',
      timeBn: '৫ ঘণ্টা আগে',
      textEn: 'Help request received: Need explanation on JavaScript',
      textBn: 'সহায়তা রিকোয়েস্ট: জাভাস্ক্রিপ্ট বিষয়ে সহায়তা প্রয়োজন',
      icon: Headphones,
      iconColor: 'bg-slate-100 text-slate-700 border-slate-200/60',
    },
    {
      id: 'act4',
      timeEn: '1d ago',
      timeBn: '১ দিন আগে',
      textEn: 'Class topic added: React Components',
      textBn: 'ক্লাস টপিক যুক্ত: রিঅ্যাক্ট কম্পোনেন্টস',
      icon: CheckCircle2,
      iconColor: 'bg-emerald-50 text-[#0d6b3c] border-emerald-100',
    },
  ];

  const filteredClasses = upcomingClasses.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      c.batchEn.toLowerCase().includes(q) ||
      c.batchBn.includes(q) ||
      c.topicEn.toLowerCase().includes(q) ||
      c.topicBn.includes(q) ||
      c.roomEn.toLowerCase().includes(q) ||
      c.roomBn.includes(q) ||
      c.timeEn.toLowerCase().includes(q) ||
      c.timeBn.includes(q) ||
      q === 'class' ||
      q === 'ক্লাস'
    );
  });

  const filteredActivities = recentActivities.filter((act) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      act.textEn.toLowerCase().includes(q) ||
      act.textBn.includes(q) ||
      act.timeEn.toLowerCase().includes(q) ||
      act.timeBn.includes(q)
    );
  });

  // Dynamic help request tickets state
  const [helpTickets, setHelpTickets] = useState([
    {
      id: 1,
      student: 'আব্দুল্লাহ আল মামুন',
      studentEn: 'Abdullah Al Mamun',
      idCode: 'S-1001',
      rating: '২/৫',
      ratingEn: '2/5',
      message: 'ফেসবুক পিক্সেল সেটআপ বুঝতে পারছি না, সাহায্য প্রয়োজন।',
      messageEn: 'Cannot understand Facebook Pixel setup, need help.',
      session: 'সেশন ১২ • ফেসবুক অ্যাডস',
      sessionEn: 'Session 12 • Facebook Ads',
      time: 'আজ সকাল ১১:৪০',
      timeEn: 'Today 11:40 AM',
      status: 'Pending'
    },
    {
      id: 2,
      student: 'নাঈম হোসেন',
      studentEn: 'Nayeem Hossain',
      idCode: 'S-1008',
      rating: '২/৫',
      ratingEn: '2/5',
      message: 'ক্যাম্পেইন বাজেট অপটিমাইজেশন (CBO) কীভাবে নির্ধারণ করব?',
      messageEn: 'How do I configure Campaign Budget Optimization (CBO)?',
      session: 'সেশন ১২ • ফেসবুক অ্যাডস',
      sessionEn: 'Session 12 • Facebook Ads',
      time: 'আজ সকাল ১১:৩৫',
      timeEn: 'Today 11:35 AM',
      status: 'Pending'
    },
    {
      id: 3,
      student: 'সাইফুল ইসলাম',
      studentEn: 'Saiful Islam',
      idCode: 'S-1014',
      rating: '৩/৫',
      ratingEn: '3/5',
      message: 'লুকঅ্যালাইক অডিয়েন্স তৈরির ডাটা সোর্স কোথায় পাব?',
      messageEn: 'Where can I find the data source for creating lookalike audiences?',
      session: 'সেশন ১২ • ফেসবুক অ্যাডস',
      sessionEn: 'Session 12 • Facebook Ads',
      time: 'আজ সকাল ১১:২০',
      timeEn: 'Today 11:20 AM',
      status: 'In Progress'
    }
  ]);

  // Dynamic student list
  const [students, setStudents] = useState([
    { id: 'S-1001', name: 'আব্দুল্লাহ আল মামুন', batch: 'ব্যাচ ০১', attendance: '৮৫%', rating: '২.০', helpCount: 2, status: 'ঝুঁকিপূর্ণ', present: true },
    { id: 'S-1002', name: 'রাহাত হাসান', batch: 'ব্যাচ ০১', attendance: '১০০%', rating: '৪.৮', helpCount: 0, status: 'নিয়মিত', present: true },
    { id: 'S-1003', name: 'মাহমুদুল হক', batch: 'ব্যাচ ০১', attendance: '৯৫%', rating: '৪.৫', helpCount: 0, status: 'নিয়মিত', present: true },
    { id: 'S-1004', name: 'কামরুল হাসান', batch: 'ব্যাচ ০১', attendance: '৯২%', rating: '৪.২', helpCount: 0, status: 'নিয়মিত', present: true },
    { id: 'S-1008', name: 'নাঈম হোসেন', batch: 'ব্যাচ ০১', attendance: '৯০%', rating: '২.০', helpCount: 1, status: 'ঝুঁকিপূর্ণ', present: true },
    { id: 'S-1014', name: 'সাইফুল ইসলাম', batch: 'ব্যাচ ০১', attendance: '৮৮%', rating: '২.০', helpCount: 1, status: 'ঝুঁকিপূর্ণ', present: true },
    { id: 'S-1021', name: 'হাসান মাহমুদ', batch: 'ব্যাচ ০২', attendance: '৯৬%', rating: '৪.৭', helpCount: 0, status: 'নিয়মিত', present: true },
    { id: 'S-1022', name: 'শাকিল আহমেদ', batch: 'ব্যাচ ০২', attendance: '৭০%', rating: '২.৫', helpCount: 2, status: 'ঝুঁকিপূর্ণ', present: false },
    { id: 'S-1025', name: 'তৌহিদুল ইসলাম', batch: 'ব্যাচ ০২', attendance: '৯৪%', rating: '৪.৪', helpCount: 0, status: 'নিয়মিত', present: true },
  ]);

  const showToast = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(''), 3000);
  };

  const handleLogout = () => {
    ApiClient.clearToken();
    router.push('/login');
  };

  const updateTicketStatus = (id: number, newStatus: string) => {
    setHelpTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
    showToast(`টিকিট #${id} সফলভাবে '${newStatus}' হিসেবে আপডেট হয়েছে!`);
  };

  const toggleAttendance = (id: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, present: !s.present } : s))
    );
  };

  const navItems = [
    { id: 'Teacher Dashboard', alias: 'ড্যাশবোর্ড', name: isEn ? 'Teacher Dashboard' : 'টিচার ড্যাশবোর্ড', icon: LayoutDashboard },
    { id: 'My Classes', alias: 'আমার ক্লাস', name: isEn ? 'My Classes' : 'আমার ক্লাস', icon: BookOpen },
    { id: 'Attendance', alias: 'হাজিরা', name: isEn ? 'Attendance' : 'হাজিরা', icon: UserCheck },
    { id: 'Feedback', alias: 'ফিডব্যাক', name: isEn ? 'Feedback' : 'ফিডব্যাক', icon: MessageSquare },
    { id: 'Help Requests', alias: 'হেল্প রিকোয়েস্ট', name: isEn ? 'Help Requests' : 'হেল্প রিকোয়েস্ট', icon: Headphones, badge: helpTickets.filter(t => t.status === 'Pending').length.toString() },
    { id: 'Reports', alias: 'রিপোর্ট', name: isEn ? 'Reports' : 'রিপোর্ট', icon: FileSpreadsheet },
    { id: 'Settings', alias: 'সেটিংস', name: isEn ? 'Settings' : 'সেটিংস', icon: Settings },
  ];

  const isItemActive = (item: typeof navItems[0]) => {
    return activeMenu === item.id || activeMenu === item.alias;
  };

  return (
    <div className="min-h-screen bg-[#F3F7F5] flex flex-col text-slate-800 font-sans antialiased text-[15px]">
      {/* Toast Notification */}
      {notificationMsg && (
        <div className="fixed top-5 right-5 z-50 bg-[#13884D] text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center space-x-2 border border-emerald-500">
          <CheckCircle2 className="w-4 h-4 text-emerald-200" />
          <span className="font-semibold text-xs sm:text-sm">{notificationMsg}</span>
        </div>
      )}

      {/* ======================================================== */}
      {/* MAIN CONTAINER (SIDEBAR + MAIN WORKSPACE)                */}
      {/* ======================================================== */}
      <div className={`flex-1 flex min-h-0 ${viewMode === 'mobile' ? 'sm:bg-slate-900/10 sm:py-6 sm:items-center sm:justify-center sm:overflow-y-auto' : ''}`}>
        {/* ======================================================== */}
        {/* 1. LEFT SIDEBAR (LIGHT MINT THEME & BOTTOM WAVES)       */}
        {/* ======================================================== */}
        {viewMode === 'desktop' && (
          <aside className="hidden lg:flex w-64 lg:w-72 bg-gradient-to-b from-[#FCFEFD] via-[#F3FEF7] to-[#EAF8F0] text-slate-800 flex-col shrink-0 select-none sticky top-0 h-screen z-30 shadow-sm relative">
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

              {/* Navigation Menu (7 items matching reference) */}
              <nav className="px-3 py-2 space-y-1.5 font-bold text-xs lg:text-[14px]">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = isItemActive(item);
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveMenu(item.alias)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition text-left cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                          : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                      }`}
                    >
                      <div className="flex items-center space-x-3 truncate">
                        <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-[#14A34E]'}`} />
                        <span className="truncate">{item.name}</span>
                      </div>
                      {item.badge && Number(item.badge) > 0 && (
                        <span className="w-5 h-5 bg-[#E53935] text-white text-[10px] font-bold rounded-full flex items-center justify-center shrink-0 shadow-xs tabular-nums">
                          {isEn ? item.badge : toBnDigits(item.badge)}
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
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 ring-2 ring-emerald-500/20 shadow-2xs">
                      <img
                        src="/images/teacher_avatar.png"
                        alt="Teacher Avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs lg:text-sm font-extrabold text-slate-900 truncate">{isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন'}</div>
                      <div className="text-[10px] lg:text-xs text-slate-600 font-medium truncate">
                        {isEn ? 'Lead Faculty • SBMC' : 'প্রধান শিক্ষক • এসবিএমসি'}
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
        {/* MOBILE SLIDE-OVER DRAWER (UNIFIED LIGHT MINT THEME)      */}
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

                {/* 2. Sub-Brand / Teacher Role Card */}
                <div className="bg-[#EAF8F0] border border-[#C5EBD4] rounded-2xl p-2.5 text-center shadow-2xs">
                  <div className="text-xs font-extrabold text-slate-900 truncate">ASSDI EduManage</div>
                  <div className="text-[10px] text-[#128B47] font-semibold truncate mt-0.5">
                    {isEn ? 'Teacher Console • Md. Rahman Hossain' : 'শিক্ষক প্যানেল • মোঃ রহমান হোসেন'}
                  </div>
                </div>

                {/* 3. Navigation Menu Items */}
                <nav className="space-y-1.5 font-bold text-xs pt-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = isItemActive(item);
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveMenu(item.alias);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl transition text-left text-xs cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                            : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                        }`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#14A34E]'}`} />
                          <span className="truncate">{item.name}</span>
                        </div>
                        {item.badge && Number(item.badge) > 0 && (
                          <span className="w-4 h-4 bg-[#E53935] text-white text-[9px] font-bold rounded-full flex items-center justify-center shrink-0">
                            {isEn ? item.badge : toBnDigits(item.badge)}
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
              : 'h-[calc(100vh-3.5rem)] overflow-y-auto'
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
            {/* Top Unified Header (Clean White Styling, Expanded & Mobile-Optimized) */}
            <header className="h-16 bg-white border-b border-slate-200/80 px-2.5 sm:px-6 flex items-center justify-between gap-2 sticky top-0 z-30 shrink-0 w-full">
              <div className={`flex items-center shrink-0 ${viewMode === 'desktop' ? 'sm:space-x-3' : ''}`}>
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className={`p-1.5 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 cursor-pointer shrink-0 assdi-pill-btn ${viewMode === 'mobile' ? 'block' : 'lg:hidden'}`}
                  title={isEn ? "Open menu" : "মেন্যু খুলুন"}
                >
                  <Menu className="w-5 h-5" />
                </button>
                {viewMode === 'desktop' && (
                  <div className="hidden sm:flex items-center space-x-2">
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#13884D] text-xs font-semibold shadow-2xs whitespace-nowrap">
                      <GraduationCap className="w-4 h-4 text-[#13884D]" />
                      <span>{isEn ? 'Faculty & Instruction Console' : 'শিক্ষক ও পাঠদান কনসোল'}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Center: Expanded Search Bar with Live Palette Dropdown */}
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
                        className="text-slate-400 hover:text-slate-600 cursor-pointer text-xs"
                      >
                        ✕ {isEn ? 'Close' : 'বন্ধ করুন'}
                      </button>
                    </div>

                    {/* Classes matches */}
                    {filteredClasses.length > 0 && (
                      <div className="mb-2">
                        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1 px-1">
                          {isEn ? 'Classes & Batches' : 'ক্লাস ও ব্যাচসমূহ'}
                        </p>
                        <div className="space-y-1">
                          {filteredClasses.map((c) => (
                            <div
                              key={c.id}
                              onClick={() => {
                                setActiveMenu('আমার ক্লাস');
                                setSearchQuery('');
                              }}
                              className="p-2 rounded-xl hover:bg-emerald-50/70 transition flex items-center justify-between cursor-pointer group"
                            >
                              <div className="flex items-center space-x-2 min-w-0">
                                <BookOpen className="w-3.5 h-3.5 text-[#13884D] shrink-0" />
                                <span className="text-xs font-bold text-slate-800 truncate group-hover:text-[#13884D]">
                                  {isEn ? c.batchEn : c.batchBn}
                                </span>
                                <span className="text-[11px] text-slate-400 truncate">
                                  • {isEn ? c.topicEn : c.topicBn}
                                </span>
                              </div>
                              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md shrink-0">
                                {isEn ? c.timeEn : c.timeBn}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Navigation matches */}
                    {navItems.filter((item) => {
                      const q = searchQuery.toLowerCase().trim();
                      return item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.alias.includes(q);
                    }).length > 0 && (
                      <div className="mb-2">
                        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1 px-1">
                          {isEn ? 'Navigation & Tools' : 'টুলস ও ফিচার'}
                        </p>
                        <div className="space-y-1">
                          {navItems.filter((item) => {
                            const q = searchQuery.toLowerCase().trim();
                            return item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.alias.includes(q);
                          }).map((item) => (
                            <div
                              key={item.id}
                              onClick={() => {
                                setActiveMenu(item.alias);
                                setSearchQuery('');
                              }}
                              className="p-2 rounded-xl hover:bg-emerald-50/70 transition flex items-center space-x-2 cursor-pointer group"
                            >
                              <item.icon className="w-3.5 h-3.5 text-[#13884D] shrink-0" />
                              <span className="text-xs font-bold text-slate-800 group-hover:text-[#13884D]">
                                {item.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Student matches */}
                    {students.filter((s) => {
                      const q = searchQuery.toLowerCase().trim();
                      return s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.batch.toLowerCase().includes(q);
                    }).slice(0, 3).length > 0 && (
                      <div>
                        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1 px-1">
                          {isEn ? 'Students' : 'শিক্ষার্থী'}
                        </p>
                        <div className="space-y-1">
                          {students.filter((s) => {
                            const q = searchQuery.toLowerCase().trim();
                            return s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.batch.toLowerCase().includes(q);
                          }).slice(0, 3).map((s) => (
                            <div
                              key={s.id}
                              onClick={() => {
                                setActiveMenu('হাজিরা');
                                setStudentSearch(s.name);
                                setSearchQuery('');
                              }}
                              className="p-2 rounded-xl hover:bg-emerald-50/70 transition flex items-center justify-between cursor-pointer group"
                            >
                              <div className="flex items-center space-x-2">
                                <User className="w-3.5 h-3.5 text-slate-400" />
                                <span className="text-xs font-bold text-slate-800 group-hover:text-[#13884D]">{s.name}</span>
                                <span className="text-[10px] text-slate-400">({s.id})</span>
                              </div>
                              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold">{s.batch}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Zero results */}
                    {filteredClasses.length === 0 &&
                      navItems.filter((item) => {
                        const q = searchQuery.toLowerCase().trim();
                        return item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.alias.includes(q);
                      }).length === 0 &&
                      students.filter((s) => {
                        const q = searchQuery.toLowerCase().trim();
                        return s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
                      }).length === 0 && (
                        <div className="py-4 text-center">
                          <p className="text-xs text-slate-500 font-medium">
                            {isEn ? `No results found for "${searchQuery}"` : `"${searchQuery}" সম্পর্কিত কোনো ফলাফল পাওয়া যায়নি`}
                          </p>
                          <button
                            onClick={() => setSearchQuery('')}
                            className="mt-2 text-xs font-bold text-[#13884D] hover:underline cursor-pointer"
                          >
                            {isEn ? 'Clear search' : 'সার্চ মুছুন'}
                          </button>
                        </div>
                      )}
                  </div>
                )}
              </div>

              {/* Right: Simulator Switcher (Desktop Only), Language Toggle, Bell, Profile, Quick Logout */}
              <div className="flex items-center space-x-1 sm:space-x-2.5 shrink-0">
                {viewMode === 'desktop' && (
                  <button
                    onClick={() => setViewMode('mobile')}
                    title={isEn ? "Switch to Mobile View" : "মোবাইল ভিউতে পরিবর্তন করুন"}
                    className="hidden xl:inline-flex items-center space-x-1 px-2.5 py-1 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-full text-xs font-semibold cursor-pointer border border-slate-200/70 whitespace-nowrap assdi-pill-btn"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-[11px]">{isEn ? 'Mobile' : 'মোবাইল'}</span>
                  </button>
                )}

                <div className="flex items-center space-x-0.5 bg-slate-100 p-0.5 rounded-full border border-slate-200/70 shrink-0">
                  <button
                    onClick={() => { setLang('bn'); localStorage.setItem('assdi_lang', 'bn'); }}
                    className={`px-2 sm:px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-bold cursor-pointer whitespace-nowrap assdi-pill-btn ${
                      lang === 'bn' ? 'bg-[#13884D] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    BN
                  </button>
                  <button
                    onClick={() => { setLang('en'); localStorage.setItem('assdi_lang', 'en'); }}
                    className={`px-2 sm:px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-bold cursor-pointer whitespace-nowrap assdi-pill-btn ${
                      lang === 'en' ? 'bg-[#13884D] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <button
                  title={isEn ? "Notifications" : "নোটিফিকেশন"}
                  className="p-1.5 sm:p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl relative cursor-pointer shrink-0 assdi-pill-btn"
                >
                  <Bell className="w-4 h-4" />
                  <span className="w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full absolute top-0.5 right-0.5 flex items-center justify-center ring-2 ring-white">
                    {isEn ? '3' : toBnDigits(3)}
                  </span>
                </button>

                <div className="flex items-center space-x-1.5 pl-1 border-l border-slate-200 shrink-0">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#13884D] text-white flex items-center justify-center font-bold text-xs shadow-2xs shrink-0">
                    RH
                  </div>
                  {viewMode !== 'mobile' && (
                    <div className="text-left text-xs hidden xl:block">
                      <div className="font-bold text-slate-900 leading-tight truncate">{isEn ? 'Md. Rahman' : 'মোঃ রহমান'}</div>
                      <div className="text-[10px] text-slate-500 leading-none truncate">{isEn ? 'Lead Instructor' : 'প্রধান শিক্ষক'}</div>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleLogout}
                  title={isEn ? "Logout" : "লগআউট"}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer shrink-0 assdi-pill-btn"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Dynamic Tab Body */}
            <main className={`p-4 sm:p-6 lg:p-7 space-y-5 sm:space-y-6 w-full flex-1 overflow-x-hidden max-w-full bg-[#F3F7F5] ${viewMode === 'mobile' ? 'pb-20' : 'pb-24 lg:pb-8'}`}>
              {/* ======================================================== */}
              {/* TAB 1: TEACHER DASHBOARD (EXACT MATCH TO REFERENCE)      */}
              {/* ======================================================== */}
              {(activeMenu === 'ড্যাশবোর্ড' || activeMenu === 'Teacher Dashboard') && (
                <>
                  {/* 1. Dignified Institutional Title Banner (Desktop Only - Hidden on Mobile & <1024px) */}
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
                          src="/images/teacher_avatar.png"
                          alt="Teacher Avatar"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-base sm:text-xl lg:text-2xl font-black text-slate-900 leading-tight truncate">
                          {isEn ? 'Welcome, Md. Rahman Hossain!' : 'স্বাগতম, মোঃ রহমান হোসেন!'}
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

                  {/* 2. 4 Metric KPI Cards (Stacked Cleanly on Mobile, Horizontal on Desktop) */}
                  <div className={`w-full ${viewMode === 'mobile' ? 'grid grid-cols-2 gap-2.5 sm:gap-3' : 'grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5'}`}>
                    {/* Card 1: My Classes */}
                    <div
                      onClick={() => setActiveMenu('আমার ক্লাস')}
                      className={`bg-white ${viewMode === 'mobile' ? 'p-3.5 flex flex-col justify-between gap-2.5' : 'p-3.5 sm:p-4 lg:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4'} rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#0d6b3c]/40 cursor-pointer group assdi-dash-card assdi-enter-up assdi-delay-0`}
                    >
                      <div className={`flex items-center justify-between w-full ${viewMode === 'mobile' ? '' : 'lg:w-auto lg:justify-start'} shrink-0`}>
                        <div className={`${viewMode === 'mobile' ? 'w-9 h-9' : 'w-9 h-9 lg:w-11 lg:h-11'} rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200/60 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] transition-colors`}>
                          <GraduationCap className={`${viewMode === 'mobile' ? 'w-4 h-4' : 'w-4 h-4 lg:w-5 lg:h-5'}`} />
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0 ${viewMode === 'mobile' ? 'block' : 'lg:hidden'}`} />
                      </div>
                      <div className="min-w-0 flex-1 w-full">
                        <p className="text-xs font-medium text-slate-500 truncate">{isEn ? 'My Classes' : 'আমার ক্লাস'}</p>
                        <p className={`text-2xl ${viewMode === 'mobile' ? '' : 'lg:text-3xl'} font-bold font-numeric tabular-nums text-slate-900 leading-tight mt-0.5`}>{isEn ? '3' : toBnDigits(3)}</p>
                        <p className="text-[11px] text-slate-500 font-medium leading-snug mt-0.5 truncate">{isEn ? 'Active Classes' : 'চলমান ক্লাস'}</p>
                      </div>
                      {viewMode !== 'mobile' && (
                        <ChevronRight className="hidden lg:block w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" />
                      )}
                    </div>

                    {/* Card 2: Total Students */}
                    <div
                      onClick={() => setActiveMenu('শিক্ষার্থী')}
                      className={`bg-white ${viewMode === 'mobile' ? 'p-3.5 flex flex-col justify-between gap-2.5' : 'p-3.5 sm:p-4 lg:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4'} rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#0d6b3c]/40 cursor-pointer group assdi-dash-card assdi-enter-up assdi-delay-70`}
                    >
                      <div className={`flex items-center justify-between w-full ${viewMode === 'mobile' ? '' : 'lg:w-auto lg:justify-start'} shrink-0`}>
                        <div className={`${viewMode === 'mobile' ? 'w-9 h-9' : 'w-9 h-9 lg:w-11 lg:h-11'} rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200/60 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] transition-colors`}>
                          <Users className={`${viewMode === 'mobile' ? 'w-4 h-4' : 'w-4 h-4 lg:w-5 lg:h-5'}`} />
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0 ${viewMode === 'mobile' ? 'block' : 'lg:hidden'}`} />
                      </div>
                      <div className="min-w-0 flex-1 w-full">
                        <p className="text-xs font-medium text-slate-500 truncate">{isEn ? 'Total Students' : 'মোট শিক্ষার্থী'}</p>
                        <p className={`text-2xl ${viewMode === 'mobile' ? '' : 'lg:text-3xl'} font-bold font-numeric tabular-nums text-slate-900 leading-tight mt-0.5`}>{isEn ? '87' : toBnDigits(87)}</p>
                        <p className="text-[11px] text-slate-500 font-medium leading-snug mt-0.5 truncate">{isEn ? 'In My Batches' : 'আমার ব্যাচসমূহে'}</p>
                      </div>
                      {viewMode !== 'mobile' && (
                        <ChevronRight className="hidden lg:block w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" />
                      )}
                    </div>

                    {/* Card 3: Today's Attendance */}
                    <div
                      onClick={() => setActiveMenu('হাজিরা')}
                      className={`bg-white ${viewMode === 'mobile' ? 'p-3.5 flex flex-col justify-between gap-2.5' : 'p-3.5 sm:p-4 lg:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4'} rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#0d6b3c]/40 cursor-pointer group assdi-dash-card assdi-enter-up assdi-delay-140`}
                    >
                      <div className={`flex items-center justify-between w-full ${viewMode === 'mobile' ? '' : 'lg:w-auto lg:justify-start'} shrink-0`}>
                        <div className={`${viewMode === 'mobile' ? 'w-9 h-9' : 'w-9 h-9 lg:w-11 lg:h-11'} rounded-xl bg-emerald-50 text-[#0d6b3c] flex items-center justify-center shrink-0 border border-emerald-100`}>
                          <UserCheck className={`${viewMode === 'mobile' ? 'w-4 h-4' : 'w-4 h-4 lg:w-5 lg:h-5'}`} />
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0 ${viewMode === 'mobile' ? 'block' : 'lg:hidden'}`} />
                      </div>
                      <div className="min-w-0 flex-1 w-full">
                        <p className="text-xs font-medium text-slate-500 truncate">{isEn ? "Today's Attendance" : 'আজকের উপস্থিতি'}</p>
                        <p className={`text-2xl ${viewMode === 'mobile' ? '' : 'lg:text-3xl'} font-bold font-numeric tabular-nums text-slate-900 leading-tight mt-0.5`}>{isEn ? '92%' : `${toBnDigits(92)}%`}</p>
                        <p className="text-[11px] text-slate-500 font-medium flex flex-wrap items-center gap-x-1 leading-snug mt-0.5">
                          <span className="text-emerald-700 font-semibold whitespace-nowrap">{isEn ? '↑ +2%' : `↑ +${toBnDigits(2)}%`}</span>
                          <span className="whitespace-nowrap">{isEn ? 'vs last week' : 'গত সপ্তাহের চেয়ে'}</span>
                        </p>
                      </div>
                      {viewMode !== 'mobile' && (
                        <ChevronRight className="hidden lg:block w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" />
                      )}
                    </div>

                    {/* Card 4: Average Rating */}
                    <div
                      onClick={() => setActiveMenu('ফিডব্যাক')}
                      className={`bg-white ${viewMode === 'mobile' ? 'p-3.5 flex flex-col justify-between gap-2.5' : 'p-3.5 sm:p-4 lg:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4'} rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#0d6b3c]/40 cursor-pointer group assdi-dash-card assdi-enter-up assdi-delay-210`}
                    >
                      <div className={`flex items-center justify-between w-full ${viewMode === 'mobile' ? '' : 'lg:w-auto lg:justify-start'} shrink-0`}>
                        <div className={`${viewMode === 'mobile' ? 'w-9 h-9' : 'w-9 h-9 lg:w-11 lg:h-11'} rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200/60 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] transition-colors`}>
                          <MessageSquare className={`${viewMode === 'mobile' ? 'w-4 h-4' : 'w-4 h-4 lg:w-5 lg:h-5'}`} />
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0 ${viewMode === 'mobile' ? 'block' : 'lg:hidden'}`} />
                      </div>
                      <div className="min-w-0 flex-1 w-full">
                        <p className="text-xs font-medium text-slate-500 truncate">{isEn ? 'Comprehension Rating' : 'গড় বোধগম্যতা'}</p>
                        <p className={`text-2xl ${viewMode === 'mobile' ? '' : 'lg:text-3xl'} font-bold font-numeric tabular-nums text-slate-900 leading-tight mt-0.5`}>{isEn ? '4.6/5' : `${toBnDigits('4.6')}/${toBnDigits(5)}`}</p>
                        <p className="text-[11px] text-slate-500 font-medium leading-snug mt-0.5 truncate">{isEn ? '92% Satisfaction' : `${toBnDigits(92)}% শিক্ষার্থী সন্তুষ্টি`}</p>
                      </div>
                      {viewMode !== 'mobile' && (
                        <ChevronRight className="hidden lg:block w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" />
                      )}
                    </div>
                  </div>

                  {/* 3. Middle Row (3 Columns) */}
                  <div className={`w-full ${viewMode === 'mobile' ? 'flex flex-col space-y-4' : 'grid grid-cols-1 lg:grid-cols-12 gap-5'}`}>
                    {/* Col 1: My Upcoming Classes */}
                    <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-4'} bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-70`}>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-100">
                          <div className="flex items-center space-x-2 min-w-0">
                            <Calendar className="w-4 h-4 text-[#0d6b3c] shrink-0" />
                            <h3 className="font-bold text-sm text-slate-900 truncate">{isEn ? 'My Upcoming Classes' : 'আমার আসন্ন ক্লাস'}</h3>
                          </div>
                          <button
                            onClick={() => setActiveMenu('আমার ক্লাস')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50/80 hover:bg-emerald-100 text-[#0d6b3c] border border-emerald-200/70 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                          >
                            <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="space-y-2.5">
                          {filteredClasses.length === 0 ? (
                            <div className="p-4 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-slate-200/60">
                              {isEn ? 'No upcoming classes found' : 'কোনো ক্লাস পাওয়া যায়নি'}
                            </div>
                          ) : (
                            filteredClasses.map((item) => (
                              <div key={item.id} className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors min-w-0">
                                <div className="flex items-center space-x-3 min-w-0">
                                  <span className="px-2.5 py-1 bg-white border border-slate-200/90 text-slate-700 font-semibold font-numeric text-xs rounded-lg shadow-2xs shrink-0 whitespace-nowrap">
                                    {isEn ? item.timeEn : item.timeBn}
                                  </span>
                                  <div className="min-w-0">
                                    <p className="font-semibold text-xs text-slate-900 truncate">{isEn ? item.batchEn : item.batchBn}</p>
                                    <p className="text-[11px] text-slate-500 truncate">
                                      {isEn ? `${item.topicEn} • ${item.roomEn}` : `${item.topicBn} • ${item.roomBn}`}
                                    </p>
                                  </div>
                                </div>
                                <span className="px-2.5 py-0.5 bg-emerald-50 text-[#0d6b3c] border border-emerald-200/70 rounded-full text-[10px] font-bold shrink-0 whitespace-nowrap">
                                  {isEn ? item.statusEn : item.statusBn}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Col 2: Class Performance */}
                    <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-4'} bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-140`}>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-100">
                          <div className="flex items-center space-x-2 min-w-0">
                            <BarChart2 className="w-4 h-4 text-[#0d6b3c] shrink-0" />
                            <h3 className="font-bold text-sm text-slate-900 truncate">{isEn ? 'Class Performance' : 'ক্লাস পারফরম্যান্স'}</h3>
                          </div>
                          <button
                            type="button"
                            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 rounded-full text-[11px] sm:text-xs font-semibold text-slate-600 cursor-pointer whitespace-nowrap shrink-0 assdi-pill-btn"
                          >
                            <span>{isEn ? timeRangeFilter : 'গত ৩০ দিন'}</span>
                            <ChevronDown className="w-3 h-3 text-slate-400" />
                          </button>
                        </div>

                        {/* Donut Chart & Legend */}
                        <div className="flex items-center justify-around py-2">
                          {/* Donut SVG */}
                          <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                              {/* Background Circle */}
                              <circle cx="50" cy="50" r="40" stroke="#F1F5F9" strokeWidth="12" fill="none" />
                              {/* Needs Attention 5% */}
                              <circle cx="50" cy="50" r="40" stroke="#EF4444" strokeWidth="12" strokeDasharray="12.57 251.33" strokeDashoffset="-238.76" fill="none" />
                              {/* Average 10% */}
                              <circle cx="50" cy="50" r="40" stroke="#F59E0B" strokeWidth="12" strokeDasharray="25.13 251.33" strokeDashoffset="-213.63" fill="none" />
                              {/* Good 33% */}
                              <circle cx="50" cy="50" r="40" stroke="#0284C7" strokeWidth="12" strokeDasharray="82.94 251.33" strokeDashoffset="-130.69" fill="none" />
                              {/* Excellent 52% */}
                              <circle cx="50" cy="50" r="40" stroke="#0D6B3C" strokeWidth="12" strokeDasharray="130.69 251.33" strokeDashoffset="0" fill="none" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                              <span className="text-xl font-bold font-numeric tabular-nums text-slate-900 leading-none">{isEn ? '92%' : `${toBnDigits(92)}%`}</span>
                              <span className="text-[9px] text-slate-500 font-medium mt-0.5">{isEn ? 'Attendance Rate' : 'হাজিরার হার'}</span>
                              <span className="text-[10px] font-semibold text-emerald-700 mt-0.5">{isEn ? '↑ +2%' : `↑ +${toBnDigits(2)}%`}</span>
                            </div>
                          </div>

                          {/* Legend */}
                          <div className="space-y-1.5 text-xs">
                            <div className="flex items-center justify-between space-x-3">
                              <span className="flex items-center space-x-1.5 text-slate-600">
                                <span className="w-2 h-2 rounded-full bg-[#0D6B3C]"></span>
                                <span>{isEn ? 'Excellent' : 'চমৎকার'}</span>
                              </span>
                              <span className="font-semibold text-slate-800 font-numeric tabular-nums">{isEn ? '52%' : `${toBnDigits(52)}%`}</span>
                            </div>
                            <div className="flex items-center justify-between space-x-3">
                              <span className="flex items-center space-x-1.5 text-slate-600">
                                <span className="w-2 h-2 rounded-full bg-sky-600"></span>
                                <span>{isEn ? 'Good' : 'ভালো'}</span>
                              </span>
                              <span className="font-semibold text-slate-800 font-numeric tabular-nums">{isEn ? '33%' : `${toBnDigits(33)}%`}</span>
                            </div>
                            <div className="flex items-center justify-between space-x-3">
                              <span className="flex items-center space-x-1.5 text-slate-600">
                                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                <span>{isEn ? 'Average' : 'মোটামুটি'}</span>
                              </span>
                              <span className="font-semibold text-slate-800 font-numeric tabular-nums">{isEn ? '10%' : `${toBnDigits(10)}%`}</span>
                            </div>
                            <div className="flex items-center justify-between space-x-3">
                              <span className="flex items-center space-x-1.5 text-slate-600">
                                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                                <span>{isEn ? 'Needs Attention' : 'মনোযোগ জরুরি'}</span>
                              </span>
                              <span className="font-semibold text-slate-800 font-numeric tabular-nums">{isEn ? '5%' : `${toBnDigits(5)}%`}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Institutional Audit Benchmark Note */}
                      <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 font-medium flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0d6b3c] shrink-0" />
                        <span>{isEn ? 'Class attendance and feedback meet academic benchmarks' : 'সকল ক্লাসের সামগ্রিক হাজিরা ও শিখন মান সন্তোষজনক রয়েছে'}</span>
                      </div>
                    </div>

                    {/* Col 3: Quick Actions (Clean Unified Craft - No Pastel Rainbow Slop) */}
                    <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-4'} bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs assdi-dash-card assdi-enter-up assdi-delay-210`}>
                      <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-slate-100">
                        <Zap className="w-4 h-4 text-[#0d6b3c]" />
                        <h3 className="font-bold text-sm text-slate-900">{isEn ? 'Quick Actions' : 'কুইক অ্যাকশন'}</h3>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {/* 1. View My Classes */}
                        <button
                          onClick={() => setActiveMenu('আমার ক্লাস')}
                          className="p-3 bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-[#0d6b3c]/40 rounded-xl text-center flex flex-col items-center justify-center space-y-1.5 cursor-pointer group shadow-2xs assdi-pill-btn"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] flex items-center justify-center transition-colors">
                            <Users className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">{isEn ? 'View My Classes' : 'আমার ক্লাস দেখুন'}</span>
                        </button>

                        {/* 2. Mark Attendance */}
                        <button
                          onClick={() => setActiveMenu('হাজিরা')}
                          className="p-3 bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-[#0d6b3c]/40 rounded-xl text-center flex flex-col items-center justify-center space-y-1.5 cursor-pointer group shadow-2xs assdi-pill-btn"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] flex items-center justify-center transition-colors">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">{isEn ? 'Mark Attendance' : 'হাজিরা নিন'}</span>
                        </button>

                        {/* 3. Give Feedback */}
                        <button
                          onClick={() => setActiveMenu('ফিডব্যাক')}
                          className="p-3 bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-[#0d6b3c]/40 rounded-xl text-center flex flex-col items-center justify-center space-y-1.5 cursor-pointer group shadow-2xs assdi-pill-btn"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] flex items-center justify-center transition-colors">
                            <MessageSquare className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">{isEn ? 'Give Feedback' : 'ফিডব্যাক দিন'}</span>
                        </button>

                        {/* 4. Help Students */}
                        <button
                          onClick={() => setActiveMenu('হেল্প রিকোয়েস্ট')}
                          className="p-3 bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-[#0d6b3c]/40 rounded-xl text-center flex flex-col items-center justify-center space-y-1.5 cursor-pointer group shadow-2xs assdi-pill-btn"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] flex items-center justify-center transition-colors">
                            <Headphones className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">{isEn ? 'Help Students' : 'সহায়তা করুন'}</span>
                        </button>

                        {/* 5. View Reports */}
                        <button
                          onClick={() => setActiveMenu('রিপোর্ট')}
                          className="p-3 bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-[#0d6b3c]/40 rounded-xl text-center flex flex-col items-center justify-center space-y-1.5 cursor-pointer group shadow-2xs assdi-pill-btn"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] flex items-center justify-center transition-colors">
                            <BarChart2 className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">{isEn ? 'View Reports' : 'রিপোর্ট দেখুন'}</span>
                        </button>

                        {/* 6. Update Schedule */}
                        <button
                          onClick={() => setActiveMenu('আমার ক্লাস')}
                          className="p-3 bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-[#0d6b3c]/40 rounded-xl text-center flex flex-col items-center justify-center space-y-1.5 cursor-pointer group shadow-2xs assdi-pill-btn"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-[#0d6b3c] flex items-center justify-center transition-colors">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">{isEn ? 'Update Schedule' : 'রুটিন আপডেট'}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 4. Bottom Row (2 Columns) */}
                  <div className={`w-full ${viewMode === 'mobile' ? 'flex flex-col space-y-4' : 'grid grid-cols-1 lg:grid-cols-12 gap-5'}`}>
                    {/* Col 1: Recent Activity */}
                    <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-6'} bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-210`}>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-100">
                          <div className="flex items-center space-x-2 min-w-0">
                            <TrendingUp className="w-4 h-4 text-[#0d6b3c] shrink-0" />
                            <h3 className="font-bold text-sm text-slate-900 truncate">{isEn ? 'Recent Activity' : 'সাম্প্রতিক কার্যক্রম'}</h3>
                          </div>
                          <button
                            onClick={() => setActiveMenu('রিপোর্ট')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50/80 hover:bg-emerald-100 text-[#0d6b3c] border border-emerald-200/70 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                          >
                            <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="space-y-2.5">
                          {filteredActivities.length === 0 ? (
                            <div className="p-4 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-slate-200/60">
                              {isEn ? 'No activities found' : 'কোনো সাম্প্রতিক কার্যক্রম পাওয়া যায়নি'}
                            </div>
                          ) : (
                            filteredActivities.map((act) => {
                              const ActIcon = act.icon;
                              return (
                                <div key={act.id} className="flex items-start space-x-3 p-2.5 rounded-xl hover:bg-slate-50/80 transition-colors">
                                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${act.iconColor} mt-0.5`}>
                                    <ActIcon className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-slate-800 leading-snug break-words">
                                      {isEn ? act.textEn : act.textBn}
                                    </p>
                                    <p className="text-[11px] font-mono text-slate-400 mt-1">
                                      {isEn ? act.timeEn : act.timeBn}
                                    </p>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Col 2: Help Request Overview */}
                    <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-6'} bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-280`}>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-100">
                          <div className="flex items-center space-x-2 min-w-0">
                            <Headphones className="w-4 h-4 text-[#0d6b3c] shrink-0" />
                            <h3 className="font-bold text-sm text-slate-900 truncate">{isEn ? 'Help Request Overview' : 'হেল্প রিকোয়েস্ট ওভারভিউ'}</h3>
                          </div>
                          <button
                            onClick={() => setActiveMenu('হেল্প রিকোয়েস্ট')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50/80 hover:bg-emerald-100 text-[#0d6b3c] border border-emerald-200/70 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                          >
                            <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* 3 Status Cards (Clean Neutral Non-Overflowing Grid) */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                          {/* Pending */}
                          <div className="p-2 sm:p-3 bg-slate-50/80 border border-slate-200/80 rounded-xl flex flex-col justify-between">
                            <div className="flex items-center justify-between w-full mb-1 sm:mb-2">
                              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-50 text-amber-700 border border-amber-200/70 flex items-center justify-center shrink-0">
                                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </div>
                              <p className="text-base sm:text-lg font-bold font-numeric tabular-nums text-slate-900 leading-none">{isEn ? '2' : toBnDigits(2)}</p>
                            </div>
                            <p className="text-[11px] sm:text-xs text-slate-600 font-semibold leading-tight">{isEn ? 'Pending' : 'পেন্ডিং'}</p>
                          </div>

                          {/* In Progress */}
                          <div className="p-2 sm:p-3 bg-slate-50/80 border border-slate-200/80 rounded-xl flex flex-col justify-between">
                            <div className="flex items-center justify-between w-full mb-1 sm:mb-2">
                              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-sky-50 text-sky-700 border border-sky-200/70 flex items-center justify-center shrink-0">
                                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </div>
                              <p className="text-base sm:text-lg font-bold font-numeric tabular-nums text-slate-900 leading-none">{isEn ? '1' : toBnDigits(1)}</p>
                            </div>
                            <p className="text-[11px] sm:text-xs text-slate-600 font-semibold leading-tight">{isEn ? 'In Progress' : 'চলমান'}</p>
                          </div>

                          {/* Resolved */}
                          <div className="p-2 sm:p-3 bg-slate-50/80 border border-slate-200/80 rounded-xl flex flex-col justify-between">
                            <div className="flex items-center justify-between w-full mb-1 sm:mb-2">
                              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-50 text-[#0d6b3c] border border-emerald-200/70 flex items-center justify-center shrink-0">
                                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </div>
                              <p className="text-base sm:text-lg font-bold font-numeric tabular-nums text-slate-900 leading-none">{isEn ? '12' : toBnDigits(12)}</p>
                            </div>
                            <p className="text-[11px] sm:text-xs text-slate-600 font-semibold leading-tight">{isEn ? 'Resolved' : 'সমাধানকৃত'}</p>
                          </div>
                        </div>
                      </div>

                      {/* Absence Review Flag */}
                      <div
                        onClick={() => setActiveMenu('হাজিরা')}
                        className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 flex items-center justify-between text-xs font-medium cursor-pointer hover:bg-slate-100/70 assdi-pill-btn"
                      >
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>{isEn ? '2 students require absence review in SBMC Batch 01' : `${toBnDigits(2)} জন শিক্ষার্থীর অনুপস্থিতি পর্যালোচনা প্রয়োজন (এসবিএমসি ব্যাচ ০১)`}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </div>
                    </div>
                  </div>
                </>
              )}

          {/* ======================================================== */}
          {/* TAB 2: আমার ক্লাস (MY CLASSES)                          */}
          {/* ======================================================== */}
          {activeMenu === 'আমার ক্লাস' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between gap-3`}>
                <div className="min-w-0">
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'My Assigned Classes & Syllabus' : 'আমার নির্ধারিত ক্লাস ও সিলেবাস'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'Small Business Management Course (SBMC) - 30 Sessions' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC) - মোট ৩০টি সেশন'}
                  </p>
                </div>
                <button
                  onClick={() => setShowQrModal(true)}
                  className="px-4 py-2 bg-[#13884D] text-white font-bold rounded-xl shadow-xs hover:bg-[#0F7642] flex items-center space-x-2 cursor-pointer text-xs sm:text-sm whitespace-nowrap assdi-pill-btn"
                >
                  <QrCode className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Project Live QR' : 'লাইভ QR প্রজেক্ট করুন'}</span>
                </button>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'}`}>
                {[
                  {
                    session: 'সেশন ১২',
                    sessionEn: 'Session 12',
                    title: 'ফেসবুক অ্যাডস ক্যাম্পেইন ও টার্গেটিং',
                    titleEn: 'Facebook Ads Campaign & Targeting',
                    date: 'আজ, ২১ নভেম্বর • সকাল ১১:০০',
                    dateEn: 'Today, 21 Nov • 11:00 AM',
                    room: 'রুম ২০২ • ব্যাচ ০১',
                    roomEn: 'Room 202 • Batch 01',
                    status: 'চলমান (লাইভ)',
                    statusEn: 'Live Now',
                    isLive: true,
                    isDone: false,
                    attendance: '৩৬/৪০ (৯০%)',
                    attendanceEn: '36/40 (90%)',
                    topics: ['অ্যাডস ম্যানেজার পরিচিতি', 'ক্যাম্পেইন অবজেক্টিভ নির্বাচন', 'টার্গেটেড অডিয়েন্স ক্রিয়েশন'],
                    topicsEn: ['Ads Manager Overview', 'Campaign Objective Selection', 'Targeted Audience Creation']
                  },
                  {
                    session: 'সেশন ১৩',
                    sessionEn: 'Session 13',
                    title: 'অডিয়েন্স ইনসাইট ও রিটার্গেটিং',
                    titleEn: 'Audience Insights & Retargeting',
                    date: 'আজ, ২১ নভেম্বর • দুপুর ০১:০০',
                    dateEn: 'Today, 21 Nov • 01:00 PM',
                    room: 'রুম ২০৩ • ব্যাচ ০১',
                    roomEn: 'Room 203 • Batch 01',
                    status: 'আসন্ন',
                    statusEn: 'Upcoming',
                    isLive: false,
                    isDone: false,
                    attendance: '৪০ জন প্রত্যাশিত',
                    attendanceEn: '40 Expected',
                    topics: ['কাস্টম অডিয়েন্স তৈরি', 'ওয়েবসাইট ট্রাফিক ট্র্যাকিং', 'রিটার্গেটিং ফানেল'],
                    topicsEn: ['Custom Audience Setup', 'Website Traffic Tracking', 'Retargeting Funnel']
                  },
                  {
                    session: 'সেশন ১৪',
                    sessionEn: 'Session 14',
                    title: 'কনভার্সন ট্র্যাকিং ও পিক্সেল ইন্টিগ্রেশন',
                    titleEn: 'Conversion Tracking & Pixel Integration',
                    date: 'আগামীকাল, ২২ নভেম্বর • সকাল ১১:০০',
                    dateEn: 'Tomorrow, 22 Nov • 11:00 AM',
                    room: 'ল্যাব ০২ • ব্যাচ ০১',
                    roomEn: 'Lab 02 • Batch 01',
                    status: 'আসন্ন',
                    statusEn: 'Upcoming',
                    isLive: false,
                    isDone: false,
                    attendance: '৪০ জন প্রত্যাশিত',
                    attendanceEn: '40 Expected',
                    topics: ['মেটা পিক্সেল কোড ইনস্টলেশন', 'ইভেন্ট সেটআপ টুল', 'পারচেজ ট্র্যাকিং টেস্ট'],
                    topicsEn: ['Meta Pixel Installation', 'Event Setup Tool', 'Purchase Tracking Test']
                  },
                  {
                    session: 'সেশন ০৮',
                    sessionEn: 'Session 08',
                    title: 'বিজনেস ফাইন্যান্স ও ক্যাশ ফ্লো বেসিকস',
                    titleEn: 'Business Finance & Cash Flow Basics',
                    date: 'আজ, ২১ নভেম্বর • বিকাল ০৩:০০',
                    dateEn: 'Today, 21 Nov • 03:00 PM',
                    room: 'রুম ১০২ • ব্যাচ ০২',
                    roomEn: 'Room 102 • Batch 02',
                    status: 'আসন্ন',
                    statusEn: 'Upcoming',
                    isLive: false,
                    isDone: false,
                    attendance: '৩৮ জন প্রত্যাশিত',
                    attendanceEn: '38 Expected',
                    topics: ['ইনকাম স্টেটমেন্ট তৈরি', 'দৈনিক ক্যাশ রেজিস্টার', 'ব্রেক-ইভেন অ্যানালাইসিস'],
                    topicsEn: ['Income Statement Prep', 'Daily Cash Register', 'Break-Even Analysis']
                  },
                  {
                    session: 'সেশন ১১',
                    sessionEn: 'Session 11',
                    title: 'ডিজিটাল প্রোডাক্ট লঞ্চ স্ট্র্যাটেজি',
                    titleEn: 'Digital Product Launch Strategy',
                    date: 'গতকাল, ২০ নভেম্বর',
                    dateEn: 'Yesterday, 20 Nov',
                    room: 'রুম ২০২ • ব্যাচ ০১',
                    roomEn: 'Room 202 • Batch 01',
                    status: 'সম্পন্ন',
                    statusEn: 'Completed',
                    isLive: false,
                    isDone: true,
                    attendance: '৩৮/৪০ (৯৫%)',
                    attendanceEn: '38/40 (95%)',
                    topics: ['প্রোডাক্ট ভ্যালু প্রপোজিশন', 'প্রি-লঞ্চ হাইপ ক্যাম্পেইন', 'অফার ক্রিয়েশন'],
                    topicsEn: ['Product Value Proposition', 'Pre-Launch Campaign', 'Offer Creation']
                  },
                  {
                    session: 'সেশন ১০',
                    sessionEn: 'Session 10',
                    title: 'কাস্টমার রিলেশনশিপ ম্যানেজমেন্ট (CRM)',
                    titleEn: 'Customer Relationship Management (CRM)',
                    date: '১৯ নভেম্বর ২০২৬',
                    dateEn: '19 Nov 2026',
                    room: 'রুম ২০২ • ব্যাচ ০১',
                    roomEn: 'Room 202 • Batch 01',
                    status: 'সম্পন্ন',
                    statusEn: 'Completed',
                    isLive: false,
                    isDone: true,
                    attendance: '৩৭/৪০ (৯২%)',
                    attendanceEn: '37/40 (92%)',
                    topics: ['CRM সফটওয়্যার ব্যবহার', 'লিড নার্চারিং পাইপলাইন', 'রিপিট কাস্টমার স্ট্র্যাটেজি'],
                    topicsEn: ['CRM Software Usage', 'Lead Nurturing Pipeline', 'Repeat Customer Strategy']
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-4 assdi-dash-card">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-800 font-bold rounded-full text-[10px] whitespace-nowrap">
                          {isEn ? item.sessionEn : item.session}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                          item.isLive
                            ? 'bg-rose-500 text-white animate-pulse'
                            : item.isDone
                            ? 'bg-slate-100 text-slate-600'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {isEn ? item.statusEn : item.status}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{isEn ? item.titleEn : item.title}</h3>
                      <p className="text-[11px] text-slate-500">{isEn ? `${item.dateEn} • ${item.roomEn}` : `${item.date} • ${item.room}`}</p>
                      <p className="text-[10px] font-bold text-slate-700">{isEn ? 'Attendance: ' : 'উপস্থিতি: '}{isEn ? item.attendanceEn : item.attendance}</p>

                      <div className="pt-2 border-t border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 mb-1">{isEn ? 'Topics:' : 'টপিকসমূহ:'}</p>
                        <ul className="space-y-1">
                          {(isEn ? item.topicsEn : item.topics).map((t, tidx) => (
                            <li key={tidx} className="text-[11px] text-slate-600 flex items-center space-x-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => showToast(isEn ? `Opening lecture notes for ${item.sessionEn}...` : `${item.session}-এর রিসোর্স ও লেকচার নোট খোলা হচ্ছে...`)}
                        className="flex-1 py-1.5 px-2 bg-slate-50 hover:bg-slate-100 text-slate-800 font-semibold rounded-xl border border-slate-200 text-center text-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                      >
                        {isEn ? 'Lecture Notes' : 'লেকচার নোট'}
                      </button>
                      <button
                        onClick={() => setShowQrModal(true)}
                        className="flex-1 py-1.5 px-2 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-center text-xs shadow-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                      >
                        {isEn ? 'QR Attendance' : 'QR হাজিরা'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 3: ব্যাচসমূহ (BATCHES)                               */}
          {/* ======================================================== */}
          {activeMenu === 'ব্যাচসমূহ' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">{isEn ? 'Assigned Batches' : 'নির্ধারিত ব্যাচসমূহ'}</h2>
                <p className="text-xs text-slate-500 font-medium">{isEn ? 'Active batches and progress under your supervision' : 'আপনার তত্ত্বাবধানে পরিচালিত সক্রিয় ব্যাচ ও অগ্রগতি'}</p>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 gap-6'}`}>
                {[
                  {
                    name: 'ব্যাচ ০১ (SBMC-2026-B1)',
                    nameEn: 'Batch 01 (SBMC-2026-B1)',
                    course: 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC)',
                    courseEn: 'Small Business Management Course (SBMC)',
                    totalStudents: 40,
                    activeAttendance: '৯২%',
                    activeAttendanceEn: '92%',
                    avgRating: '৪.২ / ৫',
                    avgRatingEn: '4.2 / 5',
                    schedule: 'শনি, সোম, বুধ • সকাল ১১:০০ - দুপুর ০১:০০',
                    scheduleEn: 'Sat, Mon, Wed • 11:00 AM - 01:00 PM',
                    room: 'রুম ২০২ (মেইন ক্যাম্পাস)',
                    roomEn: 'Room 202 (Main Campus)',
                    completedSessions: 12,
                    totalSessions: 30,
                  },
                  {
                    name: 'ব্যাচ ০২ (SBMC-2026-B2)',
                    nameEn: 'Batch 02 (SBMC-2026-B2)',
                    course: 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC)',
                    courseEn: 'Small Business Management Course (SBMC)',
                    totalStudents: 38,
                    activeAttendance: '৮৮%',
                    activeAttendanceEn: '88%',
                    avgRating: '৪.০ / ৫',
                    avgRatingEn: '4.0 / 5',
                    schedule: 'রবি, মঙ্গল, বৃহ • বিকাল ০৩:০০ - ০৫:০০',
                    scheduleEn: 'Sun, Tue, Thu • 03:00 PM - 05:00 PM',
                    room: 'রুম ১০২ (মেইন ক্যাম্পাস)',
                    roomEn: 'Room 102 (Main Campus)',
                    completedSessions: 8,
                    totalSessions: 30,
                  }
                ].map((b, idx) => (
                  <div key={idx} className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4 assdi-dash-card">
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px] whitespace-nowrap inline-block">
                          {isEn ? 'Active Batch' : 'সক্রিয় ব্যাচ'}
                        </span>
                        <h3 className="text-sm font-black text-slate-900 mt-1">{isEn ? b.nameEn : b.name}</h3>
                        <p className="text-xs text-slate-500">{isEn ? b.courseEn : b.course}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs text-slate-400 block font-medium">{isEn ? 'Students' : 'শিক্ষার্থী'}</span>
                        <span className="text-xl font-black text-emerald-700 whitespace-nowrap">
                          {isEn ? `${b.totalStudents} Students` : `${toBnDigits(b.totalStudents)} জন`}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-2 bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block">{isEn ? 'Avg Attendance' : 'গড় উপস্থিতি'}</span>
                        <span className="text-xs font-black text-slate-800">{isEn ? b.activeAttendanceEn : b.activeAttendance}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block">{isEn ? 'Avg Rating' : 'গড় ফিডব্যাক রেটিং'}</span>
                        <span className="text-xs font-black text-slate-800">{isEn ? b.avgRatingEn : b.avgRating}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block">{isEn ? 'Class Time' : 'ক্লাসের সময়'}</span>
                        <span className="text-[11px] font-semibold text-slate-700">{isEn ? b.scheduleEn : b.schedule}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block">{isEn ? 'Location' : 'স্থান'}</span>
                        <span className="text-[11px] font-semibold text-slate-700">{isEn ? b.roomEn : b.room}</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1 gap-2">
                        <span className="text-slate-600">
                          {isEn
                            ? `Course Progress: ${b.completedSessions} / ${b.totalSessions} Sessions`
                            : `কোর্স অগ্রগতি: ${toBnDigits(b.completedSessions)} / ${toBnDigits(b.totalSessions)} সেশন`}
                        </span>
                        <span className="font-bold text-emerald-700 whitespace-nowrap">
                          {isEn
                            ? `${Math.round((b.completedSessions / b.totalSessions) * 100)}% Done`
                            : `${toBnDigits(Math.round((b.completedSessions / b.totalSessions) * 100))}% সম্পন্ন`}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${(b.completedSessions / b.totalSessions) * 100}%` }}
                          className="h-full bg-[#13884D] rounded-full"
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setSelectedBatchFilter(idx === 0 ? 'ব্যাচ ০১' : 'ব্যাচ ০২');
                          setActiveMenu('শিক্ষার্থী');
                        }}
                        className="flex-1 py-2 px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-center text-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                      >
                        {isEn ? 'Student List' : 'শিক্ষার্থী তালিকা'}
                      </button>
                      <button
                        onClick={() => showToast(isEn ? `Generating report for ${b.nameEn}...` : `${b.name}-এর হাজিরা ও ফিডব্যাক রিপোর্ট তৈরি হচ্ছে...`)}
                        className="flex-1 py-2 px-2 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-center text-xs shadow-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                      >
                        {isEn ? 'Download Report' : 'রিপোর্ট ডাউনলোড'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 4: শিক্ষার্থী (STUDENTS)                             */}
          {/* ======================================================== */}
          {activeMenu === 'শিক্ষার্থী' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between gap-3`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Student Directory & Progress' : 'শিক্ষার্থী ডিরেক্টরি ও প্রগ্রেস'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'Individual attendance, comprehension ratings, and support status' : 'সকল শিক্ষার্থীর ব্যক্তিগত উপস্থিতি, বোধগম্যতা ও সহায়তার স্ট্যাটাস'}
                  </p>
                </div>
                <div className={`flex ${viewMode === 'mobile' ? 'flex-wrap w-full gap-2' : 'items-center space-x-2 w-full sm:w-auto'}`}>
                  <div className={`relative ${viewMode === 'mobile' ? 'flex-1 min-w-[140px]' : 'flex-1 sm:w-60'}`}>
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      placeholder={isEn ? "Search by name or roll..." : "নাম বা আইডি দিয়ে খুঁজুন..."}
                      className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:border-[#13884D] outline-none"
                    />
                  </div>
                  <select
                    value={selectedBatchFilter}
                    onChange={(e) => setSelectedBatchFilter(e.target.value)}
                    className="bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-xl font-semibold outline-none shrink-0"
                  >
                    <option value="সবগুলো">{isEn ? 'All Batches' : 'সকল ব্যাচ'}</option>
                    <option value="ব্যাচ ০১">{isEn ? 'Batch 01' : 'ব্যাচ ০১'}</option>
                    <option value="ব্যাচ ০২">{isEn ? 'Batch 02' : 'ব্যাচ ০২'}</option>
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                {viewMode === 'mobile' ? (
                  /* RESPONSIVE MOBILE STUDENT CARDS */
                  <div className="divide-y divide-slate-100">
                    {students
                      .filter((s) => selectedBatchFilter === 'সবগুলো' || s.batch === selectedBatchFilter)
                      .filter((s) => s.name.includes(studentSearch) || s.id.toLowerCase().includes(studentSearch.toLowerCase()))
                      .map((s, idx) => (
                        <div key={idx} className="p-3.5 space-y-2.5 hover:bg-slate-50/60 transition">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center space-x-2.5 min-w-0">
                              <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#13884D] font-bold flex items-center justify-center text-xs shrink-0">
                                {s.name.substring(0, 2)}
                              </div>
                              <div className="min-w-0">
                                <h4 className="font-bold text-slate-900 text-xs truncate">{s.name}</h4>
                                <p className="text-[11px] text-slate-500 font-medium truncate">{s.batch}</p>
                              </div>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] shrink-0 whitespace-nowrap ${
                              s.status === 'ঝুঁকিপূর্ণ'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {s.status === 'ঝুঁকিপূর্ণ' ? (isEn ? 'Needs Follow-up' : 'সহায়তা প্রয়োজন') : (isEn ? 'Active' : 'নিয়মিত')}
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-1.5 p-2 bg-slate-50 rounded-xl text-center text-xs border border-slate-100">
                            <div>
                              <span className="text-[9px] text-slate-400 font-semibold block">{isEn ? 'Roll ID' : 'রোল আইডি'}</span>
                              <span className="font-mono font-bold text-slate-800 text-[11px] whitespace-nowrap">{s.id}</span>
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-400 font-semibold block">{isEn ? 'Attendance' : 'উপস্থিতি'}</span>
                              <span className="font-bold text-slate-900 text-[11px]">{s.attendance}</span>
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-400 font-semibold block">{isEn ? 'Rating' : 'রেটিং'}</span>
                              <span className={`font-bold text-[11px] ${Number(s.rating) < 3.0 ? 'text-rose-600' : 'text-emerald-700'}`}>
                                {isEn ? `${s.rating} / 5.0` : `${toBnDigits(s.rating)} / ৫.০`}
                              </span>
                            </div>
                          </div>

                          <div className="pt-0.5">
                            <button
                              onClick={() => showToast(isEn ? `Loaded profile for ${s.name} (${s.id})` : `${s.name} (${s.id})-এর বিস্তারিত তথ্য লোড হয়েছে!`)}
                              className="w-full py-1.5 bg-slate-100 hover:bg-[#13884D] hover:text-white text-slate-700 rounded-xl font-bold text-xs text-center cursor-pointer assdi-pill-btn"
                            >
                              {isEn ? 'View Profile' : 'বিস্তারিত প্রোফাইল'}
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 text-[11px] font-bold">
                        <tr>
                          <th className="py-3 px-4">{isEn ? 'Roll / ID' : 'রোল / আইডি'}</th>
                          <th className="py-3 px-4">{isEn ? 'Student Name' : 'শিক্ষার্থীর নাম'}</th>
                          <th className="py-3 px-4">{isEn ? 'Batch' : 'ব্যাচ'}</th>
                          <th className="py-3 px-4">{isEn ? 'Attendance' : 'উপস্থিতি হার'}</th>
                          <th className="py-3 px-4">{isEn ? 'Comprehension Rating' : 'গড় রেটিং'}</th>
                          <th className="py-3 px-4">{isEn ? 'Help Queue' : 'হেল্প কিউ'}</th>
                          <th className="py-3 px-4">{isEn ? 'Status' : 'স্ট্যাটাস'}</th>
                          <th className="py-3 px-4 text-right">{isEn ? 'Actions' : 'অ্যাকশন'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {students
                          .filter((s) => selectedBatchFilter === 'সবগুলো' || s.batch === selectedBatchFilter)
                          .filter((s) => s.name.includes(studentSearch) || s.id.toLowerCase().includes(studentSearch.toLowerCase()))
                          .map((s, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/70 transition">
                              <td className="py-3 px-4 font-mono font-bold text-slate-700">{s.id}</td>
                              <td className="py-3 px-4">
                                <div className="flex items-center space-x-2">
                                  <div className="w-7 h-7 rounded-full bg-[#13884D] text-white font-bold flex items-center justify-center text-[10px]">
                                    {s.name.substring(0, 2)}
                                  </div>
                                  <span className="font-bold text-slate-900">{s.name}</span>
                                </div>
                              </td>
                              <td className="py-3 px-4 text-slate-600">{s.batch}</td>
                              <td className="py-3 px-4 font-semibold text-slate-800">{s.attendance}</td>
                              <td className={`py-3 px-4 font-bold ${Number(s.rating) < 3.0 ? 'text-rose-600' : 'text-emerald-700'}`}>
                                {isEn ? `${s.rating} / 5.0` : `${toBnDigits(s.rating)} / ৫.০`}
                              </td>
                              <td className="py-3 px-4 font-bold text-slate-700">
                                {isEn ? `${s.helpCount} Tickets` : `${toBnDigits(s.helpCount)} টি`}
                              </td>
                              <td className="py-3 px-4">
                                <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] whitespace-nowrap ${
                                  s.status === 'ঝুঁকিপূর্ণ'
                                    ? 'bg-rose-100 text-rose-700'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}>
                                  {s.status === 'ঝুঁকিপূর্ণ' ? (isEn ? 'Needs Follow-up' : 'সহায়তা প্রয়োজন') : (isEn ? 'Active' : 'নিয়মিত')}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <button
                                  onClick={() => showToast(isEn ? `Loaded profile for ${s.name} (${s.id})` : `${s.name} (${s.id})-এর বিস্তারিত তথ্য লোড হয়েছে!`)}
                                  className="px-2.5 py-1 bg-slate-100 hover:bg-[#13884D] hover:text-white rounded-lg font-bold text-[11px] whitespace-nowrap cursor-pointer assdi-pill-btn"
                                >
                                  {isEn ? 'Profile' : 'প্রোফাইল'}
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 5: হাজিরা (ATTENDANCE)                              */}
          {/* ======================================================== */}
          {activeMenu === 'হাজিরা' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between gap-3`}>
                <div className="min-w-0">
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Classroom Attendance & Live QR' : 'ক্লাসরুম হাজিরা ও লাইভ QR ব্যবস্থাপনা'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? "Today's Session 12 • Facebook Ads • Batch 01" : 'আজকের সেশন ১২ • ফেসবুক অ্যাডস • ব্যাচ ০১'}
                  </p>
                </div>
                <div className={`flex flex-wrap items-center gap-2 ${viewMode === 'mobile' ? 'w-full' : 'w-full sm:w-auto'}`}>
                  <button
                    onClick={() => setShowQrModal(true)}
                    className={`px-3.5 py-2 bg-[#13884D] text-white font-bold rounded-xl shadow-xs hover:bg-[#0F7642] flex items-center justify-center space-x-1.5 cursor-pointer text-xs sm:text-sm whitespace-nowrap assdi-pill-btn ${viewMode === 'mobile' ? 'flex-1' : 'flex-1 sm:flex-initial'}`}
                  >
                    <QrCode className="w-4 h-4 shrink-0" />
                    <span>{isEn ? 'Launch Live QR' : 'লাইভ QR স্ক্রিন চালু'}</span>
                  </button>
                  <button
                    onClick={() => showToast(isEn ? 'Attendance saved to database!' : 'হাজিরা তালিকা ডেটাবেজে সংরক্ষিত হয়েছে!')}
                    className={`px-3.5 py-2 bg-[#13884D] text-white font-bold rounded-xl shadow-sm hover:bg-[#0F7642] flex items-center justify-center space-x-1.5 text-xs sm:text-sm whitespace-nowrap cursor-pointer assdi-pill-btn ${viewMode === 'mobile' ? 'flex-1' : 'flex-1 sm:flex-initial'}`}
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{isEn ? 'Save Attendance' : 'হাজিরা সংরক্ষণ'}</span>
                  </button>
                </div>
              </div>

              {/* Attendance Summary */}
              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-2 gap-2.5' : 'grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4'}`}>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 text-center assdi-dash-card">
                  <span className="text-[10px] sm:text-[11px] text-slate-400 block font-bold truncate">{isEn ? 'Total Enrolled' : 'মোট নিবন্ধিত'}</span>
                  <span className="text-lg sm:text-xl font-black font-numeric tabular-nums text-slate-900">
                    {isEn ? `${students.length} Students` : `${toBnDigits(students.length)} জন`}
                  </span>
                </div>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-emerald-200 text-center assdi-dash-card">
                  <span className="text-[10px] sm:text-[11px] text-emerald-600 block font-bold truncate">{isEn ? 'Present' : 'উপস্থিত'}</span>
                  <span className="text-lg sm:text-xl font-black font-numeric tabular-nums text-emerald-700">
                    {isEn ? `${students.filter(s => s.present).length} Students` : `${toBnDigits(students.filter(s => s.present).length)} জন`}
                  </span>
                </div>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-rose-200 text-center assdi-dash-card">
                  <span className="text-[10px] sm:text-[11px] text-rose-600 block font-bold truncate">{isEn ? 'Absent' : 'অনুপস্থিত'}</span>
                  <span className="text-lg sm:text-xl font-black font-numeric tabular-nums text-rose-600">
                    {isEn ? `${students.filter(s => !s.present).length} Students` : `${toBnDigits(students.filter(s => !s.present).length)} জন`}
                  </span>
                </div>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 text-center assdi-dash-card">
                  <span className="text-[10px] sm:text-[11px] text-slate-400 block font-bold truncate">{isEn ? 'Attendance Rate' : 'উপস্থিতির হার'}</span>
                  <span className="text-lg sm:text-xl font-black font-numeric tabular-nums text-emerald-700">
                    {isEn
                      ? `${Math.round((students.filter(s => s.present).length / students.length) * 100)}%`
                      : `${toBnDigits(Math.round((students.filter(s => s.present).length / students.length) * 100))}%`}
                  </span>
                </div>
              </div>

              {/* Attendance Table / Mobile Stream */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden assdi-dash-card">
                <div className="p-3.5 sm:p-4 border-b border-slate-100 flex flex-wrap justify-between items-center gap-1.5">
                  <h3 className="font-bold text-slate-900 text-xs">
                    {isEn ? 'Attendance Register (Click to toggle)' : 'শিক্ষার্থী উপস্থিতি রেজিস্টার (ক্লিক করে পরিবর্তন করুন)'}
                  </h3>
                  <span className="text-[10px] sm:text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full font-semibold whitespace-nowrap">
                    {isEn ? 'Real-time QR Sync Active' : 'রিয়েল-টাইম QR সিঙ্ক সক্রিয়'}
                  </span>
                </div>

                {viewMode === 'mobile' ? (
                  /* RESPONSIVE MOBILE ATTENDANCE CARDS */
                  <div className="divide-y divide-slate-100">
                    {students.map((s, idx) => (
                      <div key={idx} className="p-3.5 flex items-center justify-between hover:bg-slate-50/60 transition gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono text-[11px] font-bold text-slate-600 shrink-0">{s.id}</span>
                            <h4 className="font-bold text-slate-900 text-xs truncate">{s.name}</h4>
                          </div>
                          <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                            {s.batch} • {s.present ? (isEn ? '11:03 AM (QR Scan)' : 'সকাল ১১:০৩ (QR স্ক্যান)') : (isEn ? 'Absent' : 'অনুপস্থিত')}
                          </p>
                        </div>
                        <button
                          onClick={() => toggleAttendance(s.id)}
                          className={`px-3 py-1.5 rounded-full font-bold text-xs shrink-0 whitespace-nowrap cursor-pointer assdi-pill-btn ${
                            s.present
                              ? 'bg-emerald-500 text-white shadow-xs hover:bg-emerald-600'
                              : 'bg-rose-500 text-white shadow-xs hover:bg-rose-600'
                          }`}
                        >
                          {s.present ? (isEn ? 'Present' : 'উপস্থিত') : (isEn ? 'Absent' : 'অনুপস্থিত')}
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 text-[11px] font-bold">
                        <tr>
                          <th className="py-3 px-4">{isEn ? 'ID' : 'আইডি'}</th>
                          <th className="py-3 px-4">{isEn ? 'Student Name' : 'শিক্ষার্থীর নাম'}</th>
                          <th className="py-3 px-4">{isEn ? 'Batch' : 'ব্যাচ'}</th>
                          <th className="py-3 px-4">{isEn ? 'Scan Time' : 'স্ক্যান সময়'}</th>
                          <th className="py-3 px-4">{isEn ? 'Method' : 'পদ্ধতি'}</th>
                          <th className="py-3 px-4 text-center">{isEn ? 'Attendance Status' : 'হাজিরা স্ট্যাটাস'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {students.map((s, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70 transition">
                            <td className="py-3 px-4 font-mono font-bold text-slate-700">{s.id}</td>
                            <td className="py-3 px-4 font-bold text-slate-900">{s.name}</td>
                            <td className="py-3 px-4 text-slate-600">{s.batch}</td>
                            <td className="py-3 px-4 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                              {s.present ? (isEn ? '11:03 AM' : 'সকাল ১১:০৩') : '—'}
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-semibold text-slate-600 whitespace-nowrap">
                                {s.present ? (isEn ? 'QR Verified' : 'QR স্ক্যান') : (isEn ? 'Manual' : 'ম্যানুয়াল')}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <button
                                onClick={() => toggleAttendance(s.id)}
                                className={`px-3 py-1 rounded-full font-bold text-xs whitespace-nowrap cursor-pointer assdi-pill-btn ${
                                  s.present
                                    ? 'bg-emerald-500 text-white shadow-xs hover:bg-emerald-600'
                                    : 'bg-rose-500 text-white shadow-xs hover:bg-rose-600'
                                }`}
                              >
                                {s.present ? (isEn ? 'Present' : 'উপস্থিত') : (isEn ? 'Absent' : 'অনুপস্থিত')}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 6: ফিডব্যাক (FEEDBACK)                              */}
          {/* ======================================================== */}
          {activeMenu === 'ফিডব্যাক' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Student Feedback & Comprehension Analytics' : 'শিক্ষার্থী ফিডব্যাক ও বোধগম্যতা অ্যানালিটিক্স'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'Detailed breakdown of how well students understood each session topic' : 'প্রতিটি ক্লাসের বিষয়বস্তু শিক্ষার্থীরা কতটুকু বুঝতে পারছে তার বিস্তারিত ডেটা'}
                </p>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 lg:grid-cols-3 gap-6'}`}>
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-4 assdi-dash-card">
                  <h3 className="font-bold text-xs text-slate-900">
                    {isEn ? 'Overall Rating Distribution' : 'সামগ্রিক রেটিং বিভাজন'}
                  </h3>
                  <div className="text-center py-3 bg-emerald-50 rounded-xl border border-emerald-100">
                    <span className="text-3xl font-black font-numeric tabular-nums text-[#13884D]">
                      {isEn ? '4.1' : '৪.১'}
                    </span>
                    <span className="text-slate-400 text-sm font-bold">
                      {isEn ? ' / 5.0' : ' / ৫.০'}
                    </span>
                    <p className="text-[11px] text-emerald-800 font-semibold mt-1">
                      {isEn ? 'Avg Comprehension Rate: 82%' : 'গড় বোধগম্যতা হার: ৮২%'}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    {[
                      { starBn: '৫ স্টার (সম্পূর্ণ বুঝেছি)', starEn: '5 Stars (Fully Understood)', count: 15, pctNum: 47 },
                      { starBn: '৪ স্টার (ভালো বুঝেছি)', starEn: '4 Stars (Well Understood)', count: 10, pctNum: 31 },
                      { starBn: '৩ স্টার (মোটামুটি)', starEn: '3 Stars (Moderate)', count: 4, pctNum: 12 },
                      { starBn: '১-২ স্টার (সহায়তা দরকার)', starEn: '1-2 Stars (Needs Help)', count: 3, pctNum: 9, alert: true },
                    ].map((row, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between items-center gap-2 text-xs font-semibold mb-1">
                          <span className={row.alert ? 'text-rose-600 font-bold' : 'text-slate-700'}>
                            {isEn ? row.starEn : row.starBn}
                          </span>
                          <span className="font-bold text-slate-800 whitespace-nowrap shrink-0 font-numeric tabular-nums">
                            {isEn
                              ? `${row.count} (${row.pctNum}%)`
                              : `${toBnDigits(row.count)} জন (${toBnDigits(row.pctNum)}%)`}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${row.pctNum}%` }}
                            className={`h-full rounded-full ${row.alert ? 'bg-rose-500' : 'bg-[#13884D]'}`}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-2'} bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-4 assdi-dash-card`}>
                  <h3 className="font-bold text-xs text-slate-900">
                    {isEn ? 'Recent Student Comments & Reviews' : 'শিক্ষার্থীদের সাম্প্রতিক মতামত ও মন্তব্য'}
                  </h3>
                  <div className="space-y-3">
                    {[
                      {
                        name: 'আব্দুল্লাহ আল মামুন',
                        nameEn: 'Abdullah Al Mamun',
                        time: 'আজ সকাল ১১:৪০',
                        timeEn: 'Today 11:40 AM',
                        rating: 2,
                        comment: 'ফেসবুক পিক্সেল কোড ওয়েবসাইটের হেডারে বসানোর প্র্যাকটিক্যাল অংশটা আরেকবার দেখালে খুব ভালো হতো।',
                        commentEn: 'It would help to review the practical part of placing the Facebook Pixel code in the website header.',
                        tag: 'সহায়তা প্রয়োজন',
                        tagEn: 'Needs Help',
                        positive: false,
                      },
                      {
                        name: 'রাহাত হাসান',
                        nameEn: 'Rahat Hasan',
                        time: 'আজ সকাল ১১:৩৫',
                        timeEn: 'Today 11:35 AM',
                        rating: 5,
                        comment: 'আলহামদুলিল্লাহ, ফেসবুক ক্যাম্পেইনের অডিয়েন্স রিসার্চ কনসেপ্টটি খুবই দারুণ ও পরিষ্কারভাবে বুঝেছি।',
                        commentEn: 'Alhamdulillah, the audience research concept for Facebook campaigns was explained clearly.',
                        tag: 'পজিটিভ',
                        tagEn: 'Positive',
                        positive: true,
                      },
                      {
                        name: 'নাঈম হোসেন',
                        nameEn: 'Nayeem Hossain',
                        time: 'আজ সকাল ১১:৩৩',
                        timeEn: 'Today 11:33 AM',
                        rating: 2,
                        comment: 'বাজেট অপটিমাইজেশন হিসাবটি আরেকটু বিস্তারিত বোঝানো প্রয়োজন।',
                        commentEn: 'Need a more detailed explanation on budget optimization calculations.',
                        tag: 'সহায়তা প্রয়োজন',
                        tagEn: 'Needs Help',
                        positive: false,
                      },
                      {
                        name: 'মাহমুদুল হক',
                        nameEn: 'Mahmudul Haque',
                        time: 'আজ সকাল ১১:৩০',
                        timeEn: 'Today 11:30 AM',
                        rating: 5,
                        comment: 'ক্লাসের স্লাইড এবং লাইভ প্রজেক্টের ডেমো চমৎকার ছিল। জাযাকুমুল্লাহু খাইরান।',
                        commentEn: 'Class slides and the live project demo were great. Jazakumullahu Khairan.',
                        tag: 'পজিটিভ',
                        tagEn: 'Positive',
                        positive: true,
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                            <span className="font-bold text-slate-900 text-xs">{isEn ? item.nameEn : item.name}</span>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap">• {isEn ? item.timeEn : item.time}</span>
                          </div>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap shrink-0 ${
                            item.positive
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-700'
                          }`}>
                            {isEn ? item.tagEn : item.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-700 leading-snug">&quot;{isEn ? item.commentEn : item.comment}&quot;</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 7: হেল্প রিকোয়েস্ট (HELP REQUESTS)                   */}
          {/* ======================================================== */}
          {activeMenu === 'হেল্প রিকোয়েস্ট' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between gap-3`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Student Help Request Board' : 'শিক্ষার্থী হেল্প রিকোয়েস্ট বোর্ড'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'Direct assistance requests from students struggling with class topics' : 'ক্লাসের টপিক বুঝতে সমস্যা হওয়া শিক্ষার্থীদের সরাসরি সহায়তার অনুরোধ'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full font-bold text-xs whitespace-nowrap">
                    {isEn
                      ? `Pending: ${helpTickets.filter(t => t.status === 'Pending').length}`
                      : `পেন্ডিং: ${toBnDigits(helpTickets.filter(t => t.status === 'Pending').length)}টি`}
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-bold text-xs whitespace-nowrap">
                    {isEn
                      ? `In Progress: ${helpTickets.filter(t => t.status === 'In Progress').length}`
                      : `চলমান: ${toBnDigits(helpTickets.filter(t => t.status === 'In Progress').length)}টি`}
                  </span>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs whitespace-nowrap">
                    {isEn
                      ? `Resolved: ${helpTickets.filter(t => t.status === 'সমাধানকৃত').length}`
                      : `সমাধানকৃত: ${toBnDigits(helpTickets.filter(t => t.status === 'সমাধানকৃত').length)}টি`}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {helpTickets.map((t) => {
                  const statusLabel = isEn
                    ? (t.status === 'সমাধানকৃত' ? 'Resolved' : t.status)
                    : (t.status === 'Pending' ? 'পেন্ডিং' : t.status === 'In Progress' ? 'চলমান' : 'সমাধানকৃত');
                  return (
                  <div
                    key={t.id}
                    className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3 assdi-dash-card"
                  >
                    <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-center'} justify-between gap-2`}>
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-[#13884D] text-white font-bold flex items-center justify-center text-xs shrink-0">
                          {t.student.substring(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h4 className="font-bold text-slate-900 text-sm">{isEn ? t.studentEn : t.student}</h4>
                            <span className="font-mono text-xs text-slate-400">({t.idCode})</span>
                            <span className="px-2 py-0.5 bg-rose-50 text-rose-600 rounded-full text-[10px] font-bold whitespace-nowrap">
                              {isEn ? `Rating ${t.ratingEn}` : `রেটিং ${t.rating}`}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400">
                            {isEn ? `${t.sessionEn} • ${t.timeEn}` : `${t.session} • ${t.time}`}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full font-bold text-xs whitespace-nowrap shrink-0 ${
                          t.status === 'সমাধানকৃত'
                            ? 'bg-emerald-100 text-emerald-800'
                            : t.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-xs text-slate-800 font-medium leading-relaxed">
                        &quot;{isEn ? t.messageEn : t.message}&quot;
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                      <div className="flex items-center space-x-2 text-slate-500 text-xs">
                        <span className="font-semibold">{isEn ? 'Action:' : 'অ্যাকশন:'}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {t.status === 'Pending' && (
                          <button
                            onClick={() => updateTicketStatus(t.id, 'In Progress')}
                            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                          >
                            {isEn ? 'Start Support' : 'সহায়তা শুরু করুন'}
                          </button>
                        )}
                        {t.status === 'In Progress' && (
                          <button
                            onClick={() => updateTicketStatus(t.id, 'সমাধানকৃত')}
                            className="px-3.5 py-1.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-xs shadow-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                          >
                            {isEn ? 'Mark Resolved' : 'সমাধান হিসেবে চিহ্নিত করুন'}
                          </button>
                        )}
                        {t.status === 'সমাধানকৃত' && (
                          <button
                            onClick={() => updateTicketStatus(t.id, 'Pending')}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                          >
                            {isEn ? 'Reopen Ticket' : 'পুনরায় রি-ওপেন করুন'}
                          </button>
                        )}
                        <button
                          onClick={() => showToast(isEn ? `Opening message window with ${t.studentEn}...` : `${t.student}-এর সাথে মেসেজ উইন্ডো খোলা হচ্ছে...`)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                        >
                          {isEn ? 'Send Message' : 'মেসেজ পাঠান'}
                        </button>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 8: রিপোর্ট (REPORTS)                                 */}
          {/* ======================================================== */}
          {activeMenu === 'রিপোর্ট' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Academic Report Generation & Download' : 'একাডেমিক রিপোর্ট জেনারেশন ও ডাউনলোড'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'Batch attendance, student feedback, and syllabus tracking reports' : 'ব্যাচের উপস্থিতি, শিক্ষার্থীদের ফিডব্যাক এবং সিলেবাস ট্র্যাকিং রিপোর্ট'}
                </p>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'}`}>
                {[
                  {
                    title: 'সাপ্তাহিক উপস্থিতি রিপোর্ট',
                    titleEn: 'Weekly Attendance Report',
                    desc: 'ব্যাচ ০১ ও ০২-এর সকল সেশনের বিস্তারিত শিক্ষার্থী উপস্থিতি শিট',
                    descEn: 'Detailed attendance sheet for all sessions of Batch 01 & 02',
                    format: 'Excel / CSV',
                    lastGenerated: 'আজ সকাল ১০:০০',
                    lastGeneratedEn: 'Today 10:00 AM'
                  },
                  {
                    title: 'ফিডব্যাক ও বোধগম্যতা রিপোর্ট',
                    titleEn: 'Feedback & Comprehension Report',
                    desc: 'প্রতিটি সেশনের টপিক অনুযায়ী শিক্ষার্থীদের গড় স্টার রেটিং ও মন্তব্য',
                    descEn: 'Average star ratings and comments per session topic',
                    format: 'PDF ডকুমেন্ট',
                    formatEn: 'PDF Document',
                    lastGenerated: 'গতকাল রাত ০৯:০০',
                    lastGeneratedEn: 'Yesterday 09:00 PM'
                  },
                  {
                    title: 'ঝুঁকিপূর্ণ শিক্ষার্থী তালিকা',
                    titleEn: 'At-Risk Student List',
                    desc: 'যাদের বোধগম্যতা রেটিং ৩.০-এর নিচে এবং অতিরিক্ত ওয়ান-টু-ওয়ান সহায়তা প্রয়োজন',
                    descEn: 'Students with comprehension rating below 3.0 needing 1-to-1 support',
                    format: 'PDF / Excel',
                    lastGenerated: 'আজ সকাল ১১:৪৫',
                    lastGeneratedEn: 'Today 11:45 AM'
                  },
                  {
                    title: 'সিলেবাস ও সেশন কভারেজ শিট',
                    titleEn: 'Syllabus & Session Coverage Sheet',
                    desc: 'নির্ধারিত ৩০টি সেশনের মধ্যে সম্পন্ন হওয়া ক্লাসের বিস্তারিত বিবরণ',
                    descEn: 'Breakdown of completed classes out of 30 scheduled sessions',
                    format: 'PDF ডকুমেন্ট',
                    formatEn: 'PDF Document',
                    lastGenerated: '২০ নভেম্বর ২০২৬',
                    lastGeneratedEn: '20 Nov 2026'
                  },
                  {
                    title: 'হেল্প রিকোয়েস্ট রেজোলিউশন রিপোর্ট',
                    titleEn: 'Help Request Resolution Report',
                    desc: 'পেন্ডিং, চলমান এবং সমাধানকৃত সহায়তা টিকিটের অগ্রগতি বিবরণ',
                    descEn: 'Progress summary of pending, active, and resolved support tickets',
                    format: 'Excel ফাইল',
                    formatEn: 'Excel File',
                    lastGenerated: 'আজ দুপুর ১২:০০',
                    lastGeneratedEn: 'Today 12:00 PM'
                  }
                ].map((r, idx) => (
                  <div key={idx} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-4 assdi-dash-card">
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                        <FileSpreadsheet className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm">{isEn ? r.titleEn : r.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{isEn ? r.descEn : r.desc}</p>
                      <div className="pt-2 text-[10px] text-slate-400">
                        {isEn ? 'Format: ' : 'ফরম্যাট: '}<strong className="text-slate-700">{isEn && r.formatEn ? r.formatEn : r.format}</strong> • {isEn ? 'Last Generated: ' : 'শেষ জেনারেট: '}{isEn ? r.lastGeneratedEn : r.lastGenerated}
                      </div>
                    </div>

                    <button
                      onClick={() => showToast(isEn ? `"${r.titleEn}" downloaded successfully!` : `"${r.title}" সফলভাবে ডাউনলোড সম্পন্ন হয়েছে!`)}
                      className="w-full py-2 px-3 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-xs flex items-center justify-center space-x-2 text-xs sm:text-sm whitespace-nowrap cursor-pointer assdi-pill-btn"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>{isEn ? 'Download Report' : 'রিপোর্ট ডাউনলোড করুন'}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 9: সেটিংস (SETTINGS)                                */}
          {/* ======================================================== */}
          {activeMenu === 'সেটিংস' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Profile & Account Settings' : 'প্রোফাইল ও অ্যাকাউন্ট সেটিংস'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'Instructor details, notifications, and security configuration' : 'শিক্ষক তথ্য, বিজ্ঞপ্তি এবং সিকিউরিটি কনফিগারেশন'}
                </p>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 lg:grid-cols-3 gap-6'}`}>
                <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4 text-center assdi-dash-card">
                  <div className="w-20 h-20 rounded-full bg-[#13884D] text-white text-2xl font-bold flex items-center justify-center mx-auto shadow-md">
                    {isEn ? 'MR' : 'মি'}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-base">
                      {isEn ? 'Md. Mizanur Rahman' : 'মুহাম্মদ মিজানুর রহমান'}
                    </h3>
                    <p className="text-xs text-emerald-700 font-bold">
                      {isEn ? 'Senior Instructor (SBMC)' : 'সিনিয়র ইন্সট্রাক্টর (SBMC)'}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {isEn ? 'ID: T-204 • As-Sunnah Institute' : 'আইডি: T-204 • আস-সুন্নাহ ইনস্টিটিউট'}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl text-left space-y-1.5 text-xs">
                    <div className="flex items-center text-slate-600">
                      <Mail className="w-3.5 h-3.5 mr-2 text-slate-400 shrink-0" />
                      <span className="truncate">mizanur@assdi.org</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <Phone className="w-3.5 h-3.5 mr-2 text-slate-400 shrink-0" />
                      <span>{isEn ? '+880 1712-345678' : '+৮৮০ ১৭১২-৩৪৫৬৭৮'}</span>
                    </div>
                  </div>
                </div>

                <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-2'} bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-5 assdi-dash-card`}>
                  <h3 className="font-bold text-sm text-slate-900 border-b border-slate-100 pb-2">
                    {isEn ? 'General Settings & Notifications' : 'সাধারণ সেটিংস ও নোটিফিকেশন'}
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="min-w-0">
                        <p className="font-bold text-slate-800 text-xs">
                          {isEn ? 'Urgent Help Request Alerts' : 'জরুরি হেল্প রিকোয়েস্ট নোটিফিকেশন'}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {isEn ? 'Notify immediately when a student submits rating below 2' : 'কোনো শিক্ষার্থী ২-এর কম রেটিং দিলে সাথে সাথে সতর্কবার্তা পাঠান'}
                        </p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#13884D] shrink-0" />
                    </div>

                    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="min-w-0">
                        <p className="font-bold text-slate-800 text-xs">
                          {isEn ? 'Daily Attendance Email Summary' : 'দৈনিক উপস্থিতি রিপোর্ট ইমেইল'}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {isEn ? 'Automatically send attendance summary after each class' : 'প্রতিটি ক্লাস শেষে স্বয়ংক্রিয়ভাবে হাজিরা সামারি ইমেইলে প্রেরণ'}
                        </p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#13884D] shrink-0" />
                    </div>

                    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="min-w-0">
                        <p className="font-bold text-slate-800 text-xs">
                          {isEn ? 'QR Code Auto-Refresh' : 'QR কোড অটো-ঘূর্ণন'}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {isEn ? 'Rotate QR code every 20 seconds to prevent proxy attendance' : 'প্রক্সি হাজিরা রুখতে প্রতি ২০ সেকেন্ড পর পর কিউআর কোড রিফ্রেশ করুন'}
                        </p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#13884D] shrink-0" />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => showToast(isEn ? 'Settings saved successfully!' : 'সেটিংস সফলভাবে সংরক্ষিত হয়েছে!')}
                      className="px-5 py-2 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-xs text-xs sm:text-sm whitespace-nowrap cursor-pointer assdi-pill-btn"
                    >
                      {isEn ? 'Save Changes' : 'পরিবর্তন সংরক্ষণ করুন'}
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
                    setActiveMenu(item.id);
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
  </div>

  {/* ======================================================== */}
  {/* 4. LIVE QR PROJECTOR MODAL (ANTI-PROXY & GEOFENCE GUARD)   */}
  {/* ======================================================== */}
  {showQrModal && (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className={`bg-white rounded-3xl ${isQrFullscreen ? 'w-full h-full max-h-screen p-5 sm:p-8 flex flex-col justify-between overflow-y-auto' : 'max-w-lg w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6'} space-y-3.5 shadow-2xl border border-slate-100 text-center relative animate-in fade-in zoom-in duration-200 transition-all`}>
        {/* Top Controls: Fullscreen & Close */}
        <div className="absolute top-4 right-4 flex items-center space-x-1.5 z-20">
          <button
            type="button"
            onClick={() => setIsQrFullscreen(!isQrFullscreen)}
            title={isQrFullscreen ? "Exit Fullscreen" : "Enter Projector Fullscreen"}
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition cursor-pointer"
          >
            {isQrFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowQrModal(false);
              setIsQrFullscreen(false);
            }}
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Header with Anti-Proxy Live Badge */}
        <div className="space-y-1 text-center pr-14 sm:pr-0">
          <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 bg-rose-50 text-rose-700 border border-rose-200/80 rounded-full text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></span>
            <span>{isEn ? 'LIVE CLASSROOM PROJECTOR • ANTI-PROXY GUARD' : 'লাইভ ক্লাসরুম প্রজেকশন • অ্যান্টি-প্রক্সি গার্ড সক্রিয়'}</span>
          </div>
          <h3 className={`${isQrFullscreen ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'} font-bold text-slate-900 tracking-tight`}>
            {isEn ? 'Session 12: Facebook Ads Campaign & Audience Strategy' : 'সেশন ১২: ফেসবুক অ্যাডস ক্যাম্পেইন ও টার্গেটিং'}
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
            {isEn
              ? 'Instruct students to scan with their ASSDI Mobile App within the classroom'
              : 'শিক্ষার্থীদের ক্লাসরুমের ভেতর থেকে আস-সুন্নাহ মোবাইল অ্যাপ দিয়ে কিউআর স্ক্যান করতে বলুন'}
          </p>

          {/* 4 Security Pillars Badges */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-0.5">
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-[10px] sm:text-[11px] font-semibold">
              <MapPin className="w-3 h-3 text-emerald-700" />
              <span>{isEn ? 'Campus Geofence: 100m' : 'ক্যাম্পাস জিওফেন্স: ১০০মি লক'}</span>
            </span>
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-sky-50 text-sky-800 border border-sky-200 rounded-lg text-[10px] sm:text-[11px] font-semibold">
              <Wifi className="w-3 h-3 text-sky-700" />
              <span>ASSDI-Campus-5G WiFi</span>
            </span>
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-purple-50 text-purple-800 border border-purple-200 rounded-lg text-[10px] sm:text-[11px] font-semibold">
              <Smartphone className="w-3 h-3 text-purple-700" />
              <span>{isEn ? '1 Device = 1 Attendance' : '১ ডিভাইস = ১ হাজিরা'}</span>
            </span>
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-amber-50 text-amber-900 border border-amber-200 rounded-lg text-[10px] sm:text-[11px] font-semibold">
              <Clock className="w-3 h-3 text-amber-700" />
              <span>{isEn ? '20s Dynamic TOTP' : '২০সে. ডায়নামিক রোটেশন'}</span>
            </span>
          </div>
        </div>

        {/* QR Code Presentation Box with Dynamic Laser Scanner Animation */}
        <div className="p-3.5 sm:p-4 bg-slate-50 rounded-2xl border border-slate-200 inline-block mx-auto relative shadow-2xs max-w-xs sm:max-w-sm w-full">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto bg-white p-3 rounded-2xl shadow-xs border border-slate-200 flex flex-col items-center justify-center overflow-hidden">
            {/* Pure Professional Black QR Code */}
            <ProfessionalQrCode className="w-full h-full" />

            {/* Sweeping Laser Scanner Beam */}
            <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#13884D] to-transparent shadow-[0_0_8px_#13884D] animate-bounce pointer-events-none"></div>
          </div>

          {/* Dynamic Countdown Bar */}
          <div className="mt-2.5 space-y-1">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 px-1">
              <span className="flex items-center space-x-1 text-slate-600">
                <RefreshCw className="w-3.5 h-3.5 text-emerald-700 animate-spin" />
                <span>{isEn ? 'Code expires in:' : 'কোড পরিবর্তন হবে:'}</span>
              </span>
              <span className="text-emerald-900 font-mono font-bold text-xs sm:text-sm tabular-nums">
                {isEn ? `${qrCountdown} sec` : `${toBnDigits(qrCountdown)} সেকেন্ডে`}
              </span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                style={{ width: `${(qrCountdown / 20) * 100}%` }}
                className="h-full bg-[#13884D] rounded-full transition-all duration-1000 ease-linear"
              ></div>
            </div>
          </div>
        </div>

        {/* Dynamic Classroom PIN for Remote Proxy Defense */}
        <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-2.5 sm:p-3 text-center space-y-1 max-w-md mx-auto shadow-2xs">
          <div className="flex items-center justify-center space-x-2 text-xs sm:text-sm font-semibold text-amber-950">
            <KeyRound className="w-4 h-4 text-amber-700" />
            <span>{isEn ? 'Classroom Dynamic Security PIN:' : 'ক্লাসরুম ডায়নামিক সিকিউরিটি পিন:'}</span>
            <span className="px-3 py-0.5 bg-amber-300 text-slate-900 rounded-lg font-mono text-base font-bold tracking-widest shadow-xs">
              {qrPin}
            </span>
          </div>
          <p className="text-[10px] sm:text-[11px] text-amber-900 font-medium flex items-center justify-center space-x-1">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-700 shrink-0 inline mr-1" />
            <span>
              {isEn
                ? 'Anti-screenshot defense: QR and PIN rotate synchronously every 20 seconds. Remote photos sent to others expire immediately.'
                : 'দূরবর্তী স্ক্রিনশট শেয়ারিং প্রতিরোধে প্রতি ২০ সেকেন্ডে কিউআর ও পিন পরিবর্তিত হয়। ক্লাসে অনুপস্থিত বন্ধুরা দূর থেকে স্ক্যান করতে পারবে না।'}
            </span>
          </p>
        </div>

        {/* Real-Time Live Counter Stats */}
        <div className="grid grid-cols-3 gap-2 py-1.5 border-t border-b border-slate-100 max-w-lg mx-auto">
          <div className="p-2 rounded-xl bg-emerald-50/70 border border-emerald-100">
            <span className="text-[10px] sm:text-[11px] text-emerald-800 block font-semibold">{isEn ? 'Present' : 'উপস্থিত'}</span>
            <span className="text-lg sm:text-xl font-bold text-emerald-900 font-numeric tracking-tight">
              {isEn ? '36' : '৩৬ জন'}
            </span>
            <span className="text-[9px] sm:text-[10px] text-emerald-700 block font-medium">{isEn ? '90% of Batch' : 'ব্যাচের ৯০%'}</span>
          </div>
          <div className="p-2 rounded-xl bg-rose-50/70 border border-rose-100">
            <span className="text-[10px] sm:text-[11px] text-rose-800 block font-semibold">{isEn ? 'Remaining' : 'বাকি আছে'}</span>
            <span className="text-lg sm:text-xl font-bold text-rose-700 font-numeric tracking-tight">
              {isEn ? '4' : '৪ জন'}
            </span>
            <span className="text-[9px] sm:text-[10px] text-rose-600 block font-medium">{isEn ? '10% Pending' : '১০% অনুপস্থিত'}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] sm:text-[11px] text-slate-700 block font-semibold">{isEn ? 'Avg Scan Speed' : 'ভেরিফিকেশন গতি'}</span>
            <span className="text-lg sm:text-xl font-bold text-slate-900 font-numeric tracking-tight">
              {isEn ? '1.2s' : '১.২ সে.'}
            </span>
            <span className="text-[9px] sm:text-[10px] text-emerald-700 block font-medium">{isEn ? 'Ultra Fast' : 'অফলাইন ক্যাশড'}</span>
          </div>
        </div>

        {/* Real-Time Live Ticker: Recent Students Who Checked In */}
        <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-200 text-left max-w-lg mx-auto space-y-1">
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-semibold text-slate-600">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>{isEn ? 'Live Scans Stream (Geofence Verified):' : 'রিয়েলটাইম স্ক্যান স্ট্রিম (জিপিএস ভেরিফায়েড):'}</span>
            </span>
            <span className="text-emerald-700 font-medium font-mono text-[9px] sm:text-[10px]">{isEn ? '100% In-Class' : '১০০% ক্লাসরুমে উপস্থিতি'}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
            {recentLiveScans.slice(0, 4).map((scan, idx) => (
              <div key={idx} className="flex items-center justify-between bg-white px-2 py-1 rounded-lg border border-slate-200/80 text-[10px] sm:text-[11px]">
                <div className="flex items-center space-x-1.5 truncate pr-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span className="font-semibold text-slate-800 truncate">{scan.name}</span>
                </div>
                <div className="flex items-center space-x-1 text-slate-500 shrink-0 font-mono text-[9px] tabular-nums">
                  <span>{isEn ? scan.timeEn : scan.timeBn}</span>
                  <span className="text-emerald-700 font-bold">({isEn ? scan.distEn : scan.distBn})</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => {
              setQrCountdown(20);
              const pinPool = ['৭৮৪৬', '৫৯২০', '৩৪১২', '৮১৩৭', '৯৬৫০', '২৩৭১', '৪৫৯৮'];
              setQrPin(pinPool[Math.floor(Math.random() * pinPool.length)]);
              setQrToken(`tok_${Math.random().toString(36).substring(2, 10)}`);
              showToast(isEn ? 'New QR token & security PIN generated!' : 'নতুন কিউআর টোকেন ও সিকিউরিটি পিন জেনারেট হয়েছে!');
            }}
            className="flex-1 min-w-[120px] py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl transition flex items-center justify-center space-x-1.5 text-xs cursor-pointer border border-slate-200"
          >
            <RefreshCw className="w-3.5 h-3.5 text-emerald-700" />
            <span>{isEn ? 'Generate New Code' : 'নতুন কোড আনুন'}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsQrFullscreen(!isQrFullscreen)}
            className="flex-1 min-w-[120px] py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl transition flex items-center justify-center space-x-1.5 text-xs cursor-pointer border border-slate-200"
          >
            {isQrFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isQrFullscreen ? (isEn ? 'Standard View' : 'স্বাভাবিক ভিউ') : (isEn ? 'Projector Fullscreen' : 'প্রজেক্টর ফুলস্ক্রিন')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShowQrModal(false);
              setIsQrFullscreen(false);
            }}
            className="w-full sm:w-auto px-5 py-2 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-xs transition flex items-center justify-center space-x-1.5 text-xs cursor-pointer"
          >
            <span>{isEn ? 'Close Projection' : 'প্রজেকশন বন্ধ করুন'}</span>
          </button>
        </div>
      </div>
    </div>
  )}
</div>
  );
}