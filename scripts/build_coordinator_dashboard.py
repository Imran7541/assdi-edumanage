#!/usr/bin/env python3
import sys

content = r'''\'use client\';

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
  Wifi,
  Battery,
  Sliders,
  Check,
} from 'lucide-react';

export default function CoordinatorDashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState('Overview');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [courseDetailsModalOpen, setCourseDetailsModalOpen] = useState(false);

  // Filter Ladder States
  const [selectedCourse, setSelectedCourse] = useState('SBMC');
  const [selectedBatch, setSelectedBatch] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState('All');
  const [selectedDateRange, setSelectedDateRange] = useState('This Month');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedAttendanceStatus, setSelectedAttendanceStatus] = useState('All');
  const [selectedHelpStatus, setSelectedHelpStatus] = useState('All');

  // Sub-tab / Batch filter in Batches tab
  const [batchTabFilter, setBatchTabFilter] = useState<'All' | 'SBMC-01' | 'SBMC-02'>('All');

  // Help requests filter
  const [helpFilter, setHelpFilter] = useState<'All' | 'Pending' | 'In Progress' | 'Resolved'>('All');

  // At-risk student filter
  const [riskFilter, setRiskFilter] = useState<'All' | 'Critical' | 'Warning' | 'Attention'>('All');

  // Follow-up modal state
  const [followupModalStudent, setFollowupModalStudent] = useState<any | null>(null);
  const [followupNote, setFollowupNote] = useState('');
  const [followupSentSuccess, setFollowupSentSuccess] = useState(false);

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

  // Navigation Items matching the reference mockup
  const navItems = [
    { id: 'Overview', name: isEn ? 'Dashboard' : 'ড্যাশবোর্ড', icon: LayoutDashboard },
    { id: 'CourseOverview', name: isEn ? 'Course Overview' : 'কোর্স ওভারভিউ', icon: BookOpen },
    { id: 'Batches', name: isEn ? 'Assigned Batches' : 'নির্ধারিত ব্যাচসমূহ', icon: Layers },
    { id: 'Teachers', name: isEn ? 'Teacher Monitoring' : 'শিক্ষক মনিটরিং', icon: GraduationCap },
    { id: 'Students', name: isEn ? 'Student Progress' : 'শিক্ষার্থী অগ্রগতি', icon: TrendingUp, badge: '2' },
    { id: 'HelpRequests', name: isEn ? 'Help Requests' : 'সহায়তা রিকোয়েস্ট', icon: Headphones, badge: '2' },
    { id: 'Attendance', name: isEn ? 'Attendance' : 'হাজিরা', icon: UserCheck },
    { id: 'Reports', name: isEn ? 'Reports' : 'রিপোর্ট', icon: BarChart2 },
  ];

  // Scoped Course Information
  const assignedCourseInfo = {
    code: 'SBMC',
    name: isEn ? 'Small Business Management Course (SBMC)' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC)',
    department: isEn ? 'Business & Entrepreneurship' : 'ব্যবসা ও উদ্যোক্তা উন্নয়ন বিভাগ',
    totalBatches: 12,
    totalStudents: 1248,
    leadFaculty: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
  };

  // Batches Data
  const batches = [
    {
      id: 'SBMC-01',
      name: 'SBMC Batch 01',
      schedule: isEn ? 'Sat / Mon / Wed (10:00 AM – 11:30 AM)' : 'শনি / সোম / বুধ (১০:০০ – ১১:৩০)',
      room: isEn ? 'Room 101 • Main Campus' : 'রুম ১০১ • প্রধান ক্যাম্পাস',
      teacher: 'মোঃ রহমান হোসেন',
      teacherEn: 'Md. Rahman Hossain',
      students: 40,
      attendance: 92,
      progress: 84,
      status: 'Active',
      modulesCovered: 14,
      totalModules: 20,
    },
    {
      id: 'SBMC-02',
      name: 'SBMC Batch 02',
      schedule: isEn ? 'Sun / Tue / Thu (02:00 PM – 03:30 PM)' : 'রবি / মঙ্গল / বৃহঃ (০২:০০ – ০৩:৩০)',
      room: isEn ? 'Lab 02 • Vocational Wing' : 'ল্যাব ০২ • ভকেশনাল উইং',
      teacher: 'তানভীর আহমেদ',
      teacherEn: 'Tanvir Ahmed',
      students: 38,
      attendance: 88,
      progress: 79,
      status: 'Active',
      modulesCovered: 11,
      totalModules: 20,
    },
  ];

  // Teachers Data
  const teachers = [
    {
      id: 'T-101',
      name: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
      role: isEn ? 'Lead Instructor' : 'প্রধান প্রশিক্ষক',
      batch: 'SBMC Batch 01',
      classesConducted: 42,
      attendanceRate: 94.2,
      rating: 4.8,
      helpAvgTime: '18m',
      resolvedTickets: 12,
      pendingTickets: 1,
      status: 'Exemplary',
    },
    {
      id: 'T-102',
      name: isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ',
      role: isEn ? 'Assistant Instructor' : 'সহকারী প্রশিক্ষক',
      batch: 'SBMC Batch 02',
      classesConducted: 38,
      attendanceRate: 91.5,
      rating: 4.5,
      helpAvgTime: '25m',
      resolvedTickets: 10,
      pendingTickets: 1,
      status: 'Compliant',
    },
    {
      id: 'T-103',
      name: isEn ? 'Nurul Islam' : 'নুরুল ইসলাম',
      role: isEn ? 'Guest Lecturer' : 'অতিথি শিক্ষক',
      batch: 'SBMC Modules',
      classesConducted: 12,
      attendanceRate: 88.0,
      rating: 4.6,
      helpAvgTime: '30m',
      resolvedTickets: 5,
      pendingTickets: 0,
      status: 'Compliant',
    },
  ];

  // At-Risk & Attention Students matching reference mockup
  const atRiskStudents = [
    {
      id: 'S-1018',
      name: isEn ? 'Rahim Uddin' : 'রহিম উদ্দিন',
      batch: 'SBMC Batch 01',
      teacher: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
      absenceDays: 3,
      avgRating: 1.8,
      attendanceRate: 68,
      status: 'Critical',
      subtitle: isEn ? 'Low Attendance' : 'কম উপস্থিতি',
      reason: isEn ? 'Consecutive 3 unexcused absences and consistently low comprehension ratings' : 'টানা ৩ দিন অনুপস্থিত ও শিখন মূল্যায়নে ধারাবাহিক কম রেটিং',
      lastContacted: isEn ? '2 days ago' : '২ দিন আগে',
    },
    {
      id: 'S-1025',
      name: isEn ? 'Sumaiya Akter' : 'সুমাইয়া আক্তার',
      batch: 'SBMC Batch 02',
      teacher: isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ',
      absenceDays: 1,
      avgRating: 2.1,
      attendanceRate: 75,
      status: 'Warning',
      subtitle: isEn ? 'Low Progress' : 'শিখন অগ্রগতি কম',
      reason: isEn ? 'Struggling with Financial Statements module & slow assignment pace' : 'ফাইন্যান্সিয়াল স্টেটমেন্ট মডিউলে পিছিয়ে পড়া ও অ্যাসাইনমেন্ট বিলম্ব',
      lastContacted: isEn ? 'Yesterday' : 'গতকাল',
    },
    {
      id: 'S-1031',
      name: isEn ? 'Kamrul Hasan' : 'কামরুল হাসান',
      batch: 'SBMC Batch 01',
      teacher: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
      absenceDays: 2,
      avgRating: 2.4,
      attendanceRate: 78,
      status: 'Attention',
      subtitle: isEn ? 'Attention Needed' : 'নজরদারি প্রয়োজন',
      reason: isEn ? 'Low quiz score on Financial Accounting topic' : 'ফাইন্যান্সিয়াল একাউন্টিং কুইজে কম নম্বর',
      lastContacted: isEn ? 'Today' : 'আজকে',
    },
  ];

  // Help Queue stream matching reference mockup
  const helpQueue = [
    {
      id: 'HQ-301',
      student: isEn ? 'Zubair Hossain' : 'জুবায়ের হোসেন',
      studentId: 'S-1044',
      batch: 'SBMC Batch 01',
      topic: isEn ? 'Network Issue in Class' : 'ক্লাসে নেটওয়ার্ক সমস্যা',
      query: isEn ? 'Could not access the interactive case study module during lab session.' : 'ল্যাব চলাকালে কেস স্টাডি মডিউল ওপেন করতে সমস্যা হয়েছিল।',
      time: isEn ? '2h ago' : '২ ঘণ্টা আগে',
      status: 'New',
      teacher: 'Md. Rahman Hossain',
    },
    {
      id: 'HQ-302',
      student: isEn ? 'Saiful Islam' : 'সাইফুল ইসলাম',
      studentId: 'S-1052',
      batch: 'SBMC Batch 02',
      topic: isEn ? 'Topic Not Clear' : 'টপিক পরিষ্কার নয়',
      query: isEn ? 'Need clarification on Cash Flow forecasting vs P&L account differences.' : 'ক্যাশ ফ্লো প্রক্ষেপণ এবং লাভ-ক্ষতি হিসাবের পার্থক্য পরিষ্কার বুঝতে সহায়তা চাই।',
      time: isEn ? '3h ago' : '৩ ঘণ্টা আগে',
      status: 'New',
      teacher: 'Tanvir Ahmed',
    },
    {
      id: 'HQ-299',
      student: isEn ? 'Habibur Rahman' : 'হাবিবুর রহমান',
      studentId: 'S-1065',
      batch: 'SBMC Batch 01',
      topic: isEn ? 'Break-even Point Formula' : 'ব্রেক-ইভেন পয়েন্ট নির্ণয়',
      query: isEn ? 'Unit pricing and contribution margin calculation doubts.' : 'একক মূল্য এবং কন্ট্রিবিউশন মার্জিন হিসাব বুঝতে সহায়তা প্রয়োজন।',
      time: isEn ? '5h ago' : '৫ ঘণ্টা আগে',
      status: 'In Progress',
      teacher: 'Md. Rahman Hossain',
    },
    {
      id: 'HQ-298',
      student: isEn ? 'Nasir Uddin' : 'নাসির উদ্দিন',
      studentId: 'S-1070',
      batch: 'SBMC Batch 01',
      topic: isEn ? 'Inventory Valuation' : 'মজুদ পণ্য মূল্যায়ন',
      query: isEn ? 'Resolved during class review session.' : 'ক্লাসের পর রিভিউ সেশনে বুঝিয়ে দেওয়া হয়েছে।',
      time: isEn ? '1d ago' : '১ দিন আগে',
      status: 'Resolved',
      teacher: 'Md. Rahman Hossain',
    },
  ];

  // Course Performance Bar Chart Data
  const coursePerformanceData = [
    { label: 'SBMC-01', attendance: 92, progress: 84 },
    { label: 'SBMC-02', attendance: 88, progress: 79 },
    { label: 'Office-App', attendance: 85, progress: 76 },
    { label: 'AI-Auto', attendance: 88, progress: 80 },
    { label: 'Web-Dev', attendance: 90, progress: 82 },
    { label: 'Graphic-UI', attendance: 86, progress: 81 },
  ];

  // Roster students for Batches view
  const rosterStudents = [
    { id: 'S-1001', name: isEn ? 'Imran Hossain' : 'ইমরান হোসেন', batch: 'SBMC-01', attendance: 95, rating: 4.9, status: 'Regular', phone: '01711-XXXXXX' },
    { id: 'S-1002', name: isEn ? 'Tariqul Islam' : 'তারিকুল ইসলাম', batch: 'SBMC-01', attendance: 92, rating: 4.7, status: 'Regular', phone: '01812-XXXXXX' },
    { id: 'S-1018', name: isEn ? 'Rahim Uddin' : 'রহিম উদ্দিন', batch: 'SBMC-01', attendance: 68, rating: 1.8, status: 'At-Risk', phone: '01913-XXXXXX' },
    { id: 'S-1025', name: isEn ? 'Sumaiya Akter' : 'সুমাইয়া আক্তার', batch: 'SBMC-02', attendance: 71, rating: 2.1, status: 'At-Risk', phone: '01614-XXXXXX' },
    { id: 'S-1031', name: isEn ? 'Kamrul Hasan' : 'কামরুল হাসান', batch: 'SBMC-01', attendance: 78, rating: 2.4, status: 'Attention', phone: '01515-XXXXXX' },
    { id: 'S-1035', name: isEn ? 'Nazmul Huda' : 'নাজমুল হুদা', batch: 'SBMC-02', attendance: 90, rating: 4.6, status: 'Regular', phone: '01716-XXXXXX' },
    { id: 'S-1040', name: isEn ? 'Hasibul Hasan' : 'হাসিবুল হাসান', batch: 'SBMC-02', attendance: 94, rating: 4.8, status: 'Regular', phone: '01817-XXXXXX' },
  ];

  // Attendance records for Attendance view
  const attendanceSessions = [
    { id: 'SES-01', date: '24 Nov 2026', batch: 'SBMC-01', topic: isEn ? 'Business Operation Setup' : 'বিজনেস অপারেশন সেটাপ', present: 37, absent: 3, rate: 92.5, scanned: 37 },
    { id: 'SES-02', date: '24 Nov 2026', batch: 'SBMC-02', topic: isEn ? 'Market Analysis & Costing' : 'মার্কেট অ্যানালাইসিস ও কস্টিং', present: 33, absent: 5, rate: 86.8, scanned: 32 },
    { id: 'SES-03', date: '22 Nov 2026', batch: 'SBMC-01', topic: isEn ? 'Cash Flow Management' : 'ক্যাশ ফ্লো ম্যানেজমেন্ট', present: 38, absent: 2, rate: 95.0, scanned: 38 },
    { id: 'SES-04', date: '22 Nov 2026', batch: 'SBMC-02', topic: isEn ? 'Vendor Contract Strategy' : 'ভেন্ডর চুক্তি ও কৌশল', present: 34, absent: 4, rate: 89.5, scanned: 34 },
    { id: 'SES-05', date: '20 Nov 2026', batch: 'SBMC-01', topic: isEn ? 'Trade Licensing Procedure' : 'ট্রেড লাইসেন্স নিয়মাবলী', present: 36, absent: 4, rate: 90.0, scanned: 35 },
  ];

  const handleSendFollowup = () => {
    setFollowupSentSuccess(true);
    setTimeout(() => {
      setFollowupSentSuccess(false);
      setFollowupModalStudent(null);
      setFollowupNote('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F4F8F5] flex flex-col font-sans antialiased text-slate-800">
      
      {/* ======================================================== */}
      {/* 0. TOP GLOBAL BRAND BAR (From Reference Mockup Header)   */}
      {/* ======================================================== */}
      <header className="bg-white border-b border-slate-200/80 px-4 sm:px-6 py-2.5 flex items-center justify-between sticky top-0 z-40 shrink-0">
        <div className="flex items-center space-x-3">
          <Link href="/coordinator/dashboard" className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#13884D] shadow-2xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">ASSDI</span>
              <span className="hidden md:inline-block text-slate-300 font-light">|</span>
              <span className="hidden md:inline-block text-xs sm:text-sm text-slate-600 font-medium">
                {isEn
                  ? 'Student Learning Progress, Feedback & Management System'
                  : 'শিক্ষার্থী শিখন অগ্রগতি, মূল্যায়ন ও প্রাতিষ্ঠানিক ব্যবস্থাপনা সিস্টেম'}
              </span>
            </div>
          </Link>
        </div>

        {/* Global Right Badges & Toggles */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#13884D] text-xs font-bold shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#13884D]" />
            <span>Learn • Progress • Excel</span>
          </div>

          {/* Simulator Toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-1.5 rounded transition cursor-pointer ${
                viewMode === 'desktop'
                  ? 'bg-white text-emerald-800 font-bold shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title={isEn ? 'Desktop / Laptop View' : 'ডেস্কটপ ভিউ'}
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
              title={isEn ? 'Mobile View' : 'মোবাইল স্ক্রিন'}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <LanguageToggle onChange={setLang} />
        </div>
      </header>

      {/* ======================================================== */}
      {/* MAIN CONTAINER: SIDEBAR + WORKSPACE                      */}
      {/* ======================================================== */}
      <div className={`flex-1 flex min-h-0 ${viewMode === 'mobile' ? 'sm:py-8 sm:px-4 sm:items-center sm:justify-center sm:bg-slate-900/10' : ''}`}>
        
        {/* ======================================================== */}
        {/* 1. DESKTOP VIEW                                          */}
        {/* ======================================================== */}
        {viewMode === 'desktop' && (
          <div className="flex-1 flex min-w-0 h-[calc(100vh-3.5rem)] overflow-hidden">
            
            {/* Desktop Left Sidebar (Institutional Deep Emerald #08331E) */}
            <aside className="w-60 bg-[#08331E] text-white flex flex-col justify-between shrink-0 select-none border-r border-emerald-950/40">
              <div className="p-4 space-y-4">
                {/* Brand Header */}
                <div className="flex items-center space-x-3 px-1 py-1">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0 shadow-inner">
                    <BookOpen className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-extrabold text-base text-white tracking-wide block leading-tight">ASSDI</span>
                    <span className="text-[10px] text-emerald-200/80 block leading-tight truncate font-medium">
                      Skill Development Institute
                    </span>
                  </div>
                </div>

                {/* Sidebar Navigation */}
                <nav className="space-y-1 pt-2 font-medium text-xs">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      activeMenu === item.id ||
                      (item.id === 'Overview' && activeMenu === 'Dashboard') ||
                      (item.id === 'CourseOverview' && activeMenu === 'Overview');
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          if (item.id === 'CourseOverview') setActiveMenu('Overview');
                          else setActiveMenu(item.id);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition cursor-pointer text-left ${
                          isActive
                            ? 'bg-[#13884D] text-white font-bold shadow-xs'
                            : 'text-emerald-100/75 hover:bg-emerald-900/50 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-300/80'}`} />
                          <span className="truncate">{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-rose-500 text-white shadow-2xs">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Bottom Profile & Logout */}
              <div className="p-4 border-t border-emerald-900/60 space-y-2">
                <div className="bg-emerald-950/60 border border-emerald-800/40 rounded-xl p-2.5 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-emerald-700/80 border border-emerald-500/50 flex items-center justify-center text-white text-xs font-bold shrink-0">
                      MR
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">Md. Rahman</div>
                      <div className="text-[10px] text-emerald-300/80 truncate">
                        {isEn ? 'Course Coordinator' : 'কোর্স কো-অর্ডিনেটর'}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-emerald-300/70" />
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-semibold text-emerald-200/80 hover:text-rose-300 hover:bg-rose-950/30 rounded-xl transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{isEn ? 'Logout' : 'লগআউট'}</span>
                </button>
              </div>
            </aside>

            {/* Desktop Main Workspace Area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
              
              {/* Top Utility Header inside Dashboard */}
              <div className="bg-white border-b border-slate-200/80 px-6 py-3 flex items-center justify-between sticky top-0 z-20 shrink-0">
                {/* Search Bar */}
                <div className="relative w-80 max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isEn ? 'Search students, courses, batches...' : 'শিক্ষার্থী, কোর্স, ব্যাচ সার্চ করুন...'}
                    className="w-full bg-[#F4F8F5] border border-slate-200 rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#13884D]"
                  />
                </div>

                {/* Right Cluster */}
                <div className="flex items-center space-x-3">
                  {/* Scoped Course Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setCourseDetailsModalOpen(true)}
                      className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200/80 text-emerald-800 rounded-lg text-xs font-bold hover:bg-emerald-100/70 transition cursor-pointer shadow-2xs"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-[#13884D]" />
                      <span>SBMC</span>
                      <ChevronDown className="w-3 h-3 text-emerald-600" />
                    </button>
                  </div>

                  {/* Notification Bell */}
                  <button
                    onClick={() => setActiveMenu('HelpRequests')}
                    className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition relative cursor-pointer"
                    title={isEn ? 'Notifications & Help Requests' : 'নোটিফিকেশন ও সহায়তা রিকোয়েস্ট'}
                  >
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                      2
                    </span>
                  </button>

                  {/* Profile Badge */}
                  <div className="flex items-center space-x-2 pl-3 border-l border-slate-200">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0">
                      MR
                    </div>
                    <div className="text-left hidden xl:block">
                      <div className="text-xs font-bold text-slate-800 leading-tight">Md. Rahman</div>
                      <div className="text-[10px] text-slate-500 leading-tight">
                        {isEn ? 'Course Coordinator' : 'কোর্স কো-অর্ডিনেটর'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content Body */}
              <div className="p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
                
                {/* Breadcrumb & Title Section */}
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
                        ? 'Monitor your course performance and student progress'
                        : 'আপনার কোর্সের পারফরম্যান্স ও শিক্ষার্থীদের অগ্রগতি পর্যবেক্ষণ করুন'}
                    </p>
                  </div>

                  {/* Date Picker Pill */}
                  <div className="flex items-center space-x-2 self-start sm:self-auto">
                    <button className="flex items-center space-x-2 px-3.5 py-1.5 bg-white border border-slate-200/90 rounded-xl text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 transition cursor-pointer">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{isEn ? '23 Nov 2026' : '২৩ নভেম্বর ২০২৬'}</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </button>
                  </div>
                </div>

                {/* Render Content Based on Active Menu */}
                {(activeMenu === 'Overview' || activeMenu === 'CourseOverview' || activeMenu === 'Dashboard') && (
                  <div className="space-y-6">
                    
                    {/* Emerald Hero Course Banner */}
                    <div className="bg-gradient-to-r from-[#0B4A2D] via-[#0E5C38] to-[#13884D] rounded-2xl p-5 sm:p-6 text-white shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-white shrink-0 shadow-inner">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                            {isEn ? 'Small Business Management Course (SBMC)' : 'স্মল বিজনেস ম্যানেজমেন্ট কোর্স (SBMC)'}
                          </h2>
                          <p className="text-xs text-emerald-100/90 font-normal mt-0.5">
                            {isEn
                              ? 'Track progress, attendance and manage your batches efficiently.'
                              : 'অগ্রগতি ও হাজিরা পর্যবেক্ষণ করুন এবং ব্যাচসমূহ দক্ষতার সাথে পরিচালনা করুন।'}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => setCourseDetailsModalOpen(true)}
                        className="self-start sm:self-center px-4 py-2 bg-white text-[#0B4A2D] hover:bg-emerald-50 rounded-full text-xs font-bold transition shadow-xs flex items-center space-x-1.5 shrink-0 cursor-pointer active:scale-95"
                      >
                        <span>{isEn ? 'View Course Details' : 'কোর্স বিস্তারিত'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* 8 Core KPI Cards (2 rows of 4 cards) */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      
                      {/* Card 1: Total Students */}
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                            <Users className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                            ↑ +12%
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-medium block">
                            {isEn ? 'Total Students' : 'মোট শিক্ষার্থী'}
                          </span>
                          <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                            {isEn ? '1,248' : '১,২৪৮'}
                          </span>
                        </div>
                      </div>

                      {/* Card 2: Active Batches */}
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                            <Layers className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                            ↑ +1
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-medium block">
                            {isEn ? 'Active Batches' : 'সক্রিয় ব্যাচ'}
                          </span>
                          <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                            {formatNum(12, isEn)}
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
                            ↑ +2
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-medium block">
                            {isEn ? 'Total Teachers' : 'মোট শিক্ষক'}
                          </span>
                          <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                            {formatNum(28, isEn)}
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
                            {isEn ? '→ On Duty' : '→ দায়িত্বে আছেন'}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-medium block">
                            {isEn ? "Today's Classes" : 'আজকের ক্লাস'}
                          </span>
                          <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                            {formatNum(6, isEn)}
                          </span>
                        </div>
                      </div>

                      {/* Card 5: Overall Attendance */}
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                            <Clock className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                            ↑ +1.8%
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-medium block">
                            {isEn ? 'Overall Attendance' : 'সার্বিক হাজিরা'}
                          </span>
                          <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                            {formatPercent(94.2, isEn)}
                          </span>
                        </div>
                      </div>

                      {/* Card 6: Learning Progress */}
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                            <TrendingUp className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                            ↑ +3.4%
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-medium block">
                            {isEn ? 'Learning Progress' : 'শিখন অগ্রগতি'}
                          </span>
                          <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                            {formatPercent(87.5, isEn)}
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
                            ↑ +1
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-medium block">
                            {isEn ? 'Total Help Requests' : 'মোট সহায়তা রিকোয়েস্ট'}
                          </span>
                          <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                            {formatNum(14, isEn)}
                          </span>
                        </div>
                      </div>

                      {/* Card 8: Pending Help Requests */}
                      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                            <Clock className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                            ↑ +1
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-500 font-medium block">
                            {isEn ? 'Pending Help Requests' : 'পেন্ডিং সহায়তা রিকোয়েস্ট'}
                          </span>
                          <span className="text-2xl font-black text-slate-900 tracking-tight mt-0.5 block">
                            {formatNum(3, isEn)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Middle Section: Course Performance (65%) & Students Requiring Attention (35%) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      
                      {/* Left: Course Performance Dual-Bar Chart */}
                      <div className="lg:col-span-8 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                          <div className="flex items-center space-x-2">
                            <BarChart2 className="w-4 h-4 text-[#13884D]" />
                            <h3 className="font-bold text-sm text-slate-900">
                              {isEn ? 'Course Performance' : 'কোর্স পারফরম্যান্স'}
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
                              onClick={() => setActiveMenu('Reports')}
                              className="text-xs font-bold text-[#13884D] hover:underline cursor-pointer"
                            >
                              {isEn ? 'View Report →' : 'রিপোর্ট দেখুন →'}
                            </button>
                          </div>
                        </div>

                        {/* Chart Grid with Y-Axis and Dual Bars */}
                        <div className="pt-2">
                          <div className="relative h-56 flex items-end justify-between px-2 sm:px-6 border-b border-slate-200">
                            {/* Horizontal Gridlines */}
                            <div className="absolute inset-x-0 top-0 border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              100%
                            </div>
                            <div className="absolute inset-x-0 top-[20%] border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              80%
                            </div>
                            <div className="absolute inset-x-0 top-[40%] border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              60%
                            </div>
                            <div className="absolute inset-x-0 top-[60%] border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              40%
                            </div>
                            <div className="absolute inset-x-0 top-[80%] border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              20%
                            </div>

                            {/* Dual Bars for Each Cohort */}
                            {coursePerformanceData.map((item, idx) => (
                              <div key={idx} className="flex flex-col items-center space-y-2 z-10 group cursor-pointer">
                                <div className="flex items-end space-x-1.5 h-48">
                                  {/* Attendance Bar (Emerald) */}
                                  <div
                                    className="w-3.5 sm:w-4.5 bg-[#13884D] rounded-t-md transition-all duration-300 hover:brightness-110 relative"
                                    style={{ height: `${item.attendance * 0.48 * 3.8}px` }}
                                    title={`${item.label} Attendance: ${item.attendance}%`}
                                  />
                                  {/* Progress Bar (Navy Slate) */}
                                  <div
                                    className="w-3.5 sm:w-4.5 bg-[#1E293B] rounded-t-md transition-all duration-300 hover:brightness-110 relative"
                                    style={{ height: `${item.progress * 0.48 * 3.8}px` }}
                                    title={`${item.label} Progress: ${item.progress}%`}
                                  />
                                </div>
                                <span className="text-[11px] font-semibold text-slate-600 group-hover:text-slate-900 transition pt-1">
                                  {item.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Students Requiring Attention */}
                      <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="font-bold text-sm text-slate-900">
                              {isEn ? 'Students Requiring Attention' : 'নজরদারি প্রয়োজন এমন শিক্ষার্থী'}
                            </h3>
                            <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                              2
                            </span>
                          </div>

                          <div className="divide-y divide-slate-100 mt-2">
                            {atRiskStudents.slice(0, 2).map((s) => (
                              <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                                <div className="flex items-center space-x-3 min-w-0">
                                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold text-xs shrink-0">
                                    {s.name.slice(0, 2)}
                                  </div>
                                  <div className="min-w-0">
                                    <h4 className="text-xs font-bold text-slate-900 truncate">{s.name}</h4>
                                    <span className={`text-[11px] font-medium block truncate ${
                                      s.status === 'Critical' ? 'text-rose-500' : 'text-amber-600'
                                    }`}>
                                      {s.subtitle}
                                    </span>
                                  </div>
                                </div>

                                <button
                                  onClick={() => {
                                    setFollowupModalStudent(s);
                                  }}
                                  className="px-3.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 rounded-full text-xs font-semibold transition cursor-pointer shadow-2xs shrink-0"
                                >
                                  {isEn ? 'View' : 'দেখুন'}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => setActiveMenu('Students')}
                          className="w-full text-center text-xs font-bold text-[#13884D] hover:underline pt-2 border-t border-slate-100 cursor-pointer block"
                        >
                          {isEn ? 'View All Students →' : 'সকল শিক্ষার্থী দেখুন →'}
                        </button>
                      </div>
                    </div>

                    {/* Bottom Section: 3 Cards in a Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      
                      {/* Card 1: Batch-wise Performance */}
                      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                          <div className="flex items-center space-x-2">
                            <Layers className="w-4 h-4 text-[#13884D]" />
                            <h4 className="font-bold text-xs text-slate-900">
                              {isEn ? 'Batch-wise Performance' : 'ব্যাচভিত্তিক পারফরম্যান্স'}
                            </h4>
                          </div>
                          <button
                            onClick={() => setActiveMenu('Batches')}
                            className="text-[11px] font-semibold text-[#13884D] hover:underline cursor-pointer"
                          >
                            {isEn ? 'View Details →' : 'বিস্তারিত →'}
                          </button>
                        </div>

                        <div className="space-y-3.5 pt-1">
                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>SBMC Batch 01</span>
                              <span className="font-bold text-slate-900">{formatPercent(92, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '92%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>SBMC Batch 02</span>
                              <span className="font-bold text-slate-900">{formatPercent(88, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '88%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>Office App Batch</span>
                              <span className="font-bold text-slate-900">{formatPercent(85, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '85%' }} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card 2: Teacher-wise Performance */}
                      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-[#13884D]" />
                            <h4 className="font-bold text-xs text-slate-900">
                              {isEn ? 'Teacher-wise Performance' : 'শিক্ষকভিত্তিক পারফরম্যান্স'}
                            </h4>
                          </div>
                          <button
                            onClick={() => setActiveMenu('Teachers')}
                            className="text-[11px] font-semibold text-[#13884D] hover:underline cursor-pointer"
                          >
                            {isEn ? 'View Details →' : 'বিস্তারিত →'}
                          </button>
                        </div>

                        <div className="space-y-3.5 pt-1">
                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>{isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন'}</span>
                              <span className="font-bold text-slate-900">{formatPercent(94, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '94%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>{isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ'}</span>
                              <span className="font-bold text-slate-900">{formatPercent(91, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '91%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>{isEn ? 'Nurul Islam' : 'নুরুল ইসলাম'}</span>
                              <span className="font-bold text-slate-900">{formatPercent(88, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '88%' }} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card 3: Help Requests */}
                      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                          <div className="flex items-center space-x-2">
                            <Headphones className="w-4 h-4 text-[#13884D]" />
                            <h4 className="font-bold text-xs text-slate-900">
                              {isEn ? 'Help Requests' : 'সহায়তা রিকোয়েস্ট'}
                            </h4>
                          </div>
                          <button
                            onClick={() => setActiveMenu('HelpRequests')}
                            className="text-[11px] font-semibold text-[#13884D] hover:underline cursor-pointer"
                          >
                            {isEn ? 'View All →' : 'সব দেখুন →'}
                          </button>
                        </div>

                        <div className="space-y-3 pt-1">
                          {helpQueue.slice(0, 2).map((item) => (
                            <div key={item.id} className="p-2.5 bg-slate-50/70 border border-slate-100 rounded-xl flex items-center justify-between">
                              <div className="min-w-0 pr-2">
                                <h5 className="text-xs font-bold text-slate-800 truncate">{item.topic}</h5>
                                <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{item.time}</span>
                              </div>
                              <span className="px-2 py-0.5 bg-sky-100 text-sky-700 font-bold text-[10px] rounded-full shrink-0">
                                {isEn ? 'New' : 'নতুন'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: ASSIGNED BATCHES */}
                {activeMenu === 'Batches' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {isEn ? 'Assigned Batches Management' : 'নির্ধারিত ব্যাচসমূহ ব্যবস্থাপনা'}
                        </h2>
                        <p className="text-xs text-slate-500 font-medium">
                          {isEn ? 'Real-time performance, syllabus progress, and student roster for SBMC' : 'এসবিএমসি কোর্সের ব্যাচ অগ্রগতি, সিলেবাস ও শিক্ষার্থী রোস্টার'}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {(['All', 'SBMC-01', 'SBMC-02'] as const).map((filter) => (
                          <button
                            key={filter}
                            onClick={() => setBatchTabFilter(filter)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                              batchTabFilter === filter
                                ? 'bg-[#13884D] text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {filter}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {batches
                        .filter((b) => batchTabFilter === 'All' || b.id === batchTabFilter)
                        .map((b) => (
                          <div key={b.id} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <h3 className="font-bold text-sm text-slate-900">{b.name}</h3>
                                <p className="text-xs text-slate-500 font-medium">{b.schedule}</p>
                              </div>
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                                {b.status}
                              </span>
                            </div>

                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-2">
                              <div className="flex justify-between">
                                <span className="text-slate-500">{isEn ? 'Instructor' : 'প্রশিক্ষক'}:</span>
                                <span className="font-bold text-slate-900">{isEn ? b.teacherEn : b.teacher}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">{isEn ? 'Enrolled Students' : 'মোট শিক্ষার্থী'}:</span>
                                <span className="font-bold text-slate-900">{formatNum(b.students, isEn)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-500">{isEn ? 'Modules Covered' : 'সিলেবাস সম্পন্ন'}:</span>
                                <span className="font-bold text-[#13884D]">{formatNum(b.modulesCovered, isEn)} / {formatNum(b.totalModules, isEn)}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4">
                      <h3 className="font-bold text-sm text-slate-900">
                        {isEn ? 'Enrolled Student Roster' : 'এনরোল্ড শিক্ষার্থী তালিকা'}
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                              <th className="py-2 px-3">Roll ID</th>
                              <th className="py-2 px-3">Name</th>
                              <th className="py-2 px-3">Batch</th>
                              <th className="py-2 px-3">Attendance</th>
                              <th className="py-2 px-3">Rating</th>
                              <th className="py-2 px-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-medium">
                            {rosterStudents.map((st) => (
                              <tr key={st.id} className="hover:bg-slate-50 transition">
                                <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{st.id}</td>
                                <td className="py-2.5 px-3 font-bold text-slate-900">{st.name}</td>
                                <td className="py-2.5 px-3 text-slate-600">{st.batch}</td>
                                <td className="py-2.5 px-3 font-semibold text-emerald-700">{formatPercent(st.attendance, isEn)}</td>
                                <td className="py-2.5 px-3 font-semibold text-amber-600">{formatNum(st.rating, isEn)} / 5</td>
                                <td className="py-2.5 px-3">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    st.status === 'Regular'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                                  }`}>
                                    {st.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: TEACHER MONITORING */}
                {activeMenu === 'Teachers' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {isEn ? 'Faculty Monitoring & Teaching Velocity' : 'শিক্ষক মনিটরিং ও পাঠদান গতিবিধি'}
                        </h2>
                        <p className="text-xs text-slate-500 font-medium">
                          {isEn ? 'Supervise assigned instructors, session attendance rates, and help desk SLA resolution' : 'নির্ধারিত শিক্ষকদের হাজিরা, গড় রেটিং এবং সহায়তা রিকোয়েস্ট নিষ্পত্তির সময়'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {teachers.map((t) => (
                        <div key={t.id} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#0B4A2D] font-bold flex items-center justify-center text-xs">
                              {t.name.slice(0, 2)}
                            </div>
                            <div>
                              <h4 className="font-bold text-xs text-slate-900">{t.name}</h4>
                              <p className="text-[11px] text-slate-500">{t.role} • {t.batch}</p>
                            </div>
                          </div>

                          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5">
                            <div className="flex justify-between">
                              <span className="text-slate-500">{isEn ? 'Classes Taken' : 'সম্পন্ন ক্লাস'}:</span>
                              <span className="font-bold text-slate-900">{formatNum(t.classesConducted, isEn)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">{isEn ? 'Attendance Rate' : 'হাজিরা হার'}:</span>
                              <span className="font-bold text-emerald-700">{formatPercent(t.attendanceRate, isEn)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">{isEn ? 'Average Rating' : 'গড় রেটিং'}:</span>
                              <span className="font-bold text-amber-600">★ {formatNum(t.rating, isEn)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">{isEn ? 'SLA Response Time' : 'গড় রেসপন্স সময়'}:</span>
                              <span className="font-bold text-slate-700 font-mono">{t.helpAvgTime}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: STUDENT PROGRESS / AT-RISK WATCHLIST */}
                {activeMenu === 'Students' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {isEn ? 'At-Risk Watchlist & Early Intervention' : 'ঝুঁকিপূর্ণ শিক্ষার্থী ও দ্রুত সহায়তা রেজিস্ট্রি'}
                        </h2>
                        <p className="text-xs text-slate-500 font-medium">
                          {isEn ? 'Early warning registry tracking consecutive absences and low comprehension scores' : 'টানা অনুপস্থিতি বা কম রেটিং প্রাপ্ত শিক্ষার্থীদের তালিকা'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {atRiskStudents.map((st) => (
                        <div key={st.id} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-bold text-sm text-slate-900">{st.name}</h4>
                              <p className="text-xs text-slate-500">{st.id} • {st.batch}</p>
                            </div>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
                              {st.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                            {st.reason}
                          </p>
                          <div className="flex justify-end pt-1">
                            <button
                              onClick={() => setFollowupModalStudent(st)}
                              className="px-4 py-1.5 bg-[#13884D] text-white rounded-xl text-xs font-bold hover:bg-[#0E6C3D] transition cursor-pointer flex items-center space-x-1"
                            >
                              <Send className="w-3.5 h-3.5 mr-1" />
                              <span>{isEn ? 'Direct Instructor Nudge' : 'শিক্ষককে নির্দেশনা পাঠান'}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: ATTENDANCE ANALYTICS */}
                {activeMenu === 'Attendance' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {isEn ? 'Attendance Analytics & Session Consensus' : 'হাজিরা অ্যানালিটিক্স ও সেশন হিস্ট্রি'}
                        </h2>
                        <p className="text-xs text-slate-500 font-medium">
                          {isEn ? 'Comprehensive session attendance tracking, QR verification velocity, and absence distribution' : 'প্রতিটি সেশনের উপস্থিতি এবং কিউআর ভেরিফিকেশন লগ'}
                        </p>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                              <th className="py-2.5 px-3">Session ID</th>
                              <th className="py-2.5 px-3">Date</th>
                              <th className="py-2.5 px-3">Batch</th>
                              <th className="py-2.5 px-3">Topic</th>
                              <th className="py-2.5 px-3">Present</th>
                              <th className="py-2.5 px-3">Absent</th>
                              <th className="py-2.5 px-3">Rate</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-medium">
                            {attendanceSessions.map((ses) => (
                              <tr key={ses.id} className="hover:bg-slate-50 transition">
                                <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{ses.id}</td>
                                <td className="py-2.5 px-3 text-slate-600">{ses.date}</td>
                                <td className="py-2.5 px-3 font-bold text-slate-800">{ses.batch}</td>
                                <td className="py-2.5 px-3 text-slate-700">{ses.topic}</td>
                                <td className="py-2.5 px-3 font-semibold text-emerald-700">{formatNum(ses.present, isEn)}</td>
                                <td className="py-2.5 px-3 font-semibold text-rose-600">{formatNum(ses.absent, isEn)}</td>
                                <td className="py-2.5 px-3 font-bold text-[#13884D]">{formatPercent(ses.rate, isEn)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 6: HELP REQUESTS */}
                {activeMenu === 'HelpRequests' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {isEn ? 'Help Queue & SLA Resolution Hub' : 'সহায়তা কিউ ও এসএলএ ট্র্যাকার'}
                        </h2>
                        <p className="text-xs text-slate-500 font-medium">
                          {isEn ? 'Student query tracking and teacher intervention velocity' : 'শিক্ষার্থীদের জিজ্ঞাসা ও শিক্ষকের উত্তর প্রদানের সময়'}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {helpQueue.map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-sm text-slate-900">{item.topic}</span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                item.status === 'New'
                                  ? 'bg-sky-100 text-sky-700'
                                  : item.status === 'In Progress'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}>
                                {item.status}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600">{item.query}</p>
                            <p className="text-[11px] text-slate-400">
                              {isEn ? 'From: ' : 'প্রেরক: '}{item.student} ({item.studentId}) • {item.batch} • {item.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 7: REPORTS */}
                {activeMenu === 'Reports' && (
                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {isEn ? 'Academic Reports & Analytics Hub' : 'একাডেমিক রিপোর্ট ও অ্যানালিটিক্স হাব'}
                        </h2>
                        <p className="text-xs text-slate-500 font-medium">
                          {isEn ? 'Export PDF & XLSX data digests for institution management' : 'মাসিক উপস্থিতি ডাইজেস্ট, ব্যাচ র‍্যাংকিং এবং প্রাতিষ্ঠানিক রিপোর্ট'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { title: isEn ? 'Monthly Attendance Digest' : 'মাসিক উপস্থিতি ডাইজেস্ট', desc: isEn ? 'PDF & Excel summaries of SBMC batches' : 'এসবিএমসি ব্যাচসমূহের উপস্থিতি সামারি' },
                        { title: isEn ? 'Comprehension Velocity Report' : 'শিখন মান ও ফিডব্যাক অ্যানালাইসিস', desc: isEn ? 'Understanding rating trends by class topic' : 'টপিকভিত্তিক গড় বোঝাপড়ার পরিসংখ্যান' },
                        { title: isEn ? 'Faculty SLA & Help Resolution' : 'ফ্যাকাল্টি রেসপন্স ও রেজোলিউশন রিপোর্ট', desc: isEn ? 'Teacher response timing and resolution rate' : 'শিক্ষকদের উত্তর প্রদান গতি ও সন্তুষ্টির রিপোর্ট' },
                        { title: isEn ? 'At-Risk Early Intervention Audit' : 'ঝুঁকিপূর্ণ শিক্ষার্থী ফলো-আপ অডিট', desc: isEn ? 'Log of absence counseling directives' : 'ধারাবাহিক অনুপস্থিত শিক্ষার্থীদের অ্যাকশন লগ' },
                      ].map((rep, idx) => (
                        <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs flex items-center justify-between">
                          <div>
                            <h4 className="font-bold text-xs text-slate-900">{rep.title}</h4>
                            <p className="text-[11px] text-slate-500 mt-0.5">{rep.desc}</p>
                          </div>
                          <button
                            onClick={() => alert(isEn ? 'Exporting report...' : 'রিপোর্ট ডাউনলোড হচ্ছে...')}
                            className="p-2.5 bg-emerald-50 text-[#13884D] hover:bg-emerald-100 rounded-xl transition cursor-pointer"
                            title="Download Report"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </main>
          </div>
        )}

        {/* ======================================================== */}
        {/* 2. MOBILE VIEW (Exact Phone Screen Mockup from Image)    */}
        {/* ======================================================== */}
        {viewMode === 'mobile' && (
          <div className="w-full max-w-[390px] mx-auto bg-[#F4F8F5] rounded-[44px] shadow-2xl border-[10px] border-slate-900 overflow-hidden relative flex flex-col h-[820px] max-h-[92vh] ring-4 ring-slate-900/10">
            
            {/* iPhone Top Status Bar */}
            <div className="h-10 bg-white px-7 flex items-center justify-between text-xs font-semibold text-slate-800 shrink-0 select-none">
              <span>9:41</span>
              <div className="w-20 h-4 bg-slate-900 rounded-full mx-auto" />
              <div className="flex items-center space-x-1.5 text-slate-800">
                <Wifi className="w-3.5 h-3.5" />
                <Battery className="w-4 h-4" />
              </div>
            </div>

            {/* Mobile App Header Bar */}
            <div className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between shrink-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#13884D]">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="text-center">
                  <span className="font-extrabold text-sm text-slate-900 leading-tight block">ASSDI</span>
                  <span className="text-[9px] text-slate-400 block leading-tight">Skill Development Institute</span>
                </div>
              </div>

              <button
                onClick={() => setActiveMenu('HelpRequests')}
                className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition relative cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-rose-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                  2
                </span>
              </button>
            </div>

            {/* Mobile Scrollable Main Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
              
              {/* Green Scoped Course Card */}
              <div className="bg-gradient-to-r from-[#0B4A2D] to-[#13884D] rounded-2xl p-4 text-white shadow-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <button
                      onClick={() => setCourseDetailsModalOpen(true)}
                      className="flex items-center space-x-1.5 font-bold text-sm text-white hover:underline cursor-pointer"
                    >
                      <span>SBMC</span>
                      <ChevronDown className="w-3.5 h-3.5 text-emerald-200" />
                    </button>
                    <p className="text-[11px] text-emerald-100 font-medium">
                      {isEn ? 'Course Coordinator Dashboard' : 'কোর্স কো-অর্ডিনেটর ড্যাশবোর্ড'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 2x2 Grid of Top Stats */}
              <div className="grid grid-cols-2 gap-3">
                {/* Total Students */}
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <Users className="w-4 h-4 text-[#13884D]" />
                    <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-full">
                      ↑ +12%
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-medium block">
                      {isEn ? 'Total Students' : 'মোট শিক্ষার্থী'}
                    </span>
                    <span className="text-lg font-black text-slate-900 block mt-0.5">
                      {isEn ? '1,248' : '১,২৪৮'}
                    </span>
                  </div>
                </div>

                {/* Active Batches */}
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <Layers className="w-4 h-4 text-[#13884D]" />
                    <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-full">
                      ↑ +1
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-medium block">
                      {isEn ? 'Active Batches' : 'সক্রিয় ব্যাচ'}
                    </span>
                    <span className="text-lg font-black text-slate-900 block mt-0.5">
                      {formatNum(12, isEn)}
                    </span>
                  </div>
                </div>

                {/* Teachers */}
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <GraduationCap className="w-4 h-4 text-[#13884D]" />
                    <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-full">
                      ↑ +2
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-medium block">
                      {isEn ? 'Teachers' : 'শিক্ষক সংখ্যা'}
                    </span>
                    <span className="text-lg font-black text-slate-900 block mt-0.5">
                      {formatNum(28, isEn)}
                    </span>
                  </div>
                </div>

                {/* Today's Classes */}
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <Calendar className="w-4 h-4 text-[#13884D]" />
                    <span className="text-[9px] font-bold text-emerald-800 bg-emerald-100/70 px-1.5 py-0.2 rounded-full">
                      {isEn ? '→ On Duty' : '→ ডিউটি'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-medium block">
                      {isEn ? "Today's Classes" : 'আজকের ক্লাস'}
                    </span>
                    <span className="text-lg font-black text-slate-900 block mt-0.5">
                      {formatNum(6, isEn)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Centered Filter Button */}
              <div className="flex justify-center">
                <button
                  onClick={() => setMobileFilterOpen(true)}
                  className="px-4 py-1.5 bg-white border border-slate-200 text-slate-700 hover:text-emerald-800 rounded-full text-xs font-bold shadow-2xs flex items-center space-x-1.5 cursor-pointer active:scale-95 transition"
                >
                  <Filter className="w-3.5 h-3.5 text-slate-500" />
                  <span>{isEn ? 'Filter' : 'ফিল্টার'}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
              </div>

              {/* Compact Course Performance Chart */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <div className="flex items-center space-x-2">
                    <BarChart2 className="w-4 h-4 text-[#13884D]" />
                    <h4 className="font-bold text-xs text-slate-900">
                      {isEn ? 'Course Performance' : 'কোর্স পারফরম্যান্স'}
                    </h4>
                  </div>
                  <button
                    onClick={() => setActiveMenu('Reports')}
                    className="text-[11px] font-bold text-[#13884D] hover:underline cursor-pointer"
                  >
                    {isEn ? 'View All →' : 'সব দেখুন →'}
                  </button>
                </div>

                {/* 3 Compact Bars */}
                <div className="pt-1">
                  <div className="h-36 flex items-end justify-between px-3 border-b border-slate-200 relative">
                    <div className="absolute inset-x-0 top-0 border-b border-dashed border-slate-100 flex items-center text-[9px] text-slate-400 -translate-y-2">
                      100%
                    </div>
                    <div className="absolute inset-x-0 top-[50%] border-b border-dashed border-slate-100 flex items-center text-[9px] text-slate-400 -translate-y-2">
                      50%
                    </div>

                    {coursePerformanceData.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex flex-col items-center space-y-1.5 z-10">
                        <div className="flex items-end space-x-1 h-28">
                          <div
                            className="w-3 bg-[#13884D] rounded-t-xs"
                            style={{ height: `${item.attendance * 0.28 * 3.4}px` }}
                          />
                          <div
                            className="w-3 bg-[#1E293B] rounded-t-xs"
                            style={{ height: `${item.progress * 0.28 * 3.4}px` }}
                          />
                        </div>
                        <span className="text-[10px] font-semibold text-slate-600">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stacked Navigation Cards with Chevrons */}
              <div className="space-y-2 pt-1">
                {/* Batch-wise Performance */}
                <button
                  onClick={() => setActiveMenu('Batches')}
                  className="w-full bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between text-left hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-xs text-slate-800">
                      {isEn ? 'Batch-wise Performance' : 'ব্যাচভিত্তিক পারফরম্যান্স'}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>

                {/* Teacher-wise Performance */}
                <button
                  onClick={() => setActiveMenu('Teachers')}
                  className="w-full bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between text-left hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-xs text-slate-800">
                      {isEn ? 'Teacher-wise Performance' : 'শিক্ষকভিত্তিক পারফরম্যান্স'}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>

                {/* Students Requiring Attention */}
                <button
                  onClick={() => setActiveMenu('Students')}
                  className="w-full bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between text-left hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-xs text-slate-800">
                        {isEn ? 'Students Requiring Attention' : 'নজরদারি প্রয়োজন এমন শিক্ষার্থী'}
                      </span>
                      <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-rose-500 text-white">
                        2
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>

                {/* Help Requests */}
                <button
                  onClick={() => setActiveMenu('HelpRequests')}
                  className="w-full bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between text-left hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                      <Headphones className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-xs text-slate-800">
                      {isEn ? 'Help Requests' : 'সহায়তা রিকোয়েস্ট'}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>

            </div>

            {/* Fixed Mobile Bottom Navigation Bar */}
            <div className="h-16 bg-white border-t border-slate-200/90 px-6 flex items-center justify-between absolute bottom-0 inset-x-0 z-30 select-none">
              <button
                onClick={() => setActiveMenu('Overview')}
                className={`flex flex-col items-center space-y-1 cursor-pointer transition ${
                  activeMenu === 'Overview' || activeMenu === 'Dashboard' ? 'text-[#13884D]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <LayoutDashboard className="w-5 h-5" />
                <span className="text-[10px] font-bold">{isEn ? 'Home' : 'হোম'}</span>
              </button>

              <button
                onClick={() => setActiveMenu('Batches')}
                className={`flex flex-col items-center space-y-1 cursor-pointer transition ${
                  activeMenu === 'Batches' ? 'text-[#13884D]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Layers className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{isEn ? 'Batches' : 'ব্যাচ'}</span>
              </button>

              <button
                onClick={() => setActiveMenu('Reports')}
                className={`flex flex-col items-center space-y-1 cursor-pointer transition ${
                  activeMenu === 'Reports' ? 'text-[#13884D]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{isEn ? 'Reports' : 'রিপোর্ট'}</span>
              </button>

              <button
                onClick={() => setActiveMenu('Teachers')}
                className={`flex flex-col items-center space-y-1 cursor-pointer transition ${
                  activeMenu === 'Teachers' ? 'text-[#13884D]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <User className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{isEn ? 'Profile' : 'প্রোফাইল'}</span>
              </button>
            </div>
          </div>
        )}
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
                  <span className="font-bold text-sm text-white">ASSDI EduManage</span>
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
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition cursor-pointer ${
                        isActive
                          ? 'bg-[#13884D] text-white font-bold shadow-xs'
                          : 'text-emerald-100/75 hover:bg-emerald-900/50 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-4 h-4" />
                        <span>{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.2 bg-rose-500 text-white rounded-full text-[9px] font-bold">
                          {item.badge}
                        </span>
                      )}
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
      {/* MOBILE FILTER MODAL                                      */}
      {/* ======================================================== */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-[#13884D]" />
                <h3 className="font-bold text-sm text-slate-900">
                  {isEn ? 'Filter Course Data' : 'কোর্স ডাটা ফিল্টার'}
                </h3>
              </div>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">{isEn ? 'Batch' : 'ব্যাচ'}</label>
                <select
                  value={selectedBatch}
                  onChange={(e) => setSelectedBatch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 outline-none"
                >
                  <option value="All">{isEn ? 'All Batches (2)' : 'সকল ব্যাচ (২টি)'}</option>
                  <option value="SBMC-01">SBMC Batch 01</option>
                  <option value="SBMC-02">SBMC Batch 02</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">{isEn ? 'Instructor' : 'প্রশিক্ষক'}</label>
                <select
                  value={selectedTeacher}
                  onChange={(e) => setSelectedTeacher(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 outline-none"
                >
                  <option value="All">{isEn ? 'All Teachers (3)' : 'সকল শিক্ষক (৩ জন)'}</option>
                  <option value="T-101">{isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন'}</option>
                  <option value="T-102">{isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ'}</option>
                  <option value="T-103">{isEn ? 'Nurul Islam' : 'নুরুল ইসলাম'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">{isEn ? 'Date Range' : 'সময়কাল'}</label>
                <select
                  value={selectedDateRange}
                  onChange={(e) => setSelectedDateRange(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 outline-none"
                >
                  <option value="Today">{isEn ? 'Today' : 'আজকের দিন'}</option>
                  <option value="This Week">{isEn ? 'This Week' : 'চলতি সপ্তাহ'}</option>
                  <option value="This Month">{isEn ? 'This Month' : 'চলতি মাস'}</option>
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setSelectedBatch('All');
                  setSelectedTeacher('All');
                  setSelectedDateRange('This Month');
                  setMobileFilterOpen(false);
                }}
                className="w-1/2 py-2.5 text-xs font-semibold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition"
              >
                {isEn ? 'Reset' : 'রিসেট'}
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-1/2 py-2.5 text-xs font-bold text-white bg-[#13884D] rounded-xl hover:bg-[#0E6C3D] transition shadow-xs"
              >
                {isEn ? 'Apply Filters' : 'ফিল্টার প্রয়োগ'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* COURSE DETAILS MODAL                                     */}
      {/* ======================================================== */}
      {courseDetailsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-[#13884D]" />
                <h3 className="font-bold text-sm text-slate-900">
                  {isEn ? 'Course Scope & Syllabus Blueprint' : 'কোর্স কর্তৃত্ব ও সিলেবাস ব্লুপ্রিন্ট'}
                </h3>
              </div>
              <button
                onClick={() => setCourseDetailsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 space-y-1 text-xs">
              <h4 className="font-bold text-emerald-950 text-sm">{assignedCourseInfo.name}</h4>
              <p className="text-emerald-800 text-[11px]">{assignedCourseInfo.department}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">{isEn ? 'Duration' : 'কোর্স মেয়াদ'}</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{isEn ? '24 Weeks (6 Months)' : '২৪ সপ্তাহ (৬ মাস)'}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">{isEn ? 'Total Cohorts' : 'মোট ব্যাচ'}</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{formatNum(12, isEn)} {isEn ? 'Batches' : 'টি ব্যাচ'}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">{isEn ? 'Enrolled Students' : 'মোট শিক্ষার্থী'}</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{isEn ? '1,248' : '১,২৪৮'}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">{isEn ? 'Total Instructors' : 'শিক্ষক সংখ্যা'}</span>
                <span className="font-bold text-slate-900 mt-0.5 block">{formatNum(28, isEn)} {isEn ? 'Faculty' : 'জন শিক্ষক'}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCourseDetailsModalOpen(false)}
                className="py-2 px-5 rounded-xl text-xs font-bold text-white bg-[#13884D] hover:bg-[#0E6C3D] transition shadow-xs cursor-pointer"
              >
                {isEn ? 'Close' : 'বন্ধ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* FOLLOW-UP INTERVENTION MODAL                             */}
      {/* ======================================================== */}
      {followupModalStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Send className="w-5 h-5 text-[#13884D]" />
                <h3 className="font-bold text-sm text-slate-900">
                  {isEn ? 'Send Teacher Follow-Up Directive' : 'শিক্ষককে ফলো-আপ নির্দেশনা পাঠান'}
                </h3>
              </div>
              <button
                onClick={() => setFollowupModalStudent(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-xs space-y-1">
              <p className="font-bold text-emerald-950">
                {isEn ? 'Target Student: ' : 'শিক্ষার্থী: '}{followupModalStudent.name} ({followupModalStudent.id})
              </p>
              <p className="text-emerald-800 text-[11px]">
                {isEn ? 'Assigned Instructor: ' : 'দায়িত্বপ্রাপ্ত শিক্ষক: '}{followupModalStudent.teacher} • {followupModalStudent.batch}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isEn ? 'Directive / Counseling Note for Teacher' : 'শিক্ষকের প্রতি বিশেষ দিকনির্দেশনা'}
              </label>
              <textarea
                rows={3}
                value={followupNote}
                onChange={(e) => setFollowupNote(e.target.value)}
                placeholder={isEn ? 'e.g. Please arrange a 15-minute 1-on-1 counseling session regarding consecutive absence...' : 'যেমন: টানা অনুপস্থিতির কারণ জানতে শিক্ষার্থীর সাথে ১৫ মিনিটের কাউন্সেলিং সেশন নিশ্চিত করুন...'}
                className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:ring-1 focus:ring-[#13884D] outline-none"
              />
            </div>

            {followupSentSuccess && (
              <div className="p-2.5 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold">
                  {isEn ? 'Follow-up directive dispatched successfully!' : 'ফলো-আপ নির্দেশনা সফলভাবে পাঠানো হয়েছে!'}
                </span>
              </div>
            )}

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setFollowupModalStudent(null)}
                className="py-2 px-4 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                {isEn ? 'Cancel' : 'বাতিল'}
              </button>
              <button
                type="button"
                onClick={handleSendFollowup}
                className="py-2 px-4 rounded-xl text-xs font-bold text-white bg-[#13884D] hover:bg-[#0E6C3D] shadow-xs cursor-pointer"
              >
                {isEn ? 'Dispatch Directive' : 'নির্দেশনা পাঠান'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <footer className="w-full text-center py-3 text-xs text-slate-400 font-medium border-t border-slate-200/60 bg-white shrink-0">
        <p>
          © {isEn ? new Date().getFullYear() : toBnDigits(new Date().getFullYear())} ASSDI EduManage |{' '}
          {isEn ? 'Course Coordinator Console • As-Sunnah Skill Development Institute' : 'কোর্স কো-অর্ডিনেটর কনসোল • আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট'}
        </p>
      </footer>
    </div>
  );
}
'''

with open('/home/emran/Documents/ASSDI/apps/web/src/app/coordinator/dashboard/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Successfully written coordinator dashboard page!")
