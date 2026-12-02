#!/usr/bin/env python3
import sys

content = '''\'use client\';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AsSunnahLogo } from '../../../components/as-sunnah-logo';
import { LanguageToggle } from '../../../components/language-toggle';
import { ApiClient } from '../../../lib/api-client';
import { formatNum, formatPercent, toBnDigits } from '../../../lib/format';
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  GraduationCap,
  TrendingUp,
  Headphones,
  UserCheck,
  FileText,
  BarChart2,
  Settings,
  Search,
  Bell,
  LogOut,
  ChevronRight,
  ChevronDown,
  Filter,
  Calendar,
  Users,
  Clock,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  Send,
  X,
  Menu,
  Smartphone,
  Monitor,
  RefreshCw,
  ArrowRight,
  ShieldAlert,
  Eye,
  Star,
  Download,
  User,
  ShieldCheck,
  Phone,
  Mail,
  Award,
  Lock,
  Activity,
  Check,
} from 'lucide-react';

export default function ObserverDashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState('Overview');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('desktop');
  const [activeModalTeacher, setActiveModalTeacher] = useState<any | null>(null);

  // 7 Filter Strip States
  const [selectedCourse, setSelectedCourse] = useState('SBMC');
  const [selectedBatch, setSelectedBatch] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState('All');
  const [selectedDateRange, setSelectedDateRange] = useState('This Month');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedAttendanceStatus, setSelectedAttendanceStatus] = useState('All');
  const [selectedHelpStatus, setSelectedHelpStatus] = useState('All');

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') {
      setLang(saved);
    }
  }, []);

  const isEn = lang === 'en';

  const handleLogout = () => {
    ApiClient.clearToken();
    router.push('/login');
  };

  // Sidebar navigation items matching the reference mockup
  const navItems = [
    { id: 'Overview', name: isEn ? 'Course Overview' : 'কোর্স ওভারভিউ', icon: LayoutDashboard },
    { id: 'Batches', name: isEn ? 'Assigned Batches' : 'নির্ধারিত ব্যাচসমূহ', icon: Layers },
    { id: 'Teachers', name: isEn ? 'Teacher Monitoring' : 'শিক্ষক মনিটরিং', icon: GraduationCap },
    { id: 'Attendance', name: isEn ? 'Attendance Analytics' : 'হাজিরা অ্যানালিটিক্স', icon: UserCheck },
    { id: 'HelpRequests', name: isEn ? 'Help Requests' : 'সহায়তা রিকোয়েস্ট', icon: Headphones },
    { id: 'Reports', name: isEn ? 'Academic Reports' : 'একাডেমিক রিপোর্ট', icon: BarChart2 },
    { id: 'Students', name: isEn ? 'Students Requiring Attention' : 'ঝুঁকিপূর্ণ শিক্ষার্থী', icon: AlertTriangle },
    { id: 'Preferences', name: isEn ? 'Preferences' : 'সেটিংস ও অডিট', icon: Settings },
  ];

  // 8 Core KPI Metrics matching the reference image exactly
  const kpiData = {
    totalStudents: 480,
    totalStudentsTrend: '+12',
    totalBatches: 8,
    totalBatchesTrend: '+1',
    totalTeachers: 16,
    totalTeachersTrend: '+1',
    todaysClasses: 4,
    todaysClassesBadge: isEn ? '→ On Schedule' : '→ শিডিউল অনুযায়ী',
    overallAttendance: 92.5,
    attendanceTrend: '+1.2%',
    learningProgress: 84.7,
    progressTrend: '+2.1%',
    totalHelpRequests: 18,
    helpTrend: '+3',
    pendingHelpRequests: 6,
    pendingBadge: isEn ? 'Action Needed' : 'পদক্ষেপ প্রয়োজন',
  };

  // Batch-wise Performance Bar Chart Data (with exact percentage labels)
  const batchPerformance = [
    { batch: 'SBMC-01', attendance: 96, progress: 90 },
    { batch: 'SBMC-02', attendance: 94, progress: 88 },
    { batch: 'SBMC-03', attendance: 92, progress: 84 },
    { batch: 'SBMC-04', attendance: 95, progress: 87 },
  ];

  // Teacher-wise Performance Table Data matching the reference image
  const teacherPerformance = [
    {
      id: 'T-101',
      name: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
      assignedBatches: 'SBMC-01, SBMC-02',
      attendance: 95.0,
      progress: 88.5,
      rating: 4.8,
      status: 'Active',
    },
    {
      id: 'T-102',
      name: isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ',
      assignedBatches: 'SBMC-03',
      attendance: 93.0,
      progress: 85.2,
      rating: 4.7,
      status: 'Active',
    },
    {
      id: 'T-103',
      name: isEn ? 'Nurul Islam' : 'নুরুল ইসলাম',
      assignedBatches: 'SBMC-04',
      attendance: 92.0,
      progress: 83.7,
      rating: 4.6,
      status: 'Active',
    },
  ];

  // Bottom Card 1: Help Request Queue Data
  const helpRequestQueue = [
    {
      id: 'HQ-101',
      topic: isEn ? 'Need help with Python topic' : 'পাইথন টপিকে সহায়তা প্রয়োজন',
      time: isEn ? '2h ago' : '২ ঘণ্টা আগে',
      status: isEn ? 'Pending' : 'পেন্ডিং',
      color: 'amber',
    },
    {
      id: 'HQ-102',
      topic: isEn ? 'Query about assignment' : 'অ্যাসাইনমেন্ট সংক্রান্ত প্রশ্ন',
      time: isEn ? '5h ago' : '৫ ঘণ্টা আগে',
      status: isEn ? 'In Progress' : 'চলমান',
      color: 'blue',
    },
    {
      id: 'HQ-103',
      topic: isEn ? 'Attendance issue' : 'হাজিরা সংক্রান্ত আপত্তি',
      time: isEn ? '1 day ago' : '১ দিন আগে',
      status: isEn ? 'Resolved' : 'সমাধানকৃত',
      color: 'emerald',
    },
  ];

  // Bottom Card 2: Repeated Absence Data
  const repeatedAbsences = [
    { name: isEn ? 'Farhan Ahmed' : 'ফারহান আহমেদ', count: 5, badgeColor: 'bg-rose-100 text-rose-700' },
    { name: isEn ? 'Mehedi Hasan' : 'মেহেদী হাসান', count: 4, badgeColor: 'bg-amber-100 text-amber-700' },
    { name: isEn ? 'Sumaiya Akter' : 'সুমাইয়া আক্তার', count: 3, badgeColor: 'bg-sky-100 text-sky-700' },
  ];

  // Bottom Card 3: Students Requiring Attention Data
  const attentionStudents = [
    { name: isEn ? 'Rafiq Hasan' : 'রফিক হাসান', desc: isEn ? 'Low Progress (42%)' : 'শিখন অগ্রগতি কম (৪২%)', progress: 42, color: 'bg-amber-500' },
    { name: isEn ? 'Ayesha Rahman' : 'আয়েশা রহমান', desc: isEn ? 'Missed 3 Classes' : 'টানা ৩ ক্লাস অনুপস্থিত', progress: 30, color: 'bg-rose-500' },
    { name: isEn ? 'Md. Al Amin' : 'মোঃ আল আমিন', desc: isEn ? 'Needs Help' : 'শিক্ষকের সহায়তা প্রয়োজন', progress: 55, color: 'bg-[#13884D]' },
  ];

  // Bottom Card 4: Teacher Follow-up Required Data
  const followUpRequired = [
    { batch: 'SBMC-01', issue: isEn ? 'Help Request pending' : 'সহায়তা রিকোয়েস্ট অনিষ্পন্ন', time: isEn ? '2h ago' : '২ ঘণ্টা আগে', color: 'bg-amber-500' },
    { batch: 'SBMC-03', issue: isEn ? 'Low Attendance' : 'কম উপস্থিতি শনাক্ত', time: isEn ? '4h ago' : '৪ ঘণ্টা আগে', color: 'bg-rose-500' },
    { batch: 'SBMC-04', issue: isEn ? 'Poor Progress' : 'শিখন অগ্রগতি ধীরগতি', time: isEn ? '1 day ago' : '১ দিন আগে', color: 'bg-emerald-500' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F8F5] flex flex-col font-sans text-slate-800 antialiased selection:bg-[#13884D] selection:text-white">
      
      {/* ======================================================== */}
      {/* 1. TOP HEADER (As shown in Reference Image)              */}
      {/* ======================================================== */}
      <header className="bg-white border-b border-slate-200/90 h-14 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40 shrink-0">
        {/* Left: Menu Trigger + Role Indicator */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-1.5 text-slate-700 hover:bg-slate-100 rounded-lg lg:hidden cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-slate-700">
            <Users className="w-4 h-4 text-slate-500" />
            <span className="text-xs sm:text-sm font-bold text-slate-800">
              {isEn ? 'Management Observer' : 'ম্যানেজমেন্ট অবজারভার'}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
              <Lock className="w-3 h-3 mr-1 text-amber-600" />
              {isEn ? 'Read-Only' : 'রিড-অনলি'}
            </span>
          </div>
        </div>

        {/* Center: Scoped Course Dropdown */}
        <div className="hidden md:flex items-center">
          <div className="flex items-center space-x-2 px-3 py-1.5 bg-slate-50 border border-slate-200/80 rounded-full text-xs font-semibold text-slate-800 shadow-2xs">
            <BookOpen className="w-3.5 h-3.5 text-[#13884D]" />
            <span>SBMC – Small Business Management Course</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </div>
        </div>

        {/* Right: Language Switcher, Notifications, Profile Pill */}
        <div className="flex items-center space-x-2.5 sm:space-x-3">
          {/* Simulator Toggle */}
          <div className="hidden sm:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-1.5 rounded transition cursor-pointer ${
                viewMode === 'desktop'
                  ? 'bg-white text-emerald-800 font-bold shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title={isEn ? 'Desktop View' : 'ডেস্কটপ ভিউ'}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`p-1.5 rounded transition cursor-pointer ${
                viewMode === 'mobile'
                  ? 'bg-white text-emerald-800 font-bold shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title={isEn ? 'Mobile Screen' : 'মোবাইল স্ক্রিন'}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <LanguageToggle onChange={setLang} />

          {/* Notification Bell with Badge 3 */}
          <button
            onClick={() => setActiveMenu('HelpRequests')}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition relative cursor-pointer"
            title={isEn ? 'Audit Notifications' : 'অডিট নোটিফিকেশন'}
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
              3
            </span>
          </button>

          {/* User Profile Pill */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-[#13884D] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
              CC
            </div>
            <div className="text-left hidden lg:block">
              <div className="text-xs font-bold text-slate-800 leading-tight">Rafiqul Islam</div>
              <div className="text-[10px] text-slate-500 leading-tight">
                {isEn ? 'Management Observer' : 'ম্যানেজমেন্ট অবজারভার'}
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            title={isEn ? 'Log Out' : 'লগআউট'}
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ======================================================== */}
      {/* 2. BODY CONTAINER: SIDEBAR + MAIN WORKSPACE              */}
      {/* ======================================================== */}
      <div className={`flex-1 flex min-h-0 ${viewMode === 'mobile' ? 'sm:py-6 sm:px-4 sm:items-center sm:justify-center sm:bg-slate-900/10' : ''}`}>
        
        {/* Desktop Sidebar (Institutional Dark Emerald #08331E) */}
        {viewMode === 'desktop' && (
          <aside className="hidden lg:flex w-64 bg-[#08331E] text-white flex-col justify-between shrink-0 select-none border-r border-emerald-950/40 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
            <div className="p-4 space-y-4">
              {/* Brand Header */}
              <div className="flex items-center space-x-3 px-1 py-1">
                <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0 shadow-inner">
                  <BookOpen className="w-5 h-5 text-emerald-300" />
                </div>
                <div className="min-w-0">
                  <span className="font-extrabold text-sm text-white tracking-wide block leading-tight">AS-SUNNAH</span>
                  <span className="text-[9px] text-emerald-200/80 block leading-tight truncate uppercase tracking-wider font-semibold">
                    Skill Development Institute
                  </span>
                </div>
              </div>

              {/* Subtitle Banner */}
              <div className="bg-emerald-950/60 border border-emerald-800/40 rounded-xl p-2 text-center">
                <div className="text-xs font-bold text-white tracking-wide">ASSDI EduManage</div>
                <div className="text-[9px] text-emerald-300/80">Learning & Course Management System</div>
              </div>

              {/* Navigation Items */}
              <nav className="space-y-1 pt-1 font-medium text-xs">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveMenu(item.id)}
                      className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#13884D] text-white font-bold shadow-xs'
                          : 'text-emerald-100/75 hover:bg-emerald-900/50 hover:text-white'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-300/70'}`} />
                      <span className="truncate">{item.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar Mosque Watermark & Footer */}
            <div className="p-4 border-t border-emerald-900/60 relative overflow-hidden bg-gradient-to-t from-emerald-950/90 to-transparent">
              <div className="relative z-10 text-center">
                <div className="text-[10px] font-bold text-emerald-300/90 uppercase tracking-widest">
                  {isEn ? 'As-Sunnah Foundation' : 'আস-সুন্নাহ ফাউন্ডেশন'}
                </div>
                <div className="text-[9px] text-emerald-200/60 font-serif italic mt-0.5">
                  Learn • Progress • Excel
                </div>
              </div>
              <svg
                className="absolute bottom-0 left-0 right-0 w-full h-12 opacity-15 text-emerald-300 pointer-events-none"
                viewBox="0 0 200 40"
                fill="currentColor"
                preserveAspectRatio="none"
              >
                <path d="M0,40 L0,30 Q10,25 20,30 L20,20 Q25,12 30,20 L30,30 Q45,20 60,30 L60,15 Q65,8 70,15 L70,30 Q85,18 100,28 Q115,18 130,30 L130,15 Q135,8 140,15 L140,30 Q155,20 170,30 L170,20 Q175,12 180,20 L180,30 Q190,25 200,30 L200,40 Z" />
              </svg>
            </div>
          </aside>
        )}

        {/* Main Content Workspace */}
        <main
          className={`flex-1 flex flex-col min-w-0 ${
            viewMode === 'mobile'
              ? 'w-full max-w-full sm:max-w-[420px] sm:h-[860px] sm:max-h-[92vh] sm:rounded-[40px] sm:shadow-2xl sm:border-[10px] sm:border-slate-900 sm:bg-[#F4F8F5] overflow-x-hidden relative sm:ring-4 sm:ring-slate-900/10'
              : 'overflow-y-auto'
          }`}
        >
          <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
            
            {/* Breadcrumb & Scope Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-medium mb-1">
                  <LayoutDashboard className="w-3.5 h-3.5 text-slate-400" />
                  <span>{isEn ? 'Dashboard' : 'ড্যাশবোর্ড'}</span>
                  <ChevronRight className="w-3 h-3 text-slate-300" />
                  <span className="text-slate-600 font-semibold">
                    {navItems.find((n) => n.id === activeMenu)?.name || activeMenu}
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {isEn ? 'Course Overview' : 'কোর্স ওভারভিউ'}
                </h1>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {isEn
                    ? 'Monitor your assigned course batches, students, attendance and learning progress.'
                    : 'আপনার নির্ধারিত কোর্সের ব্যাচ, শিক্ষার্থী, হাজিরা এবং শিখন অগ্রগতি পর্যবেক্ষণ করুন।'}
                </p>
              </div>

              {/* Assigned Course Scope Badge */}
              <div className="self-start sm:self-auto">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#13884D] text-xs font-bold shadow-2xs">
                  <GraduationCap className="w-4 h-4 text-[#13884D]" />
                  <span>{isEn ? 'Assigned Course: SBMC' : 'অনুমোদিত কোর্স: SBMC'}</span>
                </span>
              </div>
            </div>

            {/* ======================================================== */}
            {/* MULTI-DIMENSIONAL 7-CRITERIA FILTER STRIP (From Mockup)  */}
            {/* ======================================================== */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs">
                {/* 1. Course */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{isEn ? 'Course' : 'কোর্স'}</label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                  >
                    <option value="SBMC">SBMC</option>
                    <option value="WDD">Web Dev (WDD)</option>
                    <option value="AI">AI Automation</option>
                  </select>
                </div>

                {/* 2. Batch */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{isEn ? 'Batch' : 'ব্যাচ'}</label>
                  <select
                    value={selectedBatch}
                    onChange={(e) => setSelectedBatch(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                  >
                    <option value="All">{isEn ? 'All Batches' : 'সকল ব্যাচ'}</option>
                    <option value="SBMC-01">SBMC-01</option>
                    <option value="SBMC-02">SBMC-02</option>
                    <option value="SBMC-03">SBMC-03</option>
                    <option value="SBMC-04">SBMC-04</option>
                  </select>
                </div>

                {/* 3. Teacher */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{isEn ? 'Teacher' : 'শিক্ষক'}</label>
                  <select
                    value={selectedTeacher}
                    onChange={(e) => setSelectedTeacher(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                  >
                    <option value="All">{isEn ? 'All Teachers' : 'সকল শিক্ষক'}</option>
                    <option value="T-101">{isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন'}</option>
                    <option value="T-102">{isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ'}</option>
                    <option value="T-103">{isEn ? 'Nurul Islam' : 'নুরুল ইসলাম'}</option>
                  </select>
                </div>

                {/* 4. Date Range */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{isEn ? 'Date Range' : 'সময়কাল'}</label>
                  <select
                    value={selectedDateRange}
                    onChange={(e) => setSelectedDateRange(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                  >
                    <option value="This Month">{isEn ? 'This Month' : 'চলতি মাস'}</option>
                    <option value="This Week">{isEn ? 'This Week' : 'চলতি সপ্তাহ'}</option>
                    <option value="Today">{isEn ? 'Today' : 'আজকে'}</option>
                  </select>
                </div>

                {/* 5. Class Topic */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{isEn ? 'Class Topic' : 'টপিক'}</label>
                  <select
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                  >
                    <option value="All">{isEn ? 'All Topics' : 'সকল টপিক'}</option>
                    <option value="Business Operations">{isEn ? 'Business Operations' : 'বিজনেস অপারেশন'}</option>
                    <option value="Cash Flow">{isEn ? 'Cash Flow' : 'ক্যাশ ফ্লো'}</option>
                  </select>
                </div>

                {/* 6. Attendance Status */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{isEn ? 'Attendance Status' : 'হাজিরার অবস্থা'}</label>
                  <select
                    value={selectedAttendanceStatus}
                    onChange={(e) => setSelectedAttendanceStatus(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                  >
                    <option value="All">{isEn ? 'All Status' : 'সকল স্ট্যাটাস'}</option>
                    <option value="Regular">{isEn ? 'Regular (≥ 90%)' : 'নিয়মিত'}</option>
                    <option value="AtRisk">{isEn ? 'At-Risk (< 75%)' : 'ঝুঁকিপূর্ণ'}</option>
                  </select>
                </div>

                {/* 7. Help Request Status */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">{isEn ? 'Help Request Status' : 'সহায়তা অবস্থা'}</label>
                  <select
                    value={selectedHelpStatus}
                    onChange={(e) => setSelectedHelpStatus(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                  >
                    <option value="All">{isEn ? 'All Status' : 'সকল স্ট্যাটাস'}</option>
                    <option value="Pending">{isEn ? 'Pending' : 'পেন্ডিং'}</option>
                    <option value="Resolved">{isEn ? 'Resolved' : 'সমাধানকৃত'}</option>
                  </select>
                </div>
              </div>

              {/* Reset Filter Button */}
              <div className="flex justify-end pt-1">
                <button
                  onClick={() => {
                    setSelectedCourse('SBMC');
                    setSelectedBatch('All');
                    setSelectedTeacher('All');
                    setSelectedDateRange('This Month');
                    setSelectedTopic('All');
                    setSelectedAttendanceStatus('All');
                    setSelectedHelpStatus('All');
                  }}
                  className="px-3 py-1 bg-white border border-slate-200 text-slate-600 hover:text-[#13884D] hover:border-emerald-300 rounded-lg text-xs font-semibold shadow-2xs flex items-center space-x-1.5 transition cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3 text-[#13884D]" />
                  <span>{isEn ? 'Reset Filters' : 'ফিল্টার রিসেট'}</span>
                </button>
              </div>
            </div>

            {/* ======================================================== */}
            {/* 8 CORE KPI METRICS (Exact match to reference mockup)     */}
            {/* ======================================================== */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Card 1: Total Students */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    ↑ {kpiData.totalStudentsTrend}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    {isEn ? 'Total Students' : 'মোট শিক্ষার্থী'}
                  </span>
                  <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                    {formatNum(kpiData.totalStudents, isEn)}
                  </span>
                </div>
              </div>

              {/* Card 2: Total Active Batches */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    ↑ {kpiData.totalBatchesTrend}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    {isEn ? 'Total Active Batches' : 'মোট সক্রিয় ব্যাচ'}
                  </span>
                  <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                    {formatNum(kpiData.totalBatches, isEn)}
                  </span>
                </div>
              </div>

              {/* Card 3: Total Teachers */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    ↑ {kpiData.totalTeachersTrend}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    {isEn ? 'Total Teachers' : 'মোট শিক্ষক'}
                  </span>
                  <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                    {formatNum(kpiData.totalTeachers, isEn)}
                  </span>
                </div>
              </div>

              {/* Card 4: Today's Classes */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                    {kpiData.todaysClassesBadge}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    {isEn ? "Today's Classes" : 'আজকের ক্লাস'}
                  </span>
                  <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                    {formatNum(kpiData.todaysClasses, isEn)}
                  </span>
                </div>
              </div>

              {/* Card 5: Overall Attendance */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    ↑ {kpiData.attendanceTrend}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    {isEn ? 'Overall Attendance' : 'সার্বিক হাজিরা'}
                  </span>
                  <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                    {formatPercent(kpiData.overallAttendance, isEn)}
                  </span>
                </div>
              </div>

              {/* Card 6: Overall Learning Progress */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    ↑ {kpiData.progressTrend}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    {isEn ? 'Overall Learning Progress' : 'সার্বিক শিখন অগ্রগতি'}
                  </span>
                  <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                    {formatPercent(kpiData.learningProgress, isEn)}
                  </span>
                </div>
              </div>

              {/* Card 7: Total Help Requests */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    ↑ {kpiData.helpTrend}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    {isEn ? 'Total Help Requests' : 'মোট সহায়তা রিকোয়েস্ট'}
                  </span>
                  <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                    {formatNum(kpiData.totalHelpRequests, isEn)}
                  </span>
                </div>
              </div>

              {/* Card 8: Pending Help Requests */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                    {kpiData.pendingBadge}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">
                    {isEn ? 'Pending Help Requests' : 'পেন্ডিং সহায়তা রিকোয়েস্ট'}
                  </span>
                  <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                    {formatNum(kpiData.pendingHelpRequests, isEn)}
                  </span>
                </div>
              </div>
            </div>

            {/* ======================================================== */}
            {/* MIDDLE SECTION: BATCH DUAL-BAR CHART & TEACHER TABLE     */}
            {/* ======================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Left Column: Batch-wise Performance Grouped Bar Chart */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <BarChart2 className="w-4 h-4 text-[#13884D]" />
                    <h3 className="font-bold text-sm text-slate-900">
                      {isEn ? 'Batch-wise Performance' : 'ব্যাচভিত্তিক পারফরম্যান্স'}
                    </h3>
                  </div>
                  <div className="flex items-center space-x-4 text-xs">
                    <div className="flex items-center space-x-3 text-slate-600">
                      <span className="flex items-center space-x-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#13884D]" />
                        <span>{isEn ? 'Attendance' : 'হাজিরা'}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1E293B]" />
                        <span>{isEn ? 'Progress' : 'অগ্রগতি'}</span>
                      </span>
                    </div>
                    <button
                      onClick={() => setActiveMenu('Batches')}
                      className="text-xs font-bold text-[#13884D] hover:underline cursor-pointer"
                    >
                      {isEn ? 'View Details →' : 'বিস্তারিত →'}
                    </button>
                  </div>
                </div>

                {/* Grouped Dual Bar Chart with Percentage labels on top */}
                <div className="pt-2">
                  <div className="relative h-60 flex items-end justify-between px-4 sm:px-8 border-b border-slate-200">
                    {/* Horizontal Gridlines */}
                    <div className="absolute inset-x-0 top-0 border-b border-dashed border-slate-100 flex items-center text-[10px] text-slate-400 font-mono -translate-y-2">
                      100%
                    </div>
                    <div className="absolute inset-x-0 top-[20%] border-b border-dashed border-slate-100 flex items-center text-[10px] text-slate-400 font-mono -translate-y-2">
                      80%
                    </div>
                    <div className="absolute inset-x-0 top-[40%] border-b border-dashed border-slate-100 flex items-center text-[10px] text-slate-400 font-mono -translate-y-2">
                      60%
                    </div>
                    <div className="absolute inset-x-0 top-[60%] border-b border-dashed border-slate-100 flex items-center text-[10px] text-slate-400 font-mono -translate-y-2">
                      40%
                    </div>
                    <div className="absolute inset-x-0 top-[80%] border-b border-dashed border-slate-100 flex items-center text-[10px] text-slate-400 font-mono -translate-y-2">
                      20%
                    </div>

                    {/* 4 Batches Dual Bars */}
                    {batchPerformance.map((item, idx) => (
                      <div key={idx} className="flex flex-col items-center space-y-2 z-10 group">
                        <div className="flex items-end space-x-2 h-52">
                          {/* Attendance Bar */}
                          <div className="flex flex-col items-center">
                            <span className="text-[10px] font-bold text-[#13884D] mb-1">
                              {formatPercent(item.attendance, isEn)}
                            </span>
                            <div
                              className="w-5 sm:w-6 bg-[#13884D] rounded-t-md transition-all duration-300 hover:brightness-110"
                              style={{ height: `${item.attendance * 0.48 * 3.6}px` }}
                            />
                          </div>

                          {/* Progress Bar */}
                          <div className="flex flex-col items-center">
                            <span className="text-[10px] font-bold text-[#1E293B] mb-1">
                              {formatPercent(item.progress, isEn)}
                            </span>
                            <div
                              className="w-5 sm:w-6 bg-[#1E293B] rounded-t-md transition-all duration-300 hover:brightness-110"
                              style={{ height: `${item.progress * 0.48 * 3.6}px` }}
                            />
                          </div>
                        </div>
                        <span className="text-xs font-bold text-slate-700 group-hover:text-slate-900 transition pt-1">
                          {item.batch}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Teacher-wise Performance Table */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-[#13884D]" />
                    <h3 className="font-bold text-sm text-slate-900">
                      {isEn ? 'Teacher-wise Performance' : 'শিক্ষকভিত্তিক পারফরম্যান্স'}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveMenu('Teachers')}
                    className="text-xs font-bold text-[#13884D] hover:underline cursor-pointer"
                  >
                    {isEn ? 'View Details →' : 'বিস্তারিত →'}
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="py-2 px-3">{isEn ? 'Teacher' : 'শিক্ষক'}</th>
                        <th className="py-2 px-3">{isEn ? 'Assigned Batches' : 'নির্ধারিত ব্যাচ'}</th>
                        <th className="py-2 px-3 text-center">{isEn ? 'Attendance' : 'হাজিরা'}</th>
                        <th className="py-2 px-3 text-center">{isEn ? 'Progress' : 'অগ্রগতি'}</th>
                        <th className="py-2 px-3 text-right">{isEn ? 'Action' : 'ব্যবস্থা'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {teacherPerformance.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50 transition">
                          <td className="py-3 px-3">
                            <span className="font-bold text-slate-900 block">{t.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono">{t.id}</span>
                          </td>
                          <td className="py-3 px-3 text-slate-600 font-medium">{t.assignedBatches}</td>
                          <td className="py-3 px-3 text-center font-bold text-[#13884D]">
                            {formatPercent(t.attendance, isEn)}
                          </td>
                          <td className="py-3 px-3 text-center font-bold text-slate-800">
                            {formatPercent(t.progress, isEn)}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => setActiveModalTeacher(t)}
                              className="px-3.5 py-1 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80 rounded-full text-xs font-bold transition cursor-pointer shadow-2xs"
                            >
                              {isEn ? 'View' : 'দেখুন'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ======================================================== */}
            {/* BOTTOM SECTION: 4 CARDS IN A ROW                         */}
            {/* ======================================================== */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Card 1: Help Request Queue */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <Headphones className="w-4 h-4 text-[#13884D]" />
                    <h4 className="font-bold text-xs text-slate-900">
                      {isEn ? 'Help Request Queue' : 'সহায়তা রিকোয়েস্ট কিউ'}
                    </h4>
                  </div>
                  <button
                    onClick={() => setActiveMenu('HelpRequests')}
                    className="text-[11px] font-semibold text-[#13884D] hover:underline cursor-pointer"
                  >
                    {isEn ? 'View All →' : 'সব দেখুন →'}
                  </button>
                </div>

                <div className="space-y-2.5 pt-1">
                  {helpRequestQueue.map((item) => (
                    <div key={item.id} className="p-2.5 bg-slate-50/70 border border-slate-100 rounded-xl space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 truncate pr-1">{item.topic}</span>
                        <span
                          className={`px-2 py-0.2 rounded-full text-[9px] font-bold shrink-0 ${
                            item.color === 'amber'
                              ? 'bg-amber-100 text-amber-800'
                              : item.color === 'blue'
                              ? 'bg-sky-100 text-sky-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium block">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 2: Repeated Absence */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <h4 className="font-bold text-xs text-slate-900">
                      {isEn ? 'Repeated Absence' : 'ধারাবাহিক অনুপস্থিতি'}
                    </h4>
                  </div>
                  <button
                    onClick={() => setActiveMenu('Students')}
                    className="text-[11px] font-semibold text-[#13884D] hover:underline cursor-pointer"
                  >
                    {isEn ? 'View All →' : 'সব দেখুন →'}
                  </button>
                </div>

                <div className="space-y-2 pt-1 text-xs">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase pb-1 border-b border-slate-50">
                    <span>{isEn ? 'Student' : 'শিক্ষার্থী'}</span>
                    <span>{isEn ? 'Absence Count' : 'অনুপস্থিতি সংখ্যা'}</span>
                  </div>

                  {repeatedAbsences.map((st, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1">
                      <span className="font-bold text-slate-800">{st.name}</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${st.badgeColor}`}>
                        {formatNum(st.count, isEn)} {isEn ? 'times' : 'বার'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 3: Students Requiring Attention */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-[#13884D]" />
                    <h4 className="font-bold text-xs text-slate-900">
                      {isEn ? 'Students Requiring Attention' : 'নজরদারি প্রয়োজন এমন শিক্ষার্থী'}
                    </h4>
                  </div>
                  <button
                    onClick={() => setActiveMenu('Students')}
                    className="text-[11px] font-semibold text-[#13884D] hover:underline cursor-pointer"
                  >
                    {isEn ? 'View All →' : 'সব দেখুন →'}
                  </button>
                </div>

                <div className="space-y-3 pt-1">
                  {attentionStudents.map((st, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-800">{st.name}</span>
                        <span className="text-[10px] text-slate-500 font-medium">{st.desc}</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className={`${st.color} h-1.5 rounded-full`} style={{ width: `${st.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 4: Teacher Follow-up Required */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-emerald-700" />
                    <h4 className="font-bold text-xs text-slate-900">
                      {isEn ? 'Teacher Follow-up Required' : 'শিক্ষক ফলো-আপ নোটিশ'}
                    </h4>
                    <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                      3
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveMenu('Teachers')}
                    className="text-[11px] font-semibold text-[#13884D] hover:underline cursor-pointer"
                  >
                    {isEn ? 'View All →' : 'সব দেখুন →'}
                  </button>
                </div>

                <div className="space-y-2 pt-1">
                  {followUpRequired.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => setActiveMenu('Teachers')}
                      className="p-2 bg-slate-50/80 hover:bg-slate-100/80 rounded-xl flex items-center justify-between text-xs transition cursor-pointer"
                    >
                      <div className="flex items-center space-x-2 min-w-0 pr-1">
                        <span className={`w-2 h-2 rounded-full ${item.color} shrink-0`} />
                        <div className="truncate">
                          <span className="font-bold text-slate-800">{item.batch}</span>
                          <span className="text-slate-500 text-[11px]"> - {item.issue}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 shrink-0 text-slate-400 text-[10px]">
                        <span>{item.time}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* ======================================================== */}
      {/* MOBILE DRAWER MODAL                                      */}
      {/* ======================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-full bg-[#08331E] text-white flex flex-col justify-between p-4 shadow-2xl z-10">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-900/60">
                <div className="flex items-center space-x-2.5">
                  <BookOpen className="w-5 h-5 text-emerald-300" />
                  <span className="font-bold text-sm text-white">ASSDI Observer</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-emerald-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1 text-xs font-semibold">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveMenu(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl transition cursor-pointer ${
                        isActive
                          ? 'bg-[#13884D] text-white font-bold shadow-xs'
                          : 'text-emerald-100/75 hover:bg-emerald-900/50 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-2 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-950/40 rounded-xl transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{isEn ? 'Logout' : 'লগআউট'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* READ-ONLY FACULTY AUDIT MODAL                            */}
      {/* ======================================================== */}
      {activeModalTeacher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-[#13884D]" />
                <h3 className="font-bold text-sm text-slate-900">
                  {isEn ? 'Faculty Quality & Performance Audit' : 'শিক্ষক পারফরম্যান্স অডিট (রিড-অনলি)'}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalTeacher(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-xs space-y-1">
              <h4 className="font-bold text-emerald-950 text-sm">{activeModalTeacher.name}</h4>
              <p className="text-emerald-800 text-[11px] font-mono">{activeModalTeacher.id} • {activeModalTeacher.assignedBatches}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">{isEn ? 'Attendance Rate' : 'হাজিরা হার'}</span>
                <span className="font-bold text-emerald-700 mt-0.5 block">{formatPercent(activeModalTeacher.attendance, isEn)}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">{isEn ? 'Curriculum Progress' : 'সিলেবাস অগ্রগতি'}</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{formatPercent(activeModalTeacher.progress, isEn)}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">{isEn ? 'Student Rating' : 'শিক্ষার্থী রেটিং'}</span>
                <span className="font-bold text-amber-600 mt-0.5 block">★ {formatNum(activeModalTeacher.rating, isEn)} / 5</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">{isEn ? 'Authority Status' : 'অনুমোদন স্ট্যাটাস'}</span>
                <span className="font-bold text-[#13884D] mt-0.5 block">{isEn ? 'Compliant & Audited' : 'যাচাইকৃত ও অনুমোদিত'}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveModalTeacher(null)}
                className="py-2 px-5 rounded-xl text-xs font-bold text-white bg-[#13884D] hover:bg-[#0E6C3D] transition shadow-xs cursor-pointer"
              >
                {isEn ? 'Close Audit View' : 'বন্ধ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <footer className="w-full text-center py-3 text-xs text-slate-400 font-medium border-t border-slate-200/60 bg-white shrink-0">
        <p>
          © {isEn ? new Date().getFullYear() : toBnDigits(new Date().getFullYear())} ASSDI EduManage |{' '}
          {isEn ? 'Institutional Observer Console • As-Sunnah Skill Development Institute' : 'ইনস্টিটিউশনাল অবজারভার কনসোল • আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট'}
        </p>
      </footer>
    </div>
  );
}
'''

with open('/home/emran/Documents/ASSDI/apps/web/src/app/observer/dashboard/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content.replace("\\'use client\\';", "'use client';"))

print("Successfully written observer dashboard page!")
