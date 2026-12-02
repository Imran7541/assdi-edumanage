'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AsSunnahLogo } from '../../../components/as-sunnah-logo';
import { LanguageToggle } from '../../../components/language-toggle';
import { ApiClient } from '../../../lib/api-client';
import { formatNum, formatRatio, formatPercent, toBnDigits } from '../../../lib/format';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  Calendar,
  UserCheck,
  MessageSquare,
  Headphones,
  BarChart2,
  Megaphone,
  Settings,
  ShieldCheck,
  Search,
  Bell,
  LogOut,
  ChevronRight,
  ChevronDown,
  UserX,
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Plus,
  Download,
  Filter,
  Check,
  X,
  ShieldAlert,
  Menu,
  Smartphone,
  Monitor,
  Wifi,
  Battery,
  UploadCloud,
  UserPlus,
  FileText,
  PieChart,
  HelpCircle,
  Play,
  Home,
  Globe,
  Zap,
} from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState('System Overview');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('desktop');

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') {
      setLang(saved);
    }
  }, []);

  const isEn = lang === 'en';
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationMsg, setNotificationMsg] = useState('');

  // Search & filter states
  const [studentSearch, setStudentSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');
  const [perfDeptFilter, setPerfDeptFilter] = useState<'All' | 'Business Operation' | 'Creative' | 'AI Automation'>('All');
  const [announcementText, setAnnouncementText] = useState('');
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: 'আগামী শুক্রবার বিশেষ ওয়াকশপ: এআই অটোমেশন টুলস',
      audience: 'সকল শিক্ষার্থী ও শিক্ষক',
      date: 'আজ সকাল ০৯:০০',
      priority: 'High'
    },
    {
      id: 2,
      title: 'ল্যাব ০১ ও ০২ কম্পিউটার হার্ডওয়্যার মেইনটেন্যান্স নোটিশ',
      audience: 'শিক্ষকবৃন্দ',
      date: 'গতকাল রাত ০৮:৩০',
      priority: 'Normal'
    }
  ]);

  const showToast = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(''), 3000);
  };

  // Search items for Admin
  const adminSearchItems = [
    { type: 'student', titleEn: 'Student: Abdullah Al Mamun (S-1001)', titleBn: 'শিক্ষার্থী: আব্দুল্লাহ আল মামুন (S-1001)', subEn: 'SBMC Batch 01 • Active', subBn: 'এসবিএমসি ব্যাচ ০১ • সক্রিয়', tab: 'Students' },
    { type: 'teacher', titleEn: 'Teacher: Md. Rahman Hossain (T-101)', titleBn: 'শিক্ষক: মোঃ রহমান হোসেন (T-101)', subEn: 'Lead Instructor • SBMC', subBn: 'প্রধান প্রশিক্ষক • এসবিএমসি', tab: 'Teachers' },
    { type: 'batch', titleEn: 'Batch: SBMC Batch 01', titleBn: 'ব্যাচ: এসবিএমসি ব্যাচ ০১', subEn: '40 Students • 92% Attendance', subBn: '৪০ শিক্ষার্থী • ৯২% উপস্থিতি', tab: 'Batches' },
    { type: 'course', titleEn: 'Course: Small Business Management (SBMC)', titleBn: 'কোর্স: স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC)', subEn: '20 Modules • 12 Batches', subBn: '২০ মডিউল • ১২টি ব্যাচ', tab: 'Courses' },
    { type: 'nav', titleEn: 'System Audit Logs', titleBn: 'নিরাপত্তা ও অডিট লগ', subEn: 'Zero-Trust security monitoring', subBn: 'জিরো-ট্রাস্ট নিরাপত্তা নিরীক্ষণ', tab: 'Audit Logs' },
    { type: 'nav', titleEn: 'Institution Announcements', titleBn: 'ঘোষণা ও বার্তা', subEn: 'Broadcast notices to all users', subBn: 'সকল ব্যবহারকারীর জন্য বার্তা', tab: 'Announcements' },
  ];

  const filteredAdminItems = adminSearchItems.filter((item) => {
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

  const handleLogout = () => {
    ApiClient.clearToken();
    router.push('/login');
  };

  const handlePublishNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText.trim()) return;
    setAnnouncements([
      {
        id: Date.now(),
        title: announcementText,
        audience: 'সকল শিক্ষার্থী',
        date: 'এইমাত্র প্রকাশিত',
        priority: 'High'
      },
      ...announcements
    ]);
    setAnnouncementText('');
    showToast('নতুন নোটিশ সফলভাবে সমগ্র ইনস্টিটিউটে সম্প্রচারিত হয়েছে!');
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
      {/* Main Content Wrapper (Sidebar + Main Workspace) */}
      <div className={`flex-1 flex min-h-0 ${viewMode === "mobile" ? "sm:bg-slate-900/10 sm:py-6 sm:items-center sm:justify-center sm:overflow-y-auto" : ""}`}>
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

            {/* Navigation Menu */}
            <nav className="px-3 py-2 space-y-1 font-bold text-xs">
              {[
                { id: 'System Overview', name: isEn ? 'System Overview' : 'সিস্টেম ওভারভিউ', icon: Home, hasSubmenu: false },
                { id: 'Users & Roles', name: isEn ? 'Users & Roles' : 'ইউজার ও রোলস', icon: Users, hasSubmenu: true },
                { id: 'Students', name: isEn ? 'Students' : 'শিক্ষার্থী তালিকা', icon: Users, hasSubmenu: false },
                { id: 'Teachers', name: isEn ? 'Teachers' : 'শিক্ষক তালিকা', icon: GraduationCap, hasSubmenu: false },
                { id: 'Courses & Modules', name: isEn ? 'Courses & Modules' : 'কোর্স ও মডিউল', icon: BookOpen, hasSubmenu: false },
                { id: 'Batches & Enrollments', name: isEn ? 'Batches & Enrollments' : 'ব্যাচ ও এনরোলমেন্ট', icon: Layers, hasSubmenu: false },
                { id: 'Classes & Sessions', name: isEn ? 'Classes & Sessions' : 'ক্লাস ও শিডিউল', icon: Calendar, hasSubmenu: false },
                { id: 'Attendance', name: isEn ? 'Attendance' : 'হাজিরা নিরীক্ষণ', icon: CheckCircle2, hasSubmenu: false },
                { id: 'Learning Feedback', name: isEn ? 'Learning Feedback' : 'শিক্ষার্থী ফিডব্যাক', icon: MessageSquare, hasSubmenu: false },
                { id: 'Help Requests', name: isEn ? 'Help Requests' : 'সহায়তা কিউ', icon: HelpCircle, hasSubmenu: false },
                { id: 'Reports & Analytics', name: isEn ? 'Reports & Analytics' : 'রিপোর্ট ও অ্যানালিটিক্স', icon: BarChart2, hasSubmenu: false },
                { id: 'Announcements', name: isEn ? 'Announcements' : 'ঘোষণা ও বার্তা', icon: Megaphone, hasSubmenu: false },
                { id: 'Audit Logs', name: isEn ? 'Audit Logs' : 'নিরাপত্তা ও অডিট লগ', icon: ShieldCheck, hasSubmenu: false },
                { id: 'Settings', name: isEn ? 'Settings' : 'সিস্টেম সেটিংস', icon: Settings, hasSubmenu: false },
              ].map((item) => {
                const Icon = item.icon;
                const isCurrentActive =
                  activeMenu === item.id ||
                  (item.id === 'System Overview' && activeMenu === 'Dashboard') ||
                  (item.id === 'Courses & Modules' && activeMenu === 'Courses') ||
                  (item.id === 'Batches & Enrollments' && activeMenu === 'Batches') ||
                  (item.id === 'Classes & Sessions' && activeMenu === 'Classes') ||
                  (item.id === 'Learning Feedback' && activeMenu === 'Feedback') ||
                  (item.id === 'Reports & Analytics' && activeMenu === 'Reports');

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'System Overview') setActiveMenu('System Overview');
                      else if (item.id === 'Courses & Modules') setActiveMenu('Courses');
                      else if (item.id === 'Batches & Enrollments') setActiveMenu('Batches');
                      else if (item.id === 'Classes & Sessions') setActiveMenu('Classes');
                      else if (item.id === 'Learning Feedback') setActiveMenu('Feedback');
                      else if (item.id === 'Reports & Analytics') setActiveMenu('Reports');
                      else setActiveMenu(item.id);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition text-left text-xs cursor-pointer ${
                      isCurrentActive
                        ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                        : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      <Icon className={`w-4 h-4 shrink-0 transition ${isCurrentActive ? 'text-white' : 'text-[#14A34E]'}`} />
                      <span className="truncate">{item.name}</span>
                    </div>
                    {item.hasSubmenu && (
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isCurrentActive ? 'text-white' : 'text-slate-400'}`} />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer with User Profile, Logout & Organic Waves Footer */}
          <div className="pt-3 border-t border-emerald-100/90 space-y-2 bg-transparent shrink-0 relative z-10">
            <div className="px-3.5 space-y-2">
              {/* Profile Card */}
              <div className="bg-[#EAF8F0] border border-[#C5EBD4] rounded-2xl p-2.5 flex items-center justify-between shadow-2xs">
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 ring-2 ring-emerald-500/20 shadow-2xs">
                    <img
                      src="/images/admin_avatar.png"
                      alt="Admin Avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-xs font-bold text-slate-900 truncate">Super Admin</div>
                    <div className="text-[10px] text-slate-600 truncate">
                      {isEn ? 'System Administrator' : 'প্রধান সিস্টেম অ্যাডমিন'}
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
      {/* MOBILE SLIDE-OVER DRAWER (LIGHT MINT THEME)             */}
      {/* ======================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <aside className="fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-[#FCFEFD] via-[#F3FEF7] to-[#EAF8F0] text-slate-800 border-r border-emerald-100 flex flex-col justify-between shadow-2xl z-50 animate-in slide-in-from-left duration-200">
            <div className="p-4 space-y-3.5 flex-1 overflow-y-auto">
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

              {/* 2. Sub-Brand / Admin Role Card */}
              <div className="bg-[#EAF8F0] border border-[#C5EBD4] rounded-2xl p-2.5 text-center shadow-2xs">
                <div className="text-xs font-extrabold text-slate-900 truncate">ASSDI EduManage</div>
                <div className="text-[10px] text-[#128B47] font-semibold truncate mt-0.5">
                  {isEn ? 'Executive Console' : 'ইনস্টিটিউট প্রশাসন'}
                </div>
              </div>

              {/* 3. Navigation Menu Items */}
              <nav className="space-y-1 font-bold text-xs pt-1">
                {[
                  { id: 'System Overview', name: isEn ? 'System Overview' : 'সিস্টেম ওভারভিউ', icon: Home },
                  { id: 'Users & Roles', name: isEn ? 'Users & Roles' : 'ইউজার ও রোলস', icon: Users },
                  { id: 'Students', name: isEn ? 'Students' : 'শিক্ষার্থী তালিকা', icon: Users },
                  { id: 'Teachers', name: isEn ? 'Teachers' : 'শিক্ষক তালিকা', icon: GraduationCap },
                  { id: 'Courses & Modules', name: isEn ? 'Courses & Modules' : 'কোর্স ও মডিউল', icon: BookOpen },
                  { id: 'Batches & Enrollments', name: isEn ? 'Batches & Enrollments' : 'ব্যাচ ও এনরোলমেন্ট', icon: Layers },
                  { id: 'Classes & Sessions', name: isEn ? 'Classes & Sessions' : 'ক্লাস ও শিডিউল', icon: Calendar },
                  { id: 'Attendance', name: isEn ? 'Attendance' : 'হাজিরা নিরীক্ষণ', icon: CheckCircle2 },
                  { id: 'Learning Feedback', name: isEn ? 'Learning Feedback' : 'শিক্ষার্থী ফিডব্যাক', icon: MessageSquare },
                  { id: 'Help Requests', name: isEn ? 'Help Requests' : 'সহায়তা কিউ', icon: HelpCircle },
                  { id: 'Reports & Analytics', name: isEn ? 'Reports & Analytics' : 'রিপোর্ট ও অ্যানালিটিক্স', icon: BarChart2 },
                  { id: 'Announcements', name: isEn ? 'Announcements' : 'ঘোষণা ও বার্তা', icon: Megaphone },
                  { id: 'Audit Logs', name: isEn ? 'Audit Logs' : 'নিরাপত্তা ও অডিট লগ', icon: ShieldCheck },
                  { id: 'Settings', name: isEn ? 'Settings' : 'সিস্টেম সেটিংস', icon: Settings },
                ].map((item) => {
                  const Icon = item.icon;
                  const isCurrentActive =
                    activeMenu === item.id ||
                    (item.id === 'System Overview' && activeMenu === 'Dashboard') ||
                    (item.id === 'Courses & Modules' && activeMenu === 'Courses') ||
                    (item.id === 'Batches & Enrollments' && activeMenu === 'Batches') ||
                    (item.id === 'Classes & Sessions' && activeMenu === 'Classes') ||
                    (item.id === 'Learning Feedback' && activeMenu === 'Feedback') ||
                    (item.id === 'Reports & Analytics' && activeMenu === 'Reports');

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (item.id === 'System Overview') setActiveMenu('System Overview');
                        else if (item.id === 'Courses & Modules') setActiveMenu('Courses');
                        else if (item.id === 'Batches & Enrollments') setActiveMenu('Batches');
                        else if (item.id === 'Classes & Sessions') setActiveMenu('Classes');
                        else if (item.id === 'Learning Feedback') setActiveMenu('Feedback');
                        else if (item.id === 'Reports & Analytics') setActiveMenu('Reports');
                        else setActiveMenu(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition text-left text-xs cursor-pointer ${
                        isCurrentActive
                          ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                          : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <Icon className={`w-4 h-4 shrink-0 ${isCurrentActive ? 'text-white' : 'text-[#14A34E]'}`} />
                        <span className="truncate">{item.name}</span>
                      </div>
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
                <div className="text-[10px] font-semibold text-[#128B47] text-center pb-2">
                  {isEn ? 'As-Sunnah Foundation' : 'আস-সুন্নাহ ফাউন্ডেশন'}
                </div>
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
            ? 'w-full max-w-full sm:max-w-[420px] sm:h-[860px] sm:max-h-[92vh] sm:rounded-[44px] sm:shadow-2xl sm:border-[10px] sm:border-slate-900 sm:bg-[#F8FAFC] overflow-x-hidden relative sm:ring-4 sm:ring-slate-900/10'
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
          {/* Top Header (Expanded & Mobile-Optimized) */}
          <header className={`h-16 bg-white border-b border-slate-200/80 flex items-center justify-between sticky top-0 z-30 shrink-0 w-full ${viewMode === 'mobile' ? 'px-2.5 sm:px-3' : 'px-3.5 sm:px-6'}`}>
            <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 shrink-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className={`p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition cursor-pointer shrink-0 assdi-pill-btn ${viewMode === 'mobile' ? 'block' : 'lg:hidden'}`}
                title={isEn ? "Open menu" : "মেন্যু খুলুন"}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Search Bar (Centered Pill) with Live Palette Dropdown */}
            <div className={`flex-1 min-w-[70px] relative ${viewMode === 'mobile' ? 'mx-1.5' : 'mx-1 sm:mx-4 lg:mx-6 max-w-none sm:max-w-lg'}`}>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? "Search..." : "খুঁজুন..."}
                  className={`w-full pl-7 sm:pl-8 ${searchQuery ? 'pr-7' : 'pr-2.5 sm:pr-7'} py-1.5 sm:py-2 bg-slate-50/90 border border-slate-200/90 rounded-full text-xs text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-[#13884D] focus:ring-2 focus:ring-emerald-500/10 outline-none transition shadow-2xs`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer transition"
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
                  {filteredAdminItems.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500">
                      {isEn
                        ? `No results found for "${searchQuery}"`
                        : `"${searchQuery}" সম্পর্কিত কোনো ফলাফল পাওয়া যায়নি`}
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {filteredAdminItems.map((item, idx) => (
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

            {/* Top Right Tools */}
            <div className={`flex items-center shrink-0 ${viewMode === 'mobile' ? 'space-x-1 sm:space-x-1.5' : 'space-x-1.5 sm:space-x-3'}`}>
              {/* View Mode Simulator Toggle Button (Desktop Only) */}
              {viewMode === 'desktop' && (
                <button
                  onClick={() => setViewMode('mobile')}
                  title={isEn ? "Switch to Mobile View" : "মোবাইল ভিউতে পরিবর্তন করুন"}
                  className="hidden sm:inline-flex items-center space-x-1 px-2.5 py-1 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-full text-xs font-semibold transition cursor-pointer border border-slate-200/70 whitespace-nowrap assdi-pill-btn"
                >
                  <Smartphone className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-[11px]">{isEn ? 'Mobile' : 'মোবাইল'}</span>
                </button>
              )}

              {/* Language Switcher Pill [ BN | EN ] */}
              <div className="flex items-center bg-slate-100 p-0.5 rounded-full border border-slate-200/70 shrink-0">
                {viewMode !== 'mobile' && (
                  <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 hidden md:block" />
                )}
                <button
                  onClick={() => { setLang('bn'); localStorage.setItem('assdi_lang', 'bn'); }}
                  className={`px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-bold transition cursor-pointer assdi-pill-btn ${
                    lang === 'bn' ? 'bg-[#13884D] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  BN
                </button>
                <button
                  onClick={() => { setLang('en'); localStorage.setItem('assdi_lang', 'en'); }}
                  className={`px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-bold transition cursor-pointer assdi-pill-btn ${
                    lang === 'en' ? 'bg-[#13884D] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Notification Bell with Red Badge 3 */}
              <button className="p-1.5 sm:p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl relative transition cursor-pointer shrink-0 assdi-pill-btn">
                <Bell className="w-4 h-4" />
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-rose-500 text-white text-[8px] sm:text-[9px] font-bold rounded-full absolute top-0.5 right-0.5 sm:top-1 sm:right-1 flex items-center justify-center ring-2 ring-white">
                  {isEn ? '3' : toBnDigits(3)}
                </span>
              </button>

              {/* User Profile & Logout */}
              <div className="flex items-center space-x-1 sm:space-x-1.5 pl-1 sm:pl-2 border-l border-slate-200 shrink-0">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0D2A4A] text-white font-bold flex items-center justify-center text-xs shadow-2xs shrink-0 ring-2 ring-emerald-500/20">
                  A
                </div>
                {viewMode !== 'mobile' && (
                  <div className="hidden xl:block text-left">
                    <p className="font-bold text-slate-900 leading-tight text-xs">Admin</p>
                    <p className="text-[10px] text-slate-400 font-medium">Super Admin</p>
                  </div>
                )}
                <button
                  onClick={handleLogout}
                  title={isEn ? "Logout" : "লগআউট"}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition cursor-pointer shrink-0 ml-0.5 assdi-pill-btn"
                >
                  <LogOut className="w-4 h-4 text-slate-500 hover:text-rose-600 shrink-0" />
                </button>
              </div>
            </div>
          </header>

          {/* Dashboard Main Scrollable Body */}
          <main className={`p-3 sm:p-4 lg:p-5 space-y-2.5 sm:space-y-3 w-full flex-1 overflow-x-hidden max-w-full bg-[#F8FAFC] ${viewMode === 'mobile' ? 'pb-20' : 'pb-24 lg:pb-8'}`}>
            {/* ======================================================== */}
            {/* TAB 1: SYSTEM OVERVIEW                                   */}
            {/* ======================================================== */}
            {(activeMenu === 'Dashboard' || activeMenu === 'System Overview') && (
              <>
                {/* Hero Welcome Banner (Tailored Central Administration Visual - Desktop Only) */}
                <div className={`relative w-full rounded-2xl overflow-hidden border border-emerald-200/80 shadow-2xs bg-gradient-to-r from-[#D7F0DF] via-[#E8F7ED] to-[#E5F5EB] ${viewMode === 'mobile' ? 'hidden' : 'hidden lg:flex'} items-center justify-between p-3.5 sm:p-4 lg:p-5 min-h-[92px] lg:min-h-[105px] mt-1`}>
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
                        src="/images/admin_avatar.png"
                        alt="Admin Avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-xl lg:text-2xl font-black text-slate-900 leading-tight truncate">
                        {viewMode === 'mobile'
                          ? (isEn ? 'Welcome!' : 'স্বাগতম!')
                          : (isEn ? 'Welcome, Super Admin!' : 'স্বাগতম, সুপার অ্যাডমিন!')}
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

                {/* ROW 1: 8 KPI METRIC CARDS (2x4 HIGH-DENSITY GRID) */}
                <div className={`w-full ${viewMode === 'mobile' ? 'grid grid-cols-2 gap-2.5' : 'grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5'}`}>
                  {[
                    {
                      id: 'students',
                      title: isEn ? 'Total Students' : 'মোট শিক্ষার্থী',
                      value: isEn ? '1,248' : '১,২৪৮',
                      trend: isEn ? '+12%' : `+${toBnDigits(12)}%`,
                      trendLabel: isEn ? 'vs last month' : 'গত মাসের চেয়ে',
                      icon: Users,
                      isUp: true
                    },
                    {
                      id: 'batches',
                      title: isEn ? 'Active Batches' : 'অ্যাক্টিভ ব্যাচ',
                      value: isEn ? '12' : '১২',
                      trend: isEn ? '2 upcoming' : '২টি শুরু হচ্ছে',
                      trendLabel: isEn ? 'this week' : 'এই সপ্তাহে',
                      icon: Layers,
                      isUp: true
                    },
                    {
                      id: 'teachers',
                      title: isEn ? 'Total Teachers' : 'মোট শিক্ষক',
                      value: isEn ? '28' : '২৮',
                      trend: isEn ? '100%' : `${toBnDigits(100)}%`,
                      trendLabel: isEn ? 'on active duty' : 'সক্রিয় অন-ডিউটি',
                      icon: GraduationCap,
                      isUp: true
                    },
                    {
                      id: 'classes',
                      title: isEn ? "Today's Classes" : 'আজকের ক্লাস',
                      value: isEn ? '6' : '৬',
                      trend: isEn ? '4 completed' : '৪টি সম্পন্ন',
                      trendLabel: isEn ? '2 remaining' : '২টি বাকি',
                      icon: Calendar,
                      isUp: false
                    },
                    {
                      id: 'attendance',
                      title: isEn ? 'Overall Attendance' : 'সামগ্রিক হাজিরা',
                      value: isEn ? '94.2%' : '৯৪.২%',
                      trend: isEn ? '+1.8%' : `+${toBnDigits('1.8')}%`,
                      trendLabel: isEn ? 'target: 90%' : 'টার্গেট ৯০%',
                      icon: Clock,
                      isUp: true
                    },
                    {
                      id: 'progress',
                      title: isEn ? 'Learning Progress' : 'লার্নিং অগ্রগতি',
                      value: isEn ? '87.5%' : '৮৭.৫%',
                      trend: isEn ? '+3.4%' : `+${toBnDigits('3.4')}%`,
                      trendLabel: isEn ? 'on schedule' : 'শিডিউল অনুযায়ী',
                      icon: TrendingUp,
                      isUp: true
                    },
                    {
                      id: 'help_total',
                      title: isEn ? 'Total Help Requests' : 'মোট হেল্প রিকোয়েস্ট',
                      value: isEn ? '14' : '১৪',
                      trend: isEn ? '11 resolved' : '১১টি সমাধানকৃত',
                      trendLabel: isEn ? 'today' : 'আজকে',
                      icon: HelpCircle,
                      isUp: false
                    },
                    {
                      id: 'help_pending',
                      title: isEn ? 'Pending Help Requests' : 'পেন্ডিং রিকোয়েস্ট',
                      value: isEn ? '3' : '৩',
                      trend: isEn ? '2 urgent' : '২টি জরুরি',
                      trendLabel: isEn ? 'avg 18m wait' : 'গড় ১৮ মি.',
                      icon: AlertTriangle,
                      isUp: true
                    },
                  ].map((card, idx) => {
                    const CardIcon = card.icon;
                    const delayCls = ['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4];
                    return (
                      <div
                        key={card.id}
                        className={`bg-white rounded-2xl border border-slate-200/80 p-3 sm:p-3.5 shadow-2xs hover:border-[#13884D]/40 group space-y-1.5 sm:space-y-2 assdi-dash-card assdi-enter-up ${delayCls}`}
                      >
                        {/* Top: Icon + Trend Badge */}
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0 border border-emerald-100/60">
                            <CardIcon className="w-4 h-4" />
                          </div>
                          <div className="flex items-center space-x-1 text-[9.5px] sm:text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100 min-w-0 max-w-full">
                            <TrendingUp className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{card.trend}</span>
                          </div>
                        </div>

                        {/* Title & Numbers: Full Width to avoid truncation */}
                        <div>
                          <span className="text-[11.5px] sm:text-xs font-semibold text-slate-600 block truncate">
                            {card.title}
                          </span>
                          <div className="mt-0.5 flex items-baseline justify-between gap-1">
                            <span className="text-lg sm:text-2xl font-bold font-numeric tabular-nums text-slate-900 tracking-tight shrink-0">
                              {card.value}
                            </span>
                            <span className="text-[9.5px] sm:text-[10px] text-slate-400 font-medium truncate min-w-0">
                              {card.trendLabel}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ROW 2: MID SECTION GRID (COURSE/BATCH PERFORMANCE + QUICK ACTIONS) */}
                <div className={`w-full ${viewMode === 'mobile' ? 'flex flex-col space-y-4' : 'grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4'}`}>
                  {/* Left: Course / Batch Performance (col-span-8) */}
                  <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-8'} bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-4.5 shadow-2xs flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-70`}>
                    <div>
                      {/* Header with Legend */}
                      <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-2' : 'flex-col sm:flex-row sm:items-center sm:justify-between gap-2'} pb-2.5 border-b border-slate-100`}>
                        <div className="flex items-center space-x-2">
                          <BarChart2 className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            {isEn ? 'Course / Batch Performance' : 'কোর্স ও ব্যাচ পারফরম্যান্স'}
                          </h2>
                          <span className="text-[10px] text-slate-400 font-mono hidden md:inline">
                            {isEn ? '(Live Distribution)' : '(লাইভ বিবরণ)'}
                          </span>
                        </div>
                        <div className={`flex flex-wrap items-center ${viewMode === 'mobile' ? 'justify-between w-full gap-2' : 'justify-between sm:justify-end gap-2 sm:gap-3'} text-xs`}>
                          <div className="flex items-center space-x-1.5 text-[11px] text-slate-600">
                            <span className="w-2.5 h-2.5 rounded-sm bg-[#13884D]"></span>
                            <span>{isEn ? 'Attendance (94.2%)' : 'হাজিরা (৯৪.২%)'}</span>
                          </div>
                          <div className="flex items-center space-x-1.5 text-[11px] text-slate-600">
                            <span className="w-2.5 h-2.5 rounded-sm bg-[#0B2545]"></span>
                            <span>{isEn ? 'Progress (87.5%)' : 'অগ্রগতি (৮৭.৫%)'}</span>
                          </div>
                          <button
                            onClick={() => setActiveMenu('Reports')}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                          >
                            <span>{isEn ? 'View Details' : 'বিস্তারিত'}</span>
                            <span>→</span>
                          </button>
                        </div>
                      </div>

                      {/* Filter row: Course department selector + filter pills */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-2.5 pb-3">
                        <label className="inline-flex items-center space-x-1 px-2.5 py-1 bg-slate-50 border border-slate-200/80 rounded-full text-[11px] text-slate-700 font-medium hover:bg-emerald-50/70 hover:border-emerald-200 transition cursor-pointer whitespace-nowrap assdi-pill-btn">
                          <span className="text-slate-400">{isEn ? 'Course:' : 'কোর্স:'}</span>
                          <select
                            value={perfDeptFilter}
                            onChange={(e) => setPerfDeptFilter(e.target.value as 'All' | 'Business Operation' | 'Creative' | 'AI Automation')}
                            aria-label={isEn ? 'Filter by Course Department' : 'কোর্স বিভাগ অনুযায়ী ফিল্টার'}
                            className="bg-transparent font-semibold text-slate-800 outline-none cursor-pointer pr-0.5"
                          >
                            <option value="All">{isEn ? 'All' : 'সকল'}</option>
                            <option value="Business Operation">{isEn ? 'Business Operation' : 'বিজনেস অপারেশন'}</option>
                            <option value="Creative">{isEn ? 'Creative' : 'ক্রিয়েটিভ'}</option>
                            <option value="AI Automation">{isEn ? 'AI Automation' : 'এআই অটোমেশন'}</option>
                          </select>
                        </label>
                        {[
                          { label: isEn ? 'Batch' : 'ব্যাচ', value: isEn ? 'All' : 'সকল' },
                          { label: isEn ? 'Teacher' : 'শিক্ষক', value: isEn ? 'All' : 'সকল' },
                          { label: isEn ? 'Date Range' : 'তারিখ', value: isEn ? 'This Month' : 'চলতি মাস' },
                          { label: isEn ? 'Topic' : 'বিষয়', value: isEn ? 'All' : 'সকল' },
                          { label: isEn ? 'Attendance' : 'হাজিরা', value: isEn ? 'All' : 'সকল' },
                          { label: isEn ? 'Help Request' : 'হেল্প', value: isEn ? 'All' : 'সকল' },
                        ].map((filterItem, idx) => (
                          <div
                            key={idx}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-slate-50 border border-slate-200/80 rounded-full text-[11px] text-slate-700 font-medium hover:bg-emerald-50/70 hover:border-emerald-200 transition cursor-pointer whitespace-nowrap assdi-pill-btn"
                          >
                            <span className="text-slate-400">{filterItem.label}:</span>
                            <span className="font-semibold text-slate-800">{filterItem.value}</span>
                            <ChevronDown className="w-3 h-3 text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Chart Area: 3 Official Course Departments Double Bar Chart */}
                    <div className="relative h-40 sm:h-44 w-full flex items-end pt-2 pb-6 pl-8 pr-2 border-t border-slate-100">
                      {/* Y Axis labels */}
                      <div className="absolute left-0 inset-y-2 flex flex-col justify-between text-[10px] font-mono text-slate-400 select-none pr-1">
                        <span>{formatPercent(100, isEn)}</span>
                        <span>{formatPercent(80, isEn)}</span>
                        <span>{formatPercent(60, isEn)}</span>
                        <span>{formatPercent(40, isEn)}</span>
                        <span>{formatPercent(20, isEn)}</span>
                        <span>{formatPercent(0, isEn)}</span>
                      </div>

                      {/* Horizontal Grid lines */}
                      <div className="absolute inset-x-8 inset-y-2 flex flex-col justify-between pointer-events-none">
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-slate-200 h-0"></div>
                      </div>

                      {/* 3 Official Course Department Bar Clusters */}
                      <div className="w-full h-full flex items-end justify-around z-10 pt-3">
                        {[
                          { id: 'Business Operation', label: isEn ? 'Business Operation' : 'বিজনেস অপারেশন', att: 95.2, prog: 89.5, students: 480 },
                          { id: 'Creative', label: isEn ? 'Creative' : 'ক্রিয়েটিভ', att: 93.4, prog: 86.0, students: 420 },
                          { id: 'AI Automation', label: isEn ? 'AI Automation' : 'এআই অটোমেশন', att: 94.8, prog: 88.2, students: 348 },
                        ]
                          .filter((dept) => perfDeptFilter === 'All' || dept.id === perfDeptFilter)
                          .map((item) => (
                          <div key={item.id} className="flex flex-col items-center h-full justify-end group cursor-pointer px-1">
                            <div className="flex items-end space-x-1.5 sm:space-x-2.5 h-full">
                              {/* Attendance Bar (Emerald) */}
                              <div
                                style={{ height: `${item.att}%` }}
                                className="w-5 sm:w-7 bg-[#13884D] rounded-t-sm group-hover:bg-[#107542] transition-colors relative"
                                title={`${item.label} ${isEn ? 'Attendance' : 'হাজিরা'}: ${formatPercent(item.att, isEn)}`}
                              >
                                <span className="opacity-0 group-hover:opacity-100 absolute -top-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-mono px-1.5 py-0.5 rounded transition pointer-events-none whitespace-nowrap z-20">
                                  {formatPercent(item.att, isEn)}
                                </span>
                              </div>
                              {/* Comprehension Bar (Navy) */}
                              <div
                                style={{ height: `${item.prog}%` }}
                                className="w-5 sm:w-7 bg-[#0B2545] rounded-t-sm group-hover:bg-[#143763] transition-colors relative"
                                title={`${item.label} ${isEn ? 'Progress' : 'অগ্রগতি'}: ${formatPercent(item.prog, isEn)}`}
                              >
                                <span className="opacity-0 group-hover:opacity-100 absolute -top-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-mono px-1.5 py-0.5 rounded transition pointer-events-none whitespace-nowrap z-20">
                                  {formatPercent(item.prog, isEn)}
                                </span>
                              </div>
                            </div>
                            <span className="text-[10px] sm:text-xs font-semibold text-slate-700 mt-1.5 group-hover:text-slate-900 text-center leading-tight whitespace-nowrap">
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Quick Actions (col-span-4) */}
                  <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-4'} bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-4.5 shadow-2xs flex flex-col justify-between assdi-dash-card assdi-enter-up assdi-delay-140`}>
                    {/* Header */}
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <h2 className="font-bold text-sm text-slate-900">
                          {isEn ? 'Quick Actions' : 'কুইক অ্যাকশন'}
                        </h2>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                        {isEn ? '6 Tools' : '৬টি টুল'}
                      </span>
                    </div>

                    {/* 6 Actions Grid (Clean, Calm, Unified Professional Craft) */}
                    <div className={`grid gap-2 flex-1 ${viewMode === 'mobile' ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3'}`}>
                      {/* 1. Add Student */}
                      <button
                        onClick={() => setActiveMenu('Students')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D]/40 hover:bg-emerald-50/30 cursor-pointer group text-center shadow-2xs assdi-pill-btn"
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-1 group-hover:bg-emerald-50 group-hover:text-[#13884D] transition-colors">
                          <UserPlus className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Add Student' : 'শিক্ষার্থী যোগ'}
                        </span>
                      </button>

                      {/* 2. Import CSV/XLSX */}
                      <button
                        onClick={() => showToast(isEn ? 'Batch CSV/XLSX importer ready' : 'ব্যাচ সিএসভি / এক্সেল ইমপোর্টার প্রস্তুত')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D]/40 hover:bg-emerald-50/30 cursor-pointer group text-center shadow-2xs assdi-pill-btn"
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-1 group-hover:bg-emerald-50 group-hover:text-[#13884D] transition-colors">
                          <UploadCloud className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Import CSV' : 'ইমপোর্ট CSV'}
                        </span>
                      </button>

                      {/* 3. Create Course */}
                      <button
                        onClick={() => setActiveMenu('Courses')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D]/40 hover:bg-emerald-50/30 cursor-pointer group text-center shadow-2xs assdi-pill-btn"
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-1 group-hover:bg-emerald-50 group-hover:text-[#13884D] transition-colors">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Create Course' : 'কোর্স তৈরি'}
                        </span>
                      </button>

                      {/* 4. Create Batch */}
                      <button
                        onClick={() => setActiveMenu('Batches')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D]/40 hover:bg-emerald-50/30 cursor-pointer group text-center shadow-2xs assdi-pill-btn"
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-1 group-hover:bg-emerald-50 group-hover:text-[#13884D] transition-colors">
                          <Layers className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Create Batch' : 'ব্যাচ তৈরি'}
                        </span>
                      </button>

                      {/* 5. Assign Teacher */}
                      <button
                        onClick={() => setActiveMenu('Teachers')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D]/40 hover:bg-emerald-50/30 cursor-pointer group text-center shadow-2xs assdi-pill-btn"
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-1 group-hover:bg-emerald-50 group-hover:text-[#13884D] transition-colors">
                          <UserCheck className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Assign Teacher' : 'শিক্ষক নিয়োগ'}
                        </span>
                      </button>

                      {/* 6. Schedule Class */}
                      <button
                        onClick={() => setActiveMenu('Classes')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D]/40 hover:bg-emerald-50/30 cursor-pointer group text-center shadow-2xs assdi-pill-btn"
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center mb-1 group-hover:bg-emerald-50 group-hover:text-[#13884D] transition-colors">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Schedule Class' : 'ক্লাস শিডিউল'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* ROW 3: BOTTOM CONTENT GRID */}
                <div className={`w-full ${viewMode === 'mobile' ? 'flex flex-col space-y-4' : 'grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4'}`}>
                  {/* Left: Course & Batch Overview + Today's Classes (col-span-7) */}
                  <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-7'} space-y-3.5`}>
                    {/* Card 1: Course & Batch Overview Table */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs assdi-dash-card assdi-enter-up assdi-delay-140">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 mb-2.5">
                        <div className="flex items-center space-x-2 min-w-0">
                          <GraduationCap className="w-4 h-4 text-[#13884D] shrink-0" />
                          <h2 className="font-bold text-sm text-slate-900 truncate">
                            {isEn ? 'Course & Batch Overview' : 'কোর্স ও ব্যাচ বিবরণী'}
                          </h2>
                          <span className="text-[10px] text-slate-400 font-mono shrink-0 hidden sm:inline">
                            {isEn ? '(4 Active)' : '(৪টি সক্রিয়)'}
                          </span>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Courses')}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                        >
                          <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                          <span>→</span>
                        </button>
                      </div>

                      {/* Mobile Touch Cards View */}
                      {viewMode === 'mobile' ? (
                        <div className="space-y-2.5">
                          {[
                            { course: 'SBMC', batch: isEn ? 'Batch 01 (Morning)' : 'ব্যাচ ০১ (সকাল)', teacher: isEn ? 'Engr. Hafizur Rahman' : 'ইঞ্জি. হাফিজুর রহমান', students: isEn ? '48' : '৪৮', att: isEn ? '96.5%' : '৯৬.৫%', prog: isEn ? '91.0%' : '৯১.০%', status: isEn ? 'Active' : 'চলমান', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                            { course: 'SBMC', batch: isEn ? 'Batch 02 (Evening)' : 'ব্যাচ ০২ (সন্ধ্যা)', teacher: isEn ? 'Maulana Tariqul Islam' : 'মাওলানা তরিকুল ইসলাম', students: isEn ? '45' : '৪৫', att: isEn ? '94.0%' : '৯৪.০%', prog: isEn ? '88.5%' : '৮৮.৫%', status: isEn ? 'Active' : 'চলমান', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                            { course: 'Office App', batch: isEn ? 'Batch 03 (Standard)' : 'ব্যাচ ০৩ (নিয়মিত)', teacher: isEn ? 'Abu Bakar Siddiq' : 'আবু বকর সিদ্দিক', students: isEn ? '60' : '৬০', att: isEn ? '92.0%' : '৯২.০%', prog: isEn ? '85.0%' : '৮৫.০%', status: isEn ? 'Active' : 'চলমান', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                            { course: 'AI Automation', batch: isEn ? 'Batch 01 (Executive)' : 'ব্যাচ ০১ (নির্বাহী)', teacher: isEn ? 'Dr. Mahbub Hasan' : 'ড. মাহবুব হাসান', students: isEn ? '35' : '৩৫', att: isEn ? '95.8%' : '৯৫.৮%', prog: isEn ? '89.2%' : '৮৯.২%', status: isEn ? 'Active' : 'চলমান', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                            { course: 'Graphic & UI', batch: isEn ? 'Future Expansion' : 'ভবিষ্যত সম্প্রসারণ', teacher: isEn ? 'Kazi Naim' : 'কাজী নাঈম', students: isEn ? '40' : '৪০', att: '—', prog: '—', status: isEn ? 'Planned' : 'পরিকল্পিত', badgeColor: 'bg-amber-50 text-amber-700 border-amber-200' },
                          ].map((row, idx) => (
                            <div key={idx} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/70 space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="min-w-0 pr-2">
                                  <span className="font-bold text-slate-900 text-xs">{row.course}</span>
                                  <span className="text-[11px] text-slate-500 ml-1.5 font-medium truncate">• {row.batch}</span>
                                </div>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${row.badgeColor}`}>
                                  {row.status}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-600 font-medium">
                                {isEn ? 'Faculty' : 'প্রশিক্ষক'}: <span className="font-semibold text-slate-800">{row.teacher}</span>
                              </div>
                              <div className="grid grid-cols-3 gap-2 pt-1.5 border-t border-slate-200/60 text-center text-[10.5px]">
                                <div className="bg-white p-1.5 rounded-lg border border-slate-100">
                                  <span className="text-slate-400 block text-[9.5px]">{isEn ? 'Students' : 'শিক্ষার্থী'}</span>
                                  <span className="font-bold text-slate-800 font-mono">{row.students}</span>
                                </div>
                                <div className="bg-white p-1.5 rounded-lg border border-slate-100">
                                  <span className="text-slate-400 block text-[9.5px]">{isEn ? 'Attendance' : 'হাজিরা'}</span>
                                  <span className="font-bold text-emerald-700 font-mono">{row.att}</span>
                                </div>
                                <div className="bg-white p-1.5 rounded-lg border border-slate-100">
                                  <span className="text-slate-400 block text-[9.5px]">{isEn ? 'Progress' : 'অগ্রগতি'}</span>
                                  <span className="font-bold text-blue-700 font-mono">{row.prog}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-slate-100 text-slate-500 font-semibold text-[11px]">
                                <th className="pb-2 font-semibold">{isEn ? 'Course' : 'কোর্স'}</th>
                                <th className="pb-2 font-semibold">{isEn ? 'Batch' : 'ব্যাচ'}</th>
                                <th className="pb-2 font-semibold">{isEn ? 'Teacher' : 'শিক্ষক'}</th>
                                <th className="pb-2 font-semibold text-center">{isEn ? 'Students' : 'শিক্ষার্থী'}</th>
                                <th className="pb-2 font-semibold text-center">{isEn ? 'Attendance' : 'হাজিরা'}</th>
                                <th className="pb-2 font-semibold text-center">{isEn ? 'Progress' : 'অগ্রগতি'}</th>
                                <th className="pb-2 font-semibold text-right">{isEn ? 'Status' : 'স্ট্যাটাস'}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {[
                                { course: 'SBMC', batch: isEn ? 'Batch 01 (Morning)' : 'ব্যাচ ০১ (সকাল)', teacher: isEn ? 'Engr. Hafizur Rahman' : 'ইঞ্জি. হাফিজুর রহমান', students: isEn ? '48' : '৪৮', att: isEn ? '96.5%' : '৯৬.৫%', prog: isEn ? '91.0%' : '৯১.০%', status: isEn ? 'Active' : 'চলমান', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                                { course: 'SBMC', batch: isEn ? 'Batch 02 (Evening)' : 'ব্যাচ ০২ (সন্ধ্যা)', teacher: isEn ? 'Maulana Tariqul Islam' : 'মাওলানা তরিকুল ইসলাম', students: isEn ? '45' : '৪৫', att: isEn ? '94.0%' : '৯৪.০%', prog: isEn ? '88.5%' : '৮৮.৫%', status: isEn ? 'Active' : 'চলমান', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                                { course: 'Office App', batch: isEn ? 'Batch 03 (Standard)' : 'ব্যাচ ০৩ (নিয়মিত)', teacher: isEn ? 'Abu Bakar Siddiq' : 'আবু বকর সিদ্দিক', students: isEn ? '60' : '৬০', att: isEn ? '92.0%' : '৯২.০%', prog: isEn ? '85.0%' : '৮৫.০%', status: isEn ? 'Active' : 'চলমান', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                                { course: 'AI Automation', batch: isEn ? 'Batch 01 (Executive)' : 'ব্যাচ ০১ (নির্বাহী)', teacher: isEn ? 'Dr. Mahbub Hasan' : 'ড. মাহবুব হাসান', students: isEn ? '35' : '৩৫', att: isEn ? '95.8%' : '৯৫.৮%', prog: isEn ? '89.2%' : '৮৯.২%', status: isEn ? 'Active' : 'চলমান', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                                { course: 'Graphic & UI', batch: isEn ? 'Future Expansion' : 'ভবিষ্যত সম্প্রসারণ', teacher: isEn ? 'Kazi Naim' : 'কাজী নাঈম', students: isEn ? '40' : '৪০', att: '—', prog: '—', status: isEn ? 'Planned' : 'পরিকল্পিত', badgeColor: 'bg-amber-50 text-amber-700 border-amber-200' },
                              ].map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                                  <td className="py-2 font-bold text-slate-900">{row.course}</td>
                                  <td className="py-2">
                                    <span className="text-slate-700 font-medium text-[11px]">
                                      {row.batch}
                                    </span>
                                  </td>
                                  <td className="py-2 text-slate-600 text-[11px] truncate max-w-[130px]">{row.teacher}</td>
                                  <td className="py-2 text-slate-800 text-center font-mono tabular-nums">{row.students}</td>
                                  <td className="py-2 text-emerald-700 text-center font-mono tabular-nums font-semibold">{row.att}</td>
                                  <td className="py-2 text-blue-700 text-center font-mono tabular-nums font-semibold">{row.prog}</td>
                                  <td className="py-2 text-right">
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${row.badgeColor}`}>
                                      {row.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    {/* Card 2: Today's Classes Table */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs assdi-dash-card assdi-enter-up assdi-delay-210">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 mb-2.5">
                        <div className="flex items-center space-x-2 min-w-0">
                          <Calendar className="w-4 h-4 text-[#13884D] shrink-0" />
                          <h2 className="font-bold text-sm text-slate-900 truncate">
                            {isEn ? "Today's Scheduled Classes" : 'আজকের শিডিউলকৃত ক্লাস'}
                          </h2>
                          <span className="text-[10px] text-slate-400 font-mono shrink-0 hidden sm:inline">
                            {isEn ? '(3 Sessions)' : '(৩টি সেশন)'}
                          </span>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Classes')}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                        >
                          <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                          <span>→</span>
                        </button>
                      </div>

                      {/* Mobile Touch Cards View */}
                      {viewMode === 'mobile' ? (
                        <div className="space-y-2.5">
                          {[
                            { room: isEn ? 'Room 101' : 'রুম ১০১', course: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১', topic: isEn ? 'Digital Literacy & Workspace Setup' : 'ডিজিটাল লিটারেসি ও ওয়ার্কস্পেস সেটআপ', teacher: isEn ? 'Engr. Hafizur Rahman' : 'ইঞ্জি. হাফিজুর রহমান', time: isEn ? '10:00 AM - 12:00 PM' : '১০:০০ – ১২:০০', status: isEn ? 'Live Now' : 'চলমান', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                            { room: isEn ? 'Lab 02' : 'ল্যাব ০২', course: isEn ? 'Office Application' : 'অফিস অ্যাপ্লিকেশন', topic: isEn ? 'Spreadsheets & Financial Modeling' : 'স্প্রেডশিট ও ফাইন্যান্সিয়াল মডেলিং', teacher: isEn ? 'Abu Bakar Siddiq' : 'আবু বকর সিদ্দিক', time: isEn ? '02:00 PM - 04:00 PM' : '০২:০০ – ০৪:০০', status: isEn ? 'Upcoming' : 'আসন্ন', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
                            { room: isEn ? 'Auditorium' : 'অডিটোরিয়াম', course: isEn ? 'AI Automation' : 'এআই অটোমেশন', topic: isEn ? 'Enterprise Workflows with LLMs' : 'এলএলএম ভিত্তিক প্রাতিষ্ঠানিক অটোমেশন', teacher: isEn ? 'Dr. Mahbub Hasan' : 'ড. মাহবুব হাসান', time: isEn ? '04:30 PM - 06:30 PM' : '০৪:৩০ – ০৬:৩০', status: isEn ? 'Upcoming' : 'আসন্ন', badge: 'bg-slate-100 text-slate-700 border-slate-200' },
                          ].map((cls, idx) => (
                            <div key={idx} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/70 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-slate-900 text-xs px-2 py-0.5 bg-white rounded-md border border-slate-200/70">
                                  {cls.room}
                                </span>
                                <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${cls.badge}`}>
                                  {(cls.status === 'Live Now' || cls.status === 'চলমান') && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
                                  <span>{cls.status}</span>
                                </span>
                              </div>
                              <div>
                                <p className="font-bold text-slate-800 text-xs leading-snug">{cls.topic}</p>
                                <p className="text-[11px] text-slate-500 font-medium mt-0.5">{cls.course}</p>
                              </div>
                              <div className="flex items-center justify-between pt-1.5 border-t border-slate-200/60 text-[11px]">
                                <span className="text-slate-600 font-medium truncate pr-2">
                                  {isEn ? 'Faculty' : 'শিক্ষক'}: <span className="font-semibold text-slate-800">{cls.teacher}</span>
                                </span>
                                <span className="text-slate-700 font-mono font-semibold bg-white px-2 py-0.5 rounded border border-slate-200/60 shrink-0 whitespace-nowrap">
                                  {cls.time}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-slate-100 text-slate-500 font-semibold text-[11px]">
                                <th className="pb-2 font-semibold">{isEn ? 'Venue / Room' : 'রুম / ল্যাব'}</th>
                                <th className="pb-2 font-semibold">{isEn ? 'Class Topic' : 'ক্লাস ও বিষয়'}</th>
                                <th className="pb-2 font-semibold">{isEn ? 'Faculty' : 'শিক্ষক'}</th>
                                <th className="pb-2 font-semibold">{isEn ? 'Time Slot' : 'সময়সূচী'}</th>
                                <th className="pb-2 font-semibold text-right">{isEn ? 'Status' : 'স্ট্যাটাস'}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {[
                                { room: isEn ? 'Room 101' : 'রুম ১০১', course: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১', topic: isEn ? 'Digital Literacy & Workspace Setup' : 'ডিজিটাল লিটারেসি ও ওয়ার্কস্পেস সেটআপ', teacher: isEn ? 'Engr. Hafizur Rahman' : 'ইঞ্জি. হাফিজুর রহমান', time: isEn ? '10:00 AM - 12:00 PM' : '১০:০০ – ১২:০০', status: isEn ? 'Live Now' : 'চলমান', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                                { room: isEn ? 'Lab 02' : 'ল্যাব ০২', course: isEn ? 'Office Application' : 'অফিস অ্যাপ্লিকেশন', topic: isEn ? 'Spreadsheets & Financial Modeling' : 'স্প্রেডশিট ও ফাইন্যান্সিয়াল মডেলিং', teacher: isEn ? 'Abu Bakar Siddiq' : 'আবু বকর সিদ্দিক', time: isEn ? '02:00 PM - 04:00 PM' : '০২:০০ – ০৪:০০', status: isEn ? 'Upcoming' : 'আসন্ন', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
                                { room: isEn ? 'Auditorium' : 'অডিটোরিয়াম', course: isEn ? 'AI Automation' : 'এআই অটোমেশন', topic: isEn ? 'Enterprise Workflows with LLMs' : 'এলএলএম ভিত্তিক প্রাতিষ্ঠানিক অটোমেশন', teacher: isEn ? 'Dr. Mahbub Hasan' : 'ড. মাহবুব হাসান', time: isEn ? '04:30 PM - 06:30 PM' : '০৪:৩০ – ০৬:৩০', status: isEn ? 'Upcoming' : 'আসন্ন', badge: 'bg-slate-100 text-slate-700 border-slate-200' },
                              ].map((cls, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                                  <td className="py-2.5 font-bold text-slate-900">{cls.room}</td>
                                  <td className="py-2.5">
                                    <div className="min-w-0">
                                      <p className="font-semibold text-slate-800 text-[11px] truncate">{cls.topic}</p>
                                      <p className="text-[10px] text-slate-400">{cls.course}</p>
                                    </div>
                                  </td>
                                  <td className="py-2.5 text-slate-600 text-[11px]">{cls.teacher}</td>
                                  <td className="py-2.5 text-slate-700 font-mono text-[11px]">{cls.time}</td>
                                  <td className="py-2.5 text-right">
                                    <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${cls.badge}`}>
                                      {(cls.status === 'Live Now' || cls.status === 'চলমান') && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                                      <span>{cls.status}</span>
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Help Request Queue + Students Requiring Attention + Reports & Exports (col-span-5) */}
                  <div className={`${viewMode === 'mobile' ? 'w-full' : 'lg:col-span-5'} space-y-3.5`}>
                    {/* 1. Help Request Queue */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs assdi-dash-card assdi-enter-up assdi-delay-140">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 mb-2.5">
                        <div className="flex items-center space-x-2 min-w-0">
                          <Headphones className="w-4 h-4 text-[#13884D] shrink-0" />
                          <h2 className="font-bold text-sm text-slate-900 truncate">
                            {isEn ? 'Help Request Queue' : 'হেল্প রিকোয়েস্ট কিউ'}
                          </h2>
                          <span className="text-[10px] text-slate-400 font-mono shrink-0 hidden sm:inline">
                            {isEn ? '(3 Active)' : '(৩টি সক্রিয়)'}
                          </span>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Help Requests')}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                        >
                          <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                          <span>→</span>
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-amber-50/50 border border-amber-200/60 hover:bg-amber-50/80 transition assdi-dash-card">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                              <Clock className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-800">{isEn ? 'Pending (3 requests)' : 'পেন্ডিং (৩টি রিকোয়েস্ট)'}</p>
                              <p className="text-[10px] text-slate-500 truncate">{isEn ? 'Awaiting response • Avg 18m wait' : 'শিক্ষকের পর্যালোচনার অপেক্ষায় • গড় ১৮ মিনিট'}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap">
                            {isEn ? 'Urgent' : 'জরুরি'}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-blue-50/50 border border-blue-200/60 hover:bg-blue-50/80 transition assdi-dash-card">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                              <Play className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-800">{isEn ? 'In Progress (2 requests)' : 'চলমান (২টি রিকোয়েস্ট)'}</p>
                              <p className="text-[10px] text-slate-500 truncate">{isEn ? 'Being resolved by faculty in Lab 01' : 'ল্যাব ০১ এ শিক্ষক দ্বারা সমাধান প্রক্রিয়াধীন'}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap">
                            {isEn ? 'Active' : 'চলমান'}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-200/60 hover:bg-emerald-50/80 transition assdi-dash-card">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-800">{isEn ? 'Resolved Today (9)' : 'আজকে সমাধানকৃত (৯টি)'}</p>
                              <p className="text-[10px] text-slate-500 truncate">{isEn ? 'Completed and confirmed by students' : 'সফলভাবে সমাধান ও শিক্ষার্থী দ্বারা সত্যায়িত'}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0 whitespace-nowrap">
                            {isEn ? 'Done' : 'সম্পন্ন'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 2. Students Requiring Attention */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs assdi-dash-card assdi-enter-up assdi-delay-210">
                      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 mb-2.5">
                        <div className="flex items-center space-x-2 min-w-0">
                          <Users className="w-4 h-4 text-[#13884D] shrink-0" />
                          <h2 className="font-bold text-sm text-slate-900 truncate">
                            {isEn ? 'Students Requiring Attention' : 'বিশেষ নজর দেওয়া প্রয়োজন'}
                          </h2>
                          <span className="text-[10px] text-rose-500 font-mono font-bold bg-rose-50 px-1.5 py-0.5 rounded-full border border-rose-100 shrink-0 whitespace-nowrap">
                            {isEn ? '2 Alerts' : '২টি জরুরি'}
                          </span>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Students')}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                        >
                          <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                          <span>→</span>
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-rose-50/60 border border-rose-200/70">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                              <AlertTriangle className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-900 truncate">
                                {isEn ? 'S-1042 • Tanvir Ahmed' : 'S-1042 • তানভীর আহমেদ'}
                              </p>
                              <p className="text-[10px] text-rose-600 font-medium truncate">
                                {isEn ? '3 consecutive absences in SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১-এ টানা ৩ দিন অনুপস্থিত'}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => showToast(isEn ? 'Automated SMS sent to Tanvir Ahmed' : 'অভিভাবককে স্বয়ংক্রিয় এসএমএস প্রেরিত হয়েছে')}
                            className="text-[10px] font-bold text-rose-700 bg-white hover:bg-rose-100 border border-rose-300 px-2.5 py-1 rounded-full transition cursor-pointer shrink-0 whitespace-nowrap assdi-pill-btn"
                          >
                            {isEn ? 'Send SMS' : 'এসএমএস পাঠান'}
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/70">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                              <Clock className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-900 truncate">
                                {isEn ? 'S-1088 • Rayhan Kabir' : 'S-1088 • রায়হান কবির'}
                              </p>
                              <p className="text-[10px] text-amber-700 font-medium truncate">
                                {isEn ? 'Low comprehension rating in Excel lab' : 'এক্সেল ল্যাবে কম বোধগম্যতা রেটিং'}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => showToast(isEn ? 'Mentor assigned to Rayhan Kabir' : 'মেন্টর সহায়তার অনুরোধ পাঠানো হয়েছে')}
                            className="text-[10px] font-bold text-amber-700 bg-white hover:bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-full transition cursor-pointer shrink-0 whitespace-nowrap assdi-pill-btn"
                          >
                            {isEn ? 'Assign' : 'মেন্টর নিয়োগ'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* 3. Reports & Exports */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs assdi-dash-card assdi-enter-up assdi-delay-280">
                      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-100">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            {isEn ? 'Reports & Exports' : 'রিপোর্ট ও এক্সপোর্ট'}
                          </h2>
                        </div>
                        <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full font-mono font-bold whitespace-nowrap">
                          {isEn ? '9 Formats' : '৯টি ফরম্যাট'}
                        </span>
                      </div>

                      <div className={`grid gap-2 ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
                        {[
                          { en: 'Daily Attendance', bn: 'দৈনিক হাজিরা' },
                          { en: 'Daily Learning Progress', bn: 'দৈনিক শিখন অগ্রগতি' },
                          { en: 'Weekly Progress', bn: 'সাপ্তাহিক অগ্রগতি' },
                          { en: 'Monthly Performance', bn: 'মাসিক পারফরম্যান্স' },
                          { en: 'Batch Performance', bn: 'ব্যাচ পারফরম্যান্স' },
                          { en: 'Topic-wise Understanding', bn: 'বিষয়ভিত্তিক বোধগম্যতা' },
                          { en: 'Teacher-wise Report', bn: 'শিক্ষকভিত্তিক মূল্যায়ন' },
                          { en: 'Help Requests Report', bn: 'সহায়তা রিকোয়েস্ট রিপোর্ট' },
                          { en: 'Repeated Absence Report', bn: 'ক্রমাগত অনুপস্থিতি রিপোর্ট' },
                        ].map((rep, idx) => (
                          <button
                            key={idx}
                            onClick={() => showToast(isEn ? `${rep.en} (PDF & XLSX) ready` : `${rep.bn} (পিডিএফ ও এক্সেল) প্রস্তুত`)}
                            className="flex items-center space-x-2.5 p-2 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D] hover:bg-emerald-50/20 text-left cursor-pointer group assdi-dash-card"
                          >
                            <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition border border-rose-100">
                              <FileText className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-[11.5px] font-bold text-slate-800 leading-snug">
                                {isEn ? rep.en : rep.bn}
                              </p>
                              <p className="text-[9.5px] text-slate-400 font-medium">
                                {isEn ? 'PDF / Excel' : 'পিডিএফ / এক্সেল'}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
            {/* ======================================================== */}
            {/* TAB 1B: USERS & ROLES                                    */}
            {/* ======================================================== */}
            {activeMenu === 'Users & Roles' && (
              <div className="space-y-6">
                <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-3' : 'flex-col sm:flex-row justify-between items-start sm:items-center gap-3'}`}>
                  <div>
                    <h2 className="text-base font-black text-slate-900">
                      {isEn ? 'Users, Roles & Access Control' : 'ইউজার, রোল ও অ্যাক্সেস কন্ট্রোল'}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {isEn ? 'Role-based permissions across Admin, Coordinator, Observer, Teacher, and Student portals' : 'অ্যাডমিন, কো-অর্ডিনেটর, অবজারভার, শিক্ষক ও শিক্ষার্থী পোর্টালের ভূমিকা ও অনুমতি'}
                    </p>
                  </div>
                </div>

                <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-2 gap-2.5' : 'grid-cols-2 lg:grid-cols-4 gap-3.5'}`}>
                  {[
                    { role: isEn ? 'Super Admins' : 'সুপার অ্যাডমিন', count: isEn ? '3' : toBnDigits(3), desc: isEn ? 'Full system control' : 'পূর্ণ সিস্টেম নিয়ন্ত্রণ' },
                    { role: isEn ? 'Coordinators' : 'কো-অর্ডিনেটর', count: isEn ? '8' : toBnDigits(8), desc: isEn ? 'Batch & SLA management' : 'ব্যাচ ও এসএলএ সমন্বয়' },
                    { role: isEn ? 'Observers' : 'অবজারভার', count: isEn ? '5' : toBnDigits(5), desc: isEn ? 'Read-only audit access' : 'রিড-অনলি অডিট অ্যাক্সেস' },
                    { role: isEn ? 'Instructors' : 'প্রশিক্ষকবৃন্দ', count: isEn ? '28' : toBnDigits(28), desc: isEn ? 'QR & classroom delivery' : 'QR ও ক্লাস পরিচালনা' },
                  ].map((r, idx) => (
                    <div key={idx} className={`bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                      <span className="text-xs font-bold text-slate-600 block truncate">{r.role}</span>
                      <span className="text-xl sm:text-2xl font-black text-slate-900 font-numeric tabular-nums block">{r.count}</span>
                      <span className="text-[10.5px] text-slate-400 font-medium block truncate">{r.desc}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm divide-y divide-slate-100 assdi-dash-card assdi-enter-up assdi-delay-140">
                  {[
                    { name: isEn ? 'Md. Naimur Rahman' : 'মোঃ নাঈমুর রহমান', email: 'naim@assdi.org', role: isEn ? 'Super Admin' : 'সুপার অ্যাডমিন', status: isEn ? 'Active' : 'সক্রিয়' },
                    { name: isEn ? 'Md. Rahman' : 'মোঃ রহমান', email: 'coordinator@assdi.org', role: isEn ? 'Course Coordinator' : 'কোর্স কো-অর্ডিনেটর', status: isEn ? 'Active' : 'সক্রিয়' },
                    { name: isEn ? 'Rafiqul Islam' : 'রফিকুল ইসলাম', email: 'observer@assdi.org', role: isEn ? 'Management Observer' : 'ম্যানেজমেন্ট অবজারভার', status: isEn ? 'Read-Only' : 'রিড-অনলি' },
                    { name: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন', email: 'mizanur@assdi.org', role: isEn ? 'Lead Instructor' : 'প্রধান শিক্ষক', status: isEn ? 'Active' : 'সক্রিয়' },
                  ].map((u, idx) => (
                    <div key={idx} className="p-3.5 sm:p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-bold text-xs sm:text-sm text-slate-900 truncate">{u.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{u.role} • <span className="font-mono">{u.email}</span></p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap shrink-0">
                        {u.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

{/* TAB 2: STUDENTS                                          */}
          {/* ======================================================== */}
          {activeMenu === 'Students' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-3' : 'flex-col sm:flex-row justify-between items-start sm:items-center gap-3'}`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Institute Student Directory (1,248 Students)' : 'ইনস্টিটিউট শিক্ষার্থী তালিকা (১,২৪৮ জন)'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'All registered students across all active batches and vocational tracks' : 'সকল অ্যাক্টিভ ব্যাচ ও কারিগরি কোর্সের নিবন্ধিত শিক্ষার্থী ডিরেক্টরি'}
                  </p>
                </div>
                <div className={`flex flex-wrap items-center gap-2 ${viewMode === 'mobile' ? 'w-full' : 'w-full sm:w-auto'}`}>
                  <button
                    onClick={() => showToast(isEn ? 'Student registration modal triggered!' : 'নতুন শিক্ষার্থী নিবন্ধন ফর্ম চালু হয়েছে!')}
                    className="flex-1 sm:flex-initial px-3.5 py-2 bg-[#13884D] text-white font-bold rounded-full shadow-xs hover:bg-[#0F7642] transition flex items-center justify-center space-x-1.5 text-xs sm:text-sm whitespace-nowrap cursor-pointer assdi-pill-btn"
                  >
                    <Plus className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{isEn ? 'Add Student' : 'নতুন শিক্ষার্থী'}</span>
                  </button>
                  <button
                    onClick={() => showToast(isEn ? 'Bulk Student CSV export generated!' : 'শিক্ষার্থী তালিকা CSV এক্সপোর্ট সম্পন্ন হয়েছে!')}
                    className="flex-1 sm:flex-initial px-3.5 py-2 bg-slate-100 text-slate-800 font-bold rounded-full hover:bg-slate-200 transition flex items-center justify-center space-x-1.5 text-xs sm:text-sm whitespace-nowrap cursor-pointer assdi-pill-btn"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{isEn ? 'Export CSV' : 'এক্সপোর্ট CSV'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden assdi-dash-card assdi-enter-up assdi-delay-70">
                <div className={`p-3.5 sm:p-4 border-b border-slate-100 flex ${viewMode === 'mobile' ? 'flex-col items-stretch gap-2.5' : 'flex-col sm:flex-row justify-between items-start sm:items-center gap-3'}`}>
                  <div className={`relative ${viewMode === 'mobile' ? 'w-full' : 'w-full sm:w-72'}`}>
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      placeholder={isEn ? "Search by student name or roll..." : "শিক্ষার্থীর নাম বা রোল দিয়ে খুঁজুন..."}
                      className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-[#13884D]"
                    />
                  </div>
                  <select
                    value={courseFilter}
                    onChange={(e) => setCourseFilter(e.target.value)}
                    className="bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-xl font-semibold outline-none w-full sm:w-auto"
                  >
                    <option value="All">{isEn ? 'All Courses' : 'সকল কোর্স'}</option>
                    <option value="SBMC">{isEn ? 'Small Business Mgmt (SBMC)' : 'স্মল বিজনেস ম্যানেজমেন্ট (SBMC)'}</option>
                    <option value="Design">{isEn ? 'Graphic & Motion Design' : 'গ্রাফিক ও মোশন ডিজাইন'}</option>
                    <option value="Dev">{isEn ? 'Full-Stack Web Dev' : 'ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট'}</option>
                  </select>
                </div>

                {viewMode === 'mobile' ? (
                  /* RESPONSIVE MOBILE CARD STREAM: Zero text cut-off, no horizontal scroll */
                  <div className="divide-y divide-slate-100">
                    {[
                      { id: 'S-1001', name: isEn ? 'Abdullah Al Mamun' : 'আব্দুল্লাহ আল মামুন', course: isEn ? 'SBMC • Batch 01' : 'SBMC • ব্যাচ ০১', att: isEn ? '85%' : '৮৫%', rating: isEn ? '2.0 / 5.0' : '২.০ / ৫.০', risk: true },
                      { id: 'S-1002', name: isEn ? 'Rahat Hasan' : 'রাহাত হাসান', course: isEn ? 'SBMC • Batch 01' : 'SBMC • ব্যাচ ০১', att: isEn ? '100%' : '১০০%', rating: isEn ? '4.8 / 5.0' : '৪.৮ / ৫.০', risk: false },
                      { id: 'S-1003', name: isEn ? 'Mahmudul Haque' : 'মাহমুদুল হক', course: isEn ? 'SBMC • Batch 01' : 'SBMC • ব্যাচ ০১', att: isEn ? '95%' : '৯৫%', rating: isEn ? '4.5 / 5.0' : '৪.৫ / ৫.০', risk: false },
                      { id: 'S-1004', name: isEn ? 'Kamrul Hasan' : 'কামরুল হাসান', course: isEn ? 'Graphic • Batch 02' : 'গ্রাফিক • ব্যাচ ০২', att: isEn ? '92%' : '৯২%', rating: isEn ? '4.2 / 5.0' : '৪.২ / ৫.০', risk: false },
                      { id: 'S-1008', name: isEn ? 'Naim Hossain' : 'নাঈম হোসেন', course: isEn ? 'SBMC • Batch 01' : 'SBMC • ব্যাচ ০১', att: isEn ? '90%' : '৯০%', rating: isEn ? '2.0 / 5.0' : '২.০ / ৫.০', risk: true },
                      { id: 'S-1014', name: isEn ? 'Saiful Islam' : 'সাইফুল ইসলাম', course: isEn ? 'Web Dev • Batch 01' : 'ওয়েব ডেভেলপমেন্ট • ব্যাচ ০১', att: isEn ? '88%' : '৮৮%', rating: isEn ? '2.0 / 5.0' : '২.০ / ৫.০', risk: true },
                      { id: 'S-1021', name: isEn ? 'Hasan Mahmud' : 'হাসান মাহমুদ', course: isEn ? 'Office Apps • Batch 03' : 'অফিস অ্যাপস • ব্যাচ ০৩', att: isEn ? '96%' : '৯৬%', rating: isEn ? '4.7 / 5.0' : '৪.৭ / ৫.০', risk: false },
                    ].map((s, idx) => (
                      <div key={idx} className="p-3.5 space-y-2.5 hover:bg-slate-50/60 transition">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#13884D] font-bold flex items-center justify-center text-xs shrink-0">
                              {s.name.substring(0, 2)}
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-bold text-slate-900 text-xs truncate">{s.name}</h4>
                              <p className="text-[11px] text-slate-500 font-medium truncate">{s.course}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] shrink-0 whitespace-nowrap ${
                            s.risk ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {s.risk ? (isEn ? 'Needs Follow-up' : 'সহায়তা প্রয়োজন') : (isEn ? 'Active' : 'নিয়মিত')}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5 p-2 bg-slate-50 rounded-xl text-center text-xs border border-slate-100">
                          <div>
                            <span className="text-[9px] text-slate-400 font-semibold block">{isEn ? 'Roll ID' : 'রোল আইডি'}</span>
                            <span className="font-mono font-bold text-slate-800 text-[11px] whitespace-nowrap">{s.id}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 font-semibold block">{isEn ? 'Attendance' : 'উপস্থিতি'}</span>
                            <span className="font-bold text-slate-900 text-[11px]">{s.att}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 font-semibold block">{isEn ? 'Rating' : 'রেটিং'}</span>
                            <span className={`font-bold text-[11px] ${s.risk ? 'text-rose-600' : 'text-emerald-700'}`}>
                              {s.rating}
                            </span>
                          </div>
                        </div>

                        <div className="pt-0.5">
                          <button
                            onClick={() => showToast(isEn ? `Loaded profile for ${s.name} (${s.id})` : `${s.name} (${s.id})-এর বিস্তারিত তথ্য দেখানো হচ্ছে`)}
                            className="w-full py-1.5 bg-slate-100 hover:bg-[#13884D] hover:text-white text-slate-700 rounded-xl font-bold text-xs transition text-center"
                          >
                            {isEn ? 'View Profile' : 'বিস্তারিত প্রোফাইল'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* DESKTOP FULL DATA TABLE */
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100 text-[11px]">
                        <tr>
                          <th className="py-3 px-4">{isEn ? 'Roll / ID' : 'রোল / আইডি'}</th>
                          <th className="py-3 px-4">{isEn ? 'Student Name' : 'শিক্ষার্থীর নাম'}</th>
                          <th className="py-3 px-4">{isEn ? 'Course & Batch' : 'কোর্স ও ব্যাচ'}</th>
                          <th className="py-3 px-4">{isEn ? 'Attendance' : 'উপস্থিতি'}</th>
                          <th className="py-3 px-4">{isEn ? 'Comprehension Rating' : 'বোধগম্যতা রেটিং'}</th>
                          <th className="py-3 px-4">{isEn ? 'Status' : 'স্ট্যাটাস'}</th>
                          <th className="py-3 px-4 text-right">{isEn ? 'Actions' : 'অ্যাকশন'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { id: 'S-1001', name: isEn ? 'Abdullah Al Mamun' : 'আব্দুল্লাহ আল মামুন', course: isEn ? 'SBMC • Batch 01' : 'SBMC • ব্যাচ ০১', att: isEn ? '85%' : '৮৫%', rating: isEn ? '2.0 / 5.0' : '২.০ / ৫.০', risk: true },
                          { id: 'S-1002', name: isEn ? 'Rahat Hasan' : 'রাহাত হাসান', course: isEn ? 'SBMC • Batch 01' : 'SBMC • ব্যাচ ০১', att: isEn ? '100%' : '১০০%', rating: isEn ? '4.8 / 5.0' : '৪.৮ / ৫.০', risk: false },
                          { id: 'S-1003', name: isEn ? 'Mahmudul Haque' : 'মাহমুদুল হক', course: isEn ? 'SBMC • Batch 01' : 'SBMC • ব্যাচ ০১', att: isEn ? '95%' : '৯৫%', rating: isEn ? '4.5 / 5.0' : '৪.৫ / ৫.০', risk: false },
                          { id: 'S-1004', name: isEn ? 'Kamrul Hasan' : 'কামরুল হাসান', course: isEn ? 'Graphic • Batch 02' : 'গ্রাফিক • ব্যাচ ০২', att: isEn ? '92%' : '৯২%', rating: isEn ? '4.2 / 5.0' : '৪.২ / ৫.০', risk: false },
                          { id: 'S-1008', name: isEn ? 'Naim Hossain' : 'নাঈম হোসেন', course: isEn ? 'SBMC • Batch 01' : 'SBMC • ব্যাচ ০১', att: isEn ? '90%' : '৯০%', rating: isEn ? '2.0 / 5.0' : '২.০ / ৫.০', risk: true },
                          { id: 'S-1014', name: isEn ? 'Saiful Islam' : 'সাইফুল ইসলাম', course: isEn ? 'Web Dev • Batch 01' : 'ওয়েব ডেভেলপমেন্ট • ব্যাচ ০১', att: isEn ? '88%' : '৮৮%', rating: isEn ? '2.0 / 5.0' : '২.০ / ৫.০', risk: true },
                          { id: 'S-1021', name: isEn ? 'Hasan Mahmud' : 'হাসান মাহমুদ', course: isEn ? 'Office Apps • Batch 03' : 'অফিস অ্যাপস • ব্যাচ ০৩', att: isEn ? '96%' : '৯৬%', rating: isEn ? '4.7 / 5.0' : '৪.৭ / ৫.০', risk: false },
                        ].map((s, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70 transition">
                            <td className="py-3 px-4 font-mono font-bold text-slate-700">{s.id}</td>
                            <td className="py-3 px-4 font-bold text-slate-900">{s.name}</td>
                            <td className="py-3 px-4 text-slate-600">{s.course}</td>
                            <td className="py-3 px-4 font-semibold text-slate-800">{s.att}</td>
                            <td className={`py-3 px-4 font-bold ${s.risk ? 'text-rose-600' : 'text-emerald-700'}`}>
                              {s.rating}
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                                s.risk ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-800'
                              }`}>
                                {s.risk ? (isEn ? 'Needs Follow-up' : 'সহায়তা প্রয়োজন') : (isEn ? 'Active' : 'নিয়মিত')}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                onClick={() => showToast(isEn ? `Loaded profile for ${s.name} (${s.id})` : `${s.name} (${s.id})-এর বিস্তারিত তথ্য লোড হয়েছে!`)}
                                className="px-2.5 py-1 bg-slate-100 hover:bg-[#13884D] hover:text-white rounded-lg font-bold text-[11px] transition"
                              >
                                {isEn ? 'Manage' : 'প্রোফাইল'}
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
          {/* ======================================================== */}
          {/* TAB 3: TEACHERS                                          */}
          {/* ======================================================== */}
          {activeMenu === 'Teachers' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-3' : 'flex-col sm:flex-row justify-between items-start sm:items-center gap-3'}`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Faculty & Instructors (86 Active)' : 'শিক্ষকমণ্ডলী ও প্রশিক্ষকবৃন্দ (৮৬ জন)'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'Faculty allocation, assigned classes, and student satisfaction ratings' : 'প্রশিক্ষক বণ্টন, ক্লাসের শিডিউল ও শিক্ষার্থী মূল্যায়ন রেটিং'}
                  </p>
                </div>
                <button
                  onClick={() => showToast(isEn ? 'Teacher onboarding form opened!' : 'নতুন শিক্ষক নিয়োগ ও পরিচিতি ফর্ম খোলা হয়েছে!')}
                  className="px-4 py-2 bg-[#13884D] text-white font-bold rounded-full shadow-xs hover:bg-[#0F7642] transition flex items-center space-x-1.5 text-xs sm:text-sm shrink-0 whitespace-nowrap cursor-pointer assdi-pill-btn"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isEn ? 'Add New Teacher' : 'নতুন শিক্ষক যোগ করুন'}</span>
                </button>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-3 gap-5'}`}>
                {[
                  { name: isEn ? 'Muhammad Mizanur Rahman' : 'মুহাম্মদ মিজানুর রহমান', code: 'T-204', dept: isEn ? 'Small Business Management' : 'স্মল বিজনেস ম্যানেজমেন্ট', batches: isEn ? 'Batch 01 & 02' : 'ব্যাচ ০১ ও ০২', rating: isEn ? '4.8 / 5.0' : '৪.৮ / ৫.০', classes: isEn ? '28' : '২৮' },
                  { name: isEn ? 'Kamrul Hasan' : 'কামরুল হাসান', code: 'T-205', dept: isEn ? 'Graphic & Motion Design' : 'গ্রাফিক ও মোশন ডিজাইন', batches: isEn ? 'Batch 01, 02 & 03' : 'ব্যাচ ০১, ০২ ও ০৩', rating: isEn ? '4.7 / 5.0' : '৪.৭ / ৫.০', classes: isEn ? '32' : '৩২' },
                  { name: isEn ? 'Engr. Tareq Ahmed' : 'ইঞ্জি. তারেক আহমেদ', code: 'T-206', dept: isEn ? 'Full-Stack Web Dev' : 'ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট', batches: isEn ? 'Batch 01 & 02' : 'ব্যাচ ০১ ও ০২', rating: isEn ? '4.9 / 5.0' : '৪.৯ / ৫.০', classes: isEn ? '24' : '২৪' },
                  { name: isEn ? 'Mahbubur Rahman' : 'মাহবুবুর রহমান', code: 'T-207', dept: isEn ? 'Office Applications' : 'অফিস অ্যাপ্লিকেশন', batches: isEn ? 'Batch 01, 02 & 03' : 'ব্যাচ ০১, ০২ ও ০৩', rating: isEn ? '4.6 / 5.0' : '৪.৬ / ৫.০', classes: isEn ? '36' : '৩৬' },
                  { name: isEn ? 'Syed Abdullah' : 'সৈয়দ আব্দুল্লাহ', code: 'T-208', dept: isEn ? 'AI & Business Automation' : 'এআই ও বিজনেস অটোমেশন', batches: isEn ? 'Batch 01' : 'ব্যাচ ০১', rating: isEn ? '4.9 / 5.0' : '৪.৯ / ৫.০', classes: isEn ? '18' : '১৮' },
                  { name: isEn ? 'Fazlul Karim' : 'ফজলুল করিম', code: 'T-209', dept: isEn ? 'Digital Marketing' : 'ডিজিটাল মার্কেটিং', batches: isEn ? 'Batch 01 & 02' : 'ব্যাচ ০১ ও ০২', rating: isEn ? '4.7 / 5.0' : '৪.৭ / ৫.০', classes: isEn ? '26' : '২৬' },
                ].map((t, idx) => (
                  <div key={idx} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3.5">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-[#13884D] text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0">
                        {t.name.split(' ')[0][0]}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-900 text-xs sm:text-sm truncate">{t.name}</h3>
                        <p className="text-[11px] text-slate-400 font-mono truncate">{t.code} • {t.dept}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 p-2.5 bg-slate-50 rounded-xl text-xs border border-slate-100">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block">{isEn ? 'Assigned Batches' : 'অ্যাসাইনকৃত ব্যাচ'}</span>
                        <span className="font-semibold text-slate-800 text-[11px] truncate block">{t.batches}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block">{isEn ? 'Student Rating' : 'শিক্ষার্থী রেটিং'}</span>
                        <span className="font-black text-emerald-700 text-[11px]">{t.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 pt-1 border-t border-slate-100">
                      <button
                        onClick={() => showToast(isEn ? `Timetable opened for ${t.name}` : `${t.name}-এর ক্লাস রুটিন দেখানো হচ্ছে`)}
                        className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-center transition text-xs"
                      >
                        {isEn ? 'Timetable' : 'ক্লাস রুটিন'}
                      </button>
                      <button
                        onClick={() => showToast(isEn ? `Feedback opened for ${t.name}` : `${t.name}-এর শিক্ষার্থী মূল্যায়ন লোড হয়েছে`)}
                        className="flex-1 py-1.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-center shadow-xs transition text-xs"
                      >
                        {isEn ? 'Feedbacks' : 'ফিডব্যাক'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 4: COURSES                                           */}
          {/* ======================================================== */}
          {activeMenu === 'Courses' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-3' : 'flex-col sm:flex-row justify-between items-start sm:items-center gap-3'}`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Vocational & Tech Courses Directory' : 'কারিগরি ও ভোকেশনাল কোর্সসমূহ'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'Curriculum management, enrolled cohorts, and certification criteria' : 'সিলেবাস ব্যবস্থাপনা, রানিং ব্যাচ ও সনদ প্রদানের মানদণ্ড'}
                  </p>
                </div>
                <button
                  onClick={() => showToast(isEn ? 'Course creation modal opened!' : 'নতুন কোর্স তৈরি ফর্ম খোলা হয়েছে!')}
                  className="px-4 py-2 bg-[#13884D] text-white font-bold rounded-full shadow-xs hover:bg-[#0F7642] transition flex items-center space-x-1.5 text-xs sm:text-sm shrink-0 whitespace-nowrap cursor-pointer assdi-pill-btn"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isEn ? 'Create New Course' : 'নতুন কোর্স তৈরি করুন'}</span>
                </button>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'}`}>
                {[
                  { name: isEn ? 'Small Business Management Course (SBMC)' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC)', code: 'SBMC101', duration: isEn ? '3 Months (30 Sessions)' : '৩ মাস (৩০ সেশন)', students: isEn ? '186' : '১৮৬', batches: isEn ? '6' : '৬', status: isEn ? 'Active' : 'চলমান' },
                  { name: isEn ? 'Graphic & Motion Design' : 'গ্রাফিক ও মোশন ডিজাইন', code: 'DSGN102', duration: isEn ? '4 Months (40 Sessions)' : '৪ মাস (৪০ সেশন)', students: isEn ? '158' : '১৫৮', batches: isEn ? '5' : '৫', status: isEn ? 'Active' : 'চলমান' },
                  { name: isEn ? 'Office Applications & Admin Support' : 'অফিস অ্যাপ্লিকেশন ও অ্যাডমিন সাপোর্ট', code: 'OFAP103', duration: isEn ? '3 Months (30 Sessions)' : '৩ মাস (৩০ সেশন)', students: isEn ? '132' : '১৩২', batches: isEn ? '4' : '৪', status: isEn ? 'Active' : 'চলমান' },
                  { name: isEn ? 'Full-Stack Web Development' : 'ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট', code: 'DEV104', duration: isEn ? '6 Months (60 Sessions)' : '৬ মাস (৬০ সেশন)', students: isEn ? '143' : '১৪৩', batches: isEn ? '5' : '৫', status: isEn ? 'Active' : 'চলমান' },
                  { name: isEn ? 'AI & Business Automation Solutions' : 'এআই ও বিজনেস অটোমেশন সলিউশন', code: 'AUT0105', duration: isEn ? '3 Months (30 Sessions)' : '৩ মাস (৩০ সেশন)', students: isEn ? '121' : '১২১', batches: isEn ? '4' : '৪', status: isEn ? 'Active' : 'চলমান' },
                  { name: isEn ? 'Digital Marketing & E-Commerce' : 'ডিজিটাল মার্কেটিং ও ই-কমার্স', code: 'MKT106', duration: isEn ? '3 Months (30 Sessions)' : '৩ মাস (৩০ সেশন)', students: isEn ? '110' : '১১০', batches: isEn ? '4' : '৪', status: isEn ? 'Active' : 'চলমান' }
                ].map((c, idx) => (
                  <div key={idx} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-3.5">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-slate-100 rounded text-slate-600">{c.code}</span>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">{c.status}</span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{c.name}</h3>
                      <p className="text-xs text-slate-500">{isEn ? 'Duration: ' : 'সময়সীমা: '}{c.duration}</p>
                      <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                        <div className="p-2 bg-slate-50 rounded-xl">
                          <span className="text-[10px] text-slate-400 block font-bold">{isEn ? 'Total Batches' : 'মোট ব্যাচ'}</span>
                          <span className="font-black text-slate-800">{c.batches} {isEn ? 'Batches' : 'টি'}</span>
                        </div>
                        <div className="p-2 bg-slate-50 rounded-xl">
                          <span className="text-[10px] text-slate-400 block font-bold">{isEn ? 'Enrolled Students' : 'নিবন্ধিত শিক্ষার্থী'}</span>
                          <span className="font-black text-emerald-700">{c.students} {isEn ? 'Students' : 'জন'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => showToast(isEn ? `Syllabus editor opened for ${c.name}` : `${c.name}-এর সিলেবাস এডিটর চালু হয়েছে`)}
                        className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-center text-xs transition"
                      >
                        {isEn ? 'Edit Syllabus' : 'সিলেবাস এডিট'}
                      </button>
                      <button
                        onClick={() => showToast(isEn ? `Batch allocation opened for ${c.code}` : `${c.code}-এর ব্যাচ কনফিগারেশন খোলা হয়েছে`)}
                        className="flex-1 py-1.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl text-center shadow-xs text-xs transition"
                      >
                        {isEn ? 'Batch Config' : 'ব্যাচ কনফিগ'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 5: BATCHES                                           */}
          {/* ======================================================== */}
          {activeMenu === 'Batches' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-3' : 'flex-col sm:flex-row justify-between items-start sm:items-center gap-3'}`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Active Batches (28 Batches)' : 'চলমান ব্যাচসমূহ (২৮টি ব্যাচ)'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'Batch progression, schedule coordination, and instructor allocation' : 'ব্যাচ প্রগ্রেস, সময়সূচি সমন্বয় ও প্রশিক্ষক তত্ত্বাবধান'}
                  </p>
                </div>
                <button
                  onClick={() => showToast(isEn ? 'Batch creation modal opened!' : 'নতুন ব্যাচ শুরুর ফর্ম খোলা হয়েছে!')}
                  className="px-4 py-2 bg-[#13884D] text-white font-bold rounded-full shadow-xs hover:bg-[#0F7642] transition flex items-center space-x-1.5 text-xs sm:text-sm shrink-0 whitespace-nowrap cursor-pointer assdi-pill-btn"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isEn ? 'Create New Batch' : 'নতুন ব্যাচ শুরু করুন'}</span>
                </button>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 gap-5'}`}>
                {[
                  { name: 'SBMC-2026-Batch-01', course: isEn ? 'Small Business Management Course' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স', instructor: isEn ? 'Muhammad Mizanur Rahman' : 'মুহাম্মদ মিজানুর রহমান', students: isEn ? '40' : '৪০', completed: 12, total: 30, room: isEn ? 'Room 202' : 'রুম ২০২' },
                  { name: 'SBMC-2026-Batch-02', course: isEn ? 'Small Business Management Course' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স', instructor: isEn ? 'Muhammad Mizanur Rahman' : 'মুহাম্মদ মিজানুর রহমান', students: isEn ? '38' : '৩৮', completed: 8, total: 30, room: isEn ? 'Room 102' : 'রুম ১০২' },
                  { name: 'DSGN-2026-Batch-01', course: isEn ? 'Graphic & Motion Design' : 'গ্রাফিক ও মোশন ডিজাইন', instructor: isEn ? 'Kamrul Hasan' : 'কামরুল হাসান', students: isEn ? '35' : '৩৫', completed: 18, total: 40, room: isEn ? 'Lab 01' : 'ল্যাব ০১' },
                  { name: 'DEV-2026-Batch-01', course: isEn ? 'Full-Stack Web Development' : 'ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট', instructor: isEn ? 'Engr. Tareq Ahmed' : 'ইঞ্জি. তারেক আহমেদ', students: isEn ? '32' : '৩২', completed: 25, total: 60, room: isEn ? 'Lab 02' : 'ল্যাব ০২' },
                ].map((b, idx) => (
                  <div key={idx} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">{isEn ? 'Active' : 'চলমান'}</span>
                        <h3 className="font-bold text-slate-900 text-xs sm:text-sm mt-1">{b.name}</h3>
                        <p className="text-xs text-slate-500">{b.course}</p>
                      </div>
                      <span className="text-xs sm:text-sm font-black text-emerald-700">{b.students} {isEn ? 'Students' : 'জন'}</span>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl space-y-1 text-xs border border-slate-100">
                      <div className="flex justify-between">
                        <span className="text-slate-400">{isEn ? 'Instructor:' : 'প্রশিক্ষক:'}</span>
                        <span className="font-bold text-slate-800">{b.instructor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">{isEn ? 'Location:' : 'স্থান:'}</span>
                        <span className="font-semibold text-slate-700">{b.room}</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-slate-600">
                          {isEn ? `Progress: ${b.completed} / ${b.total} Sessions` : `অগ্রগতি: ${toBnDigits(b.completed)} / ${toBnDigits(b.total)} সেশন সম্পন্ন`}
                        </span>
                        <span className="font-bold text-emerald-700">
                          {isEn ? `${Math.round((b.completed / b.total) * 100)}%` : `${toBnDigits(Math.round((b.completed / b.total) * 100))}%`}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div style={{ width: `${(b.completed / b.total) * 100}%` }} className="h-full bg-[#13884D] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 6: CLASSES                                           */}
          {/* ======================================================== */}
          {activeMenu === 'Classes' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Institute Master Timetable & Room Occupancy' : 'ইনস্টিটিউট মাস্টার টাইমটেবিল ও ক্লাসরুম বরাদ্দ'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'Live status of classes across Room 101, 102, 202, 203, Lab 1, and Lab 2' : 'রুম ১০১, ১০২, ২০২, ২০৩, ল্যাব ১ ও ২-এর লাইভ ক্লাসের অবস্থা'}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                <div className="p-3.5 sm:p-4 border-b border-slate-100 font-bold text-slate-900 text-xs">
                  {isEn ? "Today's Class Sessions (Saturday, 21 November 2026)" : 'আজকের ক্লাস সেশনসমূহ (শনিবার, ২১ নভেম্বর ২০২৬)'}
                </div>

                {viewMode === 'mobile' ? (
                  /* RESPONSIVE MOBILE CARDS FOR CLASSES */
                  <div className="divide-y divide-slate-100">
                    {[
                      { time: isEn ? '11:00 AM - 01:00 PM' : '১১:০০ – ০১:০০', room: isEn ? 'Room 202' : 'রুম ২০২', batch: 'SBMC-01', topic: isEn ? 'Facebook Ads Campaign & Targeting' : 'ফেসবুক অ্যাডস ক্যাম্পেইন ও টার্গেটিং', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', status: 'Live' },
                      { time: isEn ? '11:00 AM - 01:00 PM' : '১১:০০ – ০১:০০', room: isEn ? 'Lab 01' : 'ল্যাব ০১', batch: 'DSGN-01', topic: isEn ? 'Vector Illustration in Illustrator' : 'ইলাস্ট্রেটরে ভেক্টর ইলাস্ট্রেশন', teacher: isEn ? 'Kamrul Hasan' : 'কামরুল হাসান', status: 'Live' },
                      { time: isEn ? '01:00 PM - 03:00 PM' : '০১:০০ – ০৩:০০', room: isEn ? 'Room 203' : 'রুম ২০৩', batch: 'SBMC-01', topic: isEn ? 'Audience Insight & Retargeting' : 'অডিয়েন্স ইনসাইট ও রিটার্গেটিং', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', status: 'Upcoming' },
                      { time: isEn ? '03:00 PM - 05:00 PM' : '০৩:০০ – ০৫:০০', room: isEn ? 'Room 102' : 'রুম ১০২', batch: 'SBMC-02', topic: isEn ? 'Cash Flow Basics & Ledger' : 'ক্যাশ ফ্লো বেসিকস ও লেজার', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', status: 'Upcoming' },
                      { time: isEn ? '03:00 PM - 05:00 PM' : '০৩:০০ – ০৫:০০', room: isEn ? 'Lab 02' : 'ল্যাব ০২', batch: 'DEV-01', topic: isEn ? 'Next.js App Router Architecture' : 'Next.js অ্যাপ রাউটার আর্কিটেকচার', teacher: isEn ? 'Engr. Tareq Ahmed' : 'ইঞ্জি. তারেক আহমেদ', status: 'Upcoming' },
                    ].map((c, idx) => (
                      <div key={idx} className="p-3.5 space-y-2 hover:bg-slate-50/60 transition">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-slate-800">{c.time}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            c.status === 'Live' ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {c.status === 'Live' ? (isEn ? 'Live' : 'চলমান') : (isEn ? 'Upcoming' : 'আসন্ন')}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-xs">{c.topic}</h4>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                          <span className="font-medium text-emerald-800">{c.room} • {c.batch}</span>
                          <span className="text-slate-600">{c.teacher}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100 text-[11px]">
                        <tr>
                          <th className="py-3 px-4">{isEn ? 'Time' : 'সময়'}</th>
                          <th className="py-3 px-4">{isEn ? 'Room / Lab' : 'রুম / ল্যাব'}</th>
                          <th className="py-3 px-4">{isEn ? 'Course & Batch' : 'কোর্স ও ব্যাচ'}</th>
                          <th className="py-3 px-4">{isEn ? 'Session Topic' : 'সেশন টপিক'}</th>
                          <th className="py-3 px-4">{isEn ? 'Instructor' : 'প্রশিক্ষক'}</th>
                          <th className="py-3 px-4 text-center">{isEn ? 'Status' : 'অবস্থা'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { time: isEn ? '11:00 AM - 01:00 PM' : '১১:০০ – ০১:০০', room: isEn ? 'Room 202' : 'রুম ২০২', batch: 'SBMC-01', topic: isEn ? 'Facebook Ads Campaign & Targeting' : 'ফেসবুক অ্যাডস ক্যাম্পেইন ও টার্গেটিং', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', status: 'Live' },
                          { time: isEn ? '11:00 AM - 01:00 PM' : '১১:০০ – ০১:০০', room: isEn ? 'Lab 01' : 'ল্যাব ০১', batch: 'DSGN-01', topic: isEn ? 'Vector Illustration in Illustrator' : 'ইলাস্ট্রেটরে ভেক্টর ইলাস্ট্রেশন', teacher: isEn ? 'Kamrul Hasan' : 'কামরুল হাসান', status: 'Live' },
                          { time: isEn ? '01:00 PM - 03:00 PM' : '০১:০০ – ০৩:০০', room: isEn ? 'Room 203' : 'রুম ২০৩', batch: 'SBMC-01', topic: isEn ? 'Audience Insight & Retargeting' : 'অডিয়েন্স ইনসাইট ও রিটার্গেটিং', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', status: 'Upcoming' },
                          { time: isEn ? '03:00 PM - 05:00 PM' : '০৩:০০ – ০৫:০০', room: isEn ? 'Room 102' : 'রুম ১০২', batch: 'SBMC-02', topic: isEn ? 'Cash Flow Basics & Ledger' : 'ক্যাশ ফ্লো বেসিকস ও লেজার', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', status: 'Upcoming' },
                          { time: isEn ? '03:00 PM - 05:00 PM' : '০৩:০০ – ০৫:০০', room: isEn ? 'Lab 02' : 'ল্যাব ০২', batch: 'DEV-01', topic: isEn ? 'Next.js App Router Architecture' : 'Next.js অ্যাপ রাউটার আর্কিটেকচার', teacher: isEn ? 'Engr. Tareq Ahmed' : 'ইঞ্জি. তারেক আহমেদ', status: 'Upcoming' },
                        ].map((c, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70 transition">
                            <td className="py-3 px-4 font-mono font-bold text-slate-800">{c.time}</td>
                            <td className="py-3 px-4 font-bold text-emerald-800">{c.room}</td>
                            <td className="py-3 px-4 font-semibold text-slate-700">{c.batch}</td>
                            <td className="py-3 px-4 text-slate-900">{c.topic}</td>
                            <td className="py-3 px-4 text-slate-600">{c.teacher}</td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                c.status === 'Live' ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 text-slate-600'
                              }`}>
                                {c.status === 'Live' ? (isEn ? 'Live' : 'চলমান') : (isEn ? 'Upcoming' : 'আসন্ন')}
                              </span>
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
          {/* TAB 7: ATTENDANCE                                        */}
          {/* ======================================================== */}
          {activeMenu === 'Attendance' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-3' : 'flex-col sm:flex-row justify-between items-start sm:items-center gap-3'}`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Institute-wide Attendance & Security Audit' : 'ইনস্টিটিউটব্যাপী সার্বিক হাজিরা ও নিরাপত্তা অডিট'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? '94.2% Overall Attendance • Dynamic QR Proxy Protection Active' : '৯৪.২% সামগ্রিক উপস্থিতি • ডাইনামিক QR ও প্রক্সি প্রতিরোধ সক্রিয়'}
                  </p>
                </div>
                <button
                  onClick={() => showToast(isEn ? 'Attendance summary export generated!' : 'হাজিরা শিট এক্সপোর্ট প্রস্তুত হয়েছে!')}
                  className="px-4 py-2 bg-[#13884D] text-white font-bold rounded-full shadow-xs hover:bg-[#0F7642] transition flex items-center space-x-1.5 text-xs sm:text-sm shrink-0 whitespace-nowrap cursor-pointer assdi-pill-btn"
                >
                  <Download className="w-4 h-4" />
                  <span>{isEn ? 'Download Attendance Sheet' : 'হাজিরা শিট ডাউনলোড'}</span>
                </button>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-2 gap-2.5' : 'grid-cols-2 sm:grid-cols-4 gap-4'}`}>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 text-center">
                  <span className="text-[10px] sm:text-[11px] text-slate-400 block font-bold truncate">{isEn ? 'Total Students Today' : 'আজকের মোট শিক্ষার্থী'}</span>
                  <span className="text-lg sm:text-xl font-black text-slate-900">{isEn ? '412 Enrolled' : '৪১২ জন নিবন্ধিত'}</span>
                </div>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-emerald-200 text-center">
                  <span className="text-[10px] sm:text-[11px] text-emerald-600 block font-bold truncate">{isEn ? 'Present (QR Verified)' : 'উপস্থিত (যাচাইকৃত)'}</span>
                  <span className="text-lg sm:text-xl font-black text-emerald-700">{isEn ? '388 (94.2%)' : '৩৮৮ জন (৯৪.২%)'}</span>
                </div>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-rose-200 text-center">
                  <span className="text-[10px] sm:text-[11px] text-rose-600 block font-bold truncate">{isEn ? 'Absent' : 'অনুপস্থিত'}</span>
                  <span className="text-lg sm:text-xl font-black text-rose-600">{isEn ? '24 (5.8%)' : '২৪ জন (৫.৮%)'}</span>
                </div>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-amber-200 text-center">
                  <span className="text-[10px] sm:text-[11px] text-amber-600 block font-bold truncate">{isEn ? 'Proxy Attempts Blocked' : 'প্রক্সি প্রতিহত'}</span>
                  <span className="text-lg sm:text-xl font-black text-amber-700">{isEn ? '0 Attempts' : '০টি (সুরক্ষিত)'}</span>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 8: FEEDBACK                                          */}
          {/* ======================================================== */}
          {activeMenu === 'Feedback' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Institute Feedback & Topic Comprehension Index' : 'শিক্ষার্থী ফিডব্যাক ও বিষয়ভিত্তিক বোধগম্যতা'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'Real-time aggregate understanding scores across all courses' : 'সকল কোর্সের শিক্ষার্থীদের রিয়েল-টাইম অনুধাবন ও রেটিং'}
                </p>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-3 gap-5'}`}>
                {[
                  { course: isEn ? 'Small Business Mgmt (SBMC)' : 'স্মল বিজনেস ম্যানেজমেন্ট (SBMC)', score: isEn ? '4.2 / 5.0' : '৪.২ / ৫.০', pct: isEn ? '84%' : '৮৪%', feedbackCount: isEn ? '154' : '১৫৪', alert: isEn ? '3 students flagged for Facebook Ads assistance' : '৩ জন শিক্ষার্থী ফেসবুক অ্যাডসে অতিরিক্ত সহায়তা চায়' },
                  { course: isEn ? 'Graphic & Motion Design' : 'গ্রাফিক ও মোশন ডিজাইন', score: isEn ? '4.7 / 5.0' : '৪.৭ / ৫.০', pct: isEn ? '94%' : '৯৪%', feedbackCount: isEn ? '142' : '১৪২', alert: isEn ? 'High comprehension across all batches' : 'সকল ব্যাচে উচ্চ বোধগম্যতা বজায় আছে' },
                  { course: isEn ? 'Full-Stack Web Dev' : 'ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট', score: isEn ? '4.5 / 5.0' : '৪.৫ / ৫.০', pct: isEn ? '90%' : '৯০%', feedbackCount: isEn ? '128' : '১২৮', alert: isEn ? 'API Authentication review requested' : 'এপিআই প্রমাণীকরণ বিষয়ের রিভিশন প্রস্তাবিত' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3">
                    <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{item.course}</h3>
                    <div className="p-3 bg-emerald-50 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-xl sm:text-2xl font-black text-emerald-800">{item.score}</span>
                        <span className="text-xs text-emerald-700 block font-semibold">{item.pct} {isEn ? 'Comprehension' : 'বোধগম্যতা'}</span>
                      </div>
                      <span className="text-[11px] text-slate-500 font-semibold">{item.feedbackCount} {isEn ? 'Feedbacks' : 'টি মতামত'}</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg text-xs text-slate-600 border border-slate-100">
                      <strong>{isEn ? 'Note:' : 'পর্যবেক্ষণ:'}</strong> {item.alert}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 9: HELP REQUESTS                                     */}
          {/* ======================================================== */}
          {activeMenu === 'Help Requests' && (
            <div className="space-y-6">
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-3' : 'flex-col sm:flex-row justify-between items-start sm:items-center gap-3'}`}>
                <div>
                  <h2 className="text-base font-black text-slate-900">
                    {isEn ? 'Central Help Request Queue (12 Total, 3 Urgent)' : 'হেল্প রিকোয়েস্ট কিউ (১২টি মোট, ৩টি জরুরি)'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'Escalated tickets requiring 1-on-1 instructor or teaching assistant intervention' : 'শিক্ষক বা সহায়তাকারীর বিশেষ সহায়তা প্রয়োজন এমন শিক্ষার্থীদের তালিকা'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full font-bold text-xs whitespace-nowrap">{isEn ? '3 Urgent' : '৩টি জরুরি'}</span>
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full font-bold text-xs whitespace-nowrap">{isEn ? '6 Pending' : '৬টি পেন্ডিং'}</span>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs whitespace-nowrap">{isEn ? '3 In Progress' : '৩টি চলমান'}</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'TKT-101', student: isEn ? 'Abdullah Al Mamun (S-1001)' : 'আব্দুল্লাহ আল মামুন (S-1001)', batch: 'SBMC-01', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', topic: isEn ? 'Facebook Pixel Setup Code' : 'ফেসবুক পিক্সেল কোড সেটআপে সমস্যা', priority: isEn ? 'Urgent' : 'জরুরি', status: 'Pending' },
                  { id: 'TKT-102', student: isEn ? 'Naim Hossain (S-1008)' : 'নাঈম হোসেন (S-1008)', batch: 'SBMC-01', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', topic: isEn ? 'Campaign Budget Optimization formula' : 'বাজেট অপটিমাইজেশন ফর্মুলা', priority: isEn ? 'Pending' : 'পেন্ডিং', status: 'Pending' },
                  { id: 'TKT-103', student: isEn ? 'Saiful Islam (S-1014)' : 'সাইফুল ইসলাম (S-1014)', batch: 'SBMC-01', teacher: isEn ? 'Mizanur Rahman' : 'মিজানুর রহমান', topic: isEn ? 'Audience Lookalike data source' : 'লুকঅ্যালাইক অডিয়েন্স ডেটা সোর্স', priority: isEn ? 'Pending' : 'পেন্ডিং', status: 'In Progress' },
                  { id: 'TKT-104', student: isEn ? 'Kamrul Islam (S-1044)' : 'কামরুল ইসলাম (S-1044)', batch: 'DEV-01', teacher: isEn ? 'Engr. Tareq Ahmed' : 'ইঞ্জি. তারেক আহমেদ', topic: isEn ? 'PostgreSQL connection timeout in Docker' : 'পোস্টগ্রেস ডকার কানেকশন টাইমআউট', priority: isEn ? 'Urgent' : 'জরুরি', status: 'Pending' },
                ].map((t, idx) => {
                  const delayCls = ['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4];
                  return (
                  <div key={idx} className={`bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 assdi-dash-card assdi-enter-up ${delayCls}`}>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500">{t.id}</span>
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{t.student}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                          t.priority === 'Urgent' || t.priority === 'জরুরি' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {t.priority}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{t.topic} • <strong>{t.batch}</strong> • {isEn ? 'Assigned: ' : 'প্রশিক্ষক: '}{t.teacher}</p>
                    </div>

                    <div className="flex items-center space-x-2 w-full sm:w-auto">
                      <button
                        onClick={() => showToast(isEn ? `Ticket ${t.id} assigned to Teacher Assistant!` : `টিকেট ${t.id} সহায়তাকারীকে দায়িত্ব দেওয়া হয়েছে!`)}
                        className="w-full sm:w-auto px-3.5 py-1.5 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-full text-xs transition text-center whitespace-nowrap cursor-pointer assdi-pill-btn"
                      >
                        {isEn ? 'Assign TA' : 'টিএ নিয়োগ করুন'}
                      </button>
                    </div>
                  </div>
                );
                })}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 10: REPORTS                                          */}
          {/* ======================================================== */}
          {activeMenu === 'Reports' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Institute Reporting & Compliance Center' : 'ইনস্টিটিউট রিপোর্ট ও পারফরম্যান্স আর্কাইভ'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'Export operational, attendance, and vocational performance data' : 'হাজিরা, একাডেমিক অগ্রগতি ও ফলাফল সংক্রান্ত অফিসিয়াল রিপোর্ট'}
                </p>
              </div>

              <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'}`}>
                {[
                  { title: isEn ? 'Monthly Executive Attendance Report' : 'মাসিক উপস্থিতি ও হাজিরা রিপোর্ট', format: isEn ? 'PDF & Excel' : 'পিডিএফ ও এক্সেল', desc: isEn ? 'Comprehensive institute-wide student attendance analytics for leadership' : 'প্রতিষ্ঠান কর্তৃপক্ষের জন্য সার্বিক শিক্ষার্থী উপস্থিতির বিস্তারিত বিশ্লেষণ' },
                  { title: isEn ? 'Student Learning Outcome (SLO) Report' : 'শিক্ষার্থী শিখনফল ও বোধগম্যতা রিপোর্ট', format: isEn ? 'PDF Document' : 'পিডিএফ ডকুমেন্ট', desc: isEn ? 'Topic-by-topic comprehension rates and teacher performance index' : 'বিষয়ভিত্তিক বোধগম্যতা হার ও কোর্স মূল্যায়ন সূচক' },
                  { title: isEn ? 'Batch Graduation Readiness Audit' : 'ব্যাচ সম্পন্ন ও সনদ পাওয়ার যোগ্যতা তালিকা', format: isEn ? 'Excel File' : 'এক্সেল ফাইল', desc: isEn ? 'List of students meeting the 80% attendance & feedback completion criteria' : '৮০% উপস্থিতি ও ফিডব্যাক সম্পন্নকারী যোগ্য শিক্ষার্থীদের তালিকা' },
                ].map((r, idx) => {
                  const delayCls = ['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140'][idx % 3];
                  return (
                  <div key={idx} className={`bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-4 assdi-dash-card assdi-enter-up ${delayCls}`}>
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{r.title}</h3>
                      <p className="text-xs text-slate-500">{r.desc}</p>
                      <p className="text-[10px] text-slate-400 font-semibold pt-1">{isEn ? 'Format: ' : 'ফরম্যাট: '}{r.format}</p>
                    </div>
                    <button
                      onClick={() => showToast(isEn ? `"${r.title}" export started successfully!` : `"${r.title}" ডাউনলোড শুরু হয়েছে!`)}
                      className="w-full py-2 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-full shadow-xs transition flex items-center justify-center space-x-2 text-xs whitespace-nowrap cursor-pointer assdi-pill-btn"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Download Report' : 'রিপোর্ট ডাউনলোড'}</span>
                    </button>
                  </div>
                );
                })}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 11: ANNOUNCEMENTS                                    */}
          {/* ======================================================== */}
          {activeMenu === 'Announcements' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Broadcast Notice Board & Announcements' : 'নোটিশ বোর্ড ও জরুরি বিজ্ঞপ্তি'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'Publish official updates to all student and teacher dashboards instantly' : 'সকল শিক্ষার্থী ও শিক্ষকের ড্যাশবোর্ডে তাৎক্ষণিক প্রাতিষ্ঠানিক বার্তা প্রকাশ'}
                </p>
              </div>

              {/* Notice Composer */}
              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3">
                <h3 className="font-bold text-xs text-slate-900">
                  {isEn ? 'Compose & Broadcast New Notice' : 'নতুন নোটিশ তৈরি ও সম্প্রচার করুন'}
                </h3>
                <form onSubmit={handlePublishNotice} className="space-y-3">
                  <textarea
                    rows={3}
                    value={announcementText}
                    onChange={(e) => setAnnouncementText(e.target.value)}
                    placeholder={isEn ? "Write detailed announcement here..." : "নোটিশের বিস্তারিত লিখুন..."}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:bg-white focus:border-[#13884D]"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-xs transition flex items-center space-x-2 text-xs"
                    >
                      <Megaphone className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Publish Notice' : 'নোটিশ প্রকাশ করুন'}</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Published Notices */}
              <div className="space-y-3">
                {announcements.map((a) => (
                  <div key={a.id} className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 bg-rose-50 text-rose-700 font-bold rounded text-[10px]">
                          {a.priority === 'High' ? (isEn ? 'High' : 'জরুরি') : (isEn ? 'Normal' : 'সাধারণ')}
                        </span>
                        <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{a.title}</h4>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {isEn ? 'Audience: ' : 'উদ্দেশ্য: '}{a.audience} • {isEn ? 'Published: ' : 'প্রকাশিত: '}{a.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 12: SETTINGS                                         */}
          {/* ======================================================== */}
          {activeMenu === 'Settings' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Institute Master Settings & Security' : 'ইনস্টিটিউট মাস্টার সেটিংস ও সিস্টেম কনফিগ'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'System configuration, QR expiration window, and access control' : 'নিরাপত্তা প্যারামিটার, QR কোড মেয়াদ ও এক্সেস কন্ট্রোল'}
                </p>
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4 max-w-2xl">
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      {isEn ? 'Institute Name' : 'ইনস্টিটিউটের নাম'}
                    </label>
                    <input
                      type="text"
                      defaultValue="As-Sunnah Skill Development Institute (ASSDI)"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      {isEn ? 'Dynamic QR Validity (Seconds)' : 'QR কোড পরিবর্তনের সময় (সেকেন্ড)'}
                    </label>
                    <input
                      type="number"
                      defaultValue="30"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      {isEn ? 'Minimum Passing Attendance Rate (%)' : 'ন্যূনতম উপস্থিতি পাসের হার (%)'}
                    </label>
                    <input
                      type="number"
                      defaultValue="80"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => showToast(isEn ? 'Master configuration updated successfully!' : 'সিস্টেম সেটিংস সফলভাবে সংরক্ষিত হয়েছে!')}
                    className="px-5 py-2 bg-[#13884D] hover:bg-[#0F7642] text-white font-bold rounded-xl shadow-xs transition text-xs"
                  >
                    {isEn ? 'Save Changes' : 'সেটিংস সংরক্ষণ করুন'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 13: AUDIT LOGS                                       */}
          {/* ======================================================== */}
          {activeMenu === 'Audit Logs' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-black text-slate-900">
                  {isEn ? 'Security & Access Audit Logs' : 'নিরাপত্তা ও কার্যক্রম অডিট লগ'}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {isEn ? 'Immutable audit trail of administrator, teacher, and student auth events' : 'QR হাজিরা, লগইন ও প্রশাসনিক কার্যক্রমের অপরিবর্তনযোগ্য হিস্ট্রি'}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                {viewMode === 'mobile' ? (
                  /* RESPONSIVE MOBILE AUDIT CARDS */
                  <div className="divide-y divide-slate-100">
                    {[
                      { time: isEn ? '2026-11-22 09:44:52' : toBnDigits('2026-11-22 09:44:52'), user: 'naim@assdi.org', role: isEn ? 'ADMIN' : 'অ্যাডমিন', action: isEn ? 'DASHBOARD_LOGIN_SUCCESS' : 'ড্যাশবোর্ড লগইন সম্পন্ন', ip: '192.168.1.10', status: isEn ? 'SUCCESS' : 'সফল' },
                      { time: isEn ? '2026-11-22 09:35:10' : toBnDigits('2026-11-22 09:35:10'), user: 'mizanur@assdi.org', role: isEn ? 'TEACHER' : 'শিক্ষক', action: isEn ? 'QR_SESSION_PROJECTED (SBMC-01)' : 'লাইভ QR প্রজেকশন চালু (SBMC-01)', ip: '192.168.1.42', status: isEn ? 'SUCCESS' : 'সফল' },
                      { time: isEn ? '2026-11-22 09:36:04' : toBnDigits('2026-11-22 09:36:04'), user: 'S-1001', role: isEn ? 'STUDENT' : 'শিক্ষার্থী', action: isEn ? 'QR_ATTENDANCE_RECORDED' : 'QR হাজিরা রেকর্ডভুক্ত', ip: '10.0.0.12', status: isEn ? 'SUCCESS' : 'সফল' },
                      { time: isEn ? '2026-11-22 09:36:20' : toBnDigits('2026-11-22 09:36:20'), user: 'S-1001', role: isEn ? 'STUDENT' : 'শিক্ষার্থী', action: isEn ? 'FAST_FEEDBACK_SUBMITTED' : 'ফিডব্যাক জমা দেওয়া হয়েছে', ip: '10.0.0.12', status: isEn ? 'SUCCESS' : 'সফল' },
                      { time: isEn ? '2026-11-22 09:38:00' : toBnDigits('2026-11-22 09:38:00'), user: 'system_bot', role: isEn ? 'SYSTEM' : 'সিস্টেম', action: isEn ? 'AUTO_ROTATE_QR_SECRET' : 'QR সিক্রেট অটো রোটেশন', ip: '127.0.0.1', status: isEn ? 'SUCCESS' : 'সফল' },
                    ].map((log, idx) => (
                      <div key={idx} className="p-3.5 space-y-1.5 hover:bg-slate-50/60 transition">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-xs">{log.user}</span>
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">
                            {log.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 font-medium">{log.action}</p>
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-0.5">
                          <span>{log.role} • {log.ip}</span>
                          <span>{log.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100 text-[11px]">
                        <tr>
                          <th className="py-3 px-4">{isEn ? 'Timestamp' : 'সময়'}</th>
                          <th className="py-3 px-4">{isEn ? 'User' : 'ইউজার'}</th>
                          <th className="py-3 px-4">{isEn ? 'Role' : 'রোল'}</th>
                          <th className="py-3 px-4">{isEn ? 'Action' : 'কার্যক্রম'}</th>
                          <th className="py-3 px-4">{isEn ? 'IP Address' : 'আইপি ঠিকানা'}</th>
                          <th className="py-3 px-4 text-center">{isEn ? 'Status' : 'স্ট্যাটাস'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { time: isEn ? '2026-11-22 09:44:52' : toBnDigits('2026-11-22 09:44:52'), user: 'naim@assdi.org', role: isEn ? 'ADMIN' : 'অ্যাডমিন', action: isEn ? 'DASHBOARD_LOGIN_SUCCESS' : 'ড্যাশবোর্ড লগইন সম্পন্ন', ip: '192.168.1.10', status: isEn ? 'SUCCESS' : 'সফল' },
                          { time: isEn ? '2026-11-22 09:35:10' : toBnDigits('2026-11-22 09:35:10'), user: 'mizanur@assdi.org', role: isEn ? 'TEACHER' : 'শিক্ষক', action: isEn ? 'QR_SESSION_PROJECTED (SBMC-01)' : 'লাইভ QR প্রজেকশন চালু (SBMC-01)', ip: '192.168.1.42', status: isEn ? 'SUCCESS' : 'সফল' },
                          { time: isEn ? '2026-11-22 09:36:04' : toBnDigits('2026-11-22 09:36:04'), user: 'S-1001', role: isEn ? 'STUDENT' : 'শিক্ষার্থী', action: isEn ? 'QR_ATTENDANCE_RECORDED' : 'QR হাজিরা রেকর্ডভুক্ত', ip: '10.0.0.12', status: isEn ? 'SUCCESS' : 'সফল' },
                          { time: isEn ? '2026-11-22 09:36:20' : toBnDigits('2026-11-22 09:36:20'), user: 'S-1001', role: isEn ? 'STUDENT' : 'শিক্ষার্থী', action: isEn ? 'FAST_FEEDBACK_SUBMITTED' : 'ফিডব্যাক জমা দেওয়া হয়েছে', ip: '10.0.0.12', status: isEn ? 'SUCCESS' : 'সফল' },
                          { time: isEn ? '2026-11-22 09:38:00' : toBnDigits('2026-11-22 09:38:00'), user: 'system_bot', role: isEn ? 'SYSTEM' : 'সিস্টেম', action: isEn ? 'AUTO_ROTATE_QR_SECRET' : 'QR সিক্রেট অটো রোটেশন', ip: '127.0.0.1', status: isEn ? 'SUCCESS' : 'সফল' },
                        ].map((log, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70 transition">
                            <td className="py-3 px-4 font-mono text-slate-500 text-[11px]">{log.time}</td>
                            <td className="py-3 px-4 font-bold text-slate-900">{log.user}</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-700">
                                {log.role}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-mono text-[11px] text-slate-700">{log.action}</td>
                            <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{log.ip}</td>
                            <td className="py-3 px-4 text-center">
                              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[10px]">
                                {log.status}
                              </span>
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
        </main>
      </div>

      {/* ======================================================== */}
      {/* 3. MOBILE BOTTOM NAVIGATION BAR                          */}
      {/* Anchored inside the phone simulator or fixed on native   */}
      {/* ======================================================== */}
      <nav className={`${viewMode === 'mobile' ? 'shrink-0' : 'fixed bottom-0 left-0 right-0 sm:hidden'} z-40 bg-white border-t border-slate-200/90 shadow-lg`}>
        <div className="grid grid-cols-5 h-16">
          {[
            { id: 'Dashboard', label: isEn ? 'Dashboard' : 'ড্যাশবোর্ড', icon: LayoutDashboard },
            { id: 'Students', label: isEn ? 'Students' : 'শিক্ষার্থী', icon: GraduationCap },
            { id: 'Attendance', label: isEn ? 'Attendance' : 'হাজিরা', icon: UserCheck },
            { id: 'Reports', label: isEn ? 'Reports' : 'রিপোর্ট', icon: BarChart2 },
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
                className={`flex flex-col items-center justify-center transition-colors cursor-pointer assdi-pill-btn ${
                  isActive
                    ? 'text-[#13884D] font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <div className={`p-1 rounded-full ${isActive ? 'bg-emerald-100 text-[#13884D]' : ''}`}>
                  <Icon className={`w-4 h-4 ${isActive ? 'stroke-[2.5]' : ''}`} />
                </div>
                <span className="text-[10px] mt-0.5 truncate">{item.label}</span>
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
</div>
  );
}