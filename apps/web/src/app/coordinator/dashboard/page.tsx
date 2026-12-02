'use client';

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
    { id: 'Students', name: isEn ? 'Student Progress' : 'শিক্ষার্থী অগ্রগতি', icon: TrendingUp, badge: isEn ? '2' : toBnDigits(2) },
    { id: 'HelpRequests', name: isEn ? 'Help Requests' : 'সহায়তা রিকোয়েস্ট', icon: Headphones, badge: isEn ? '2' : toBnDigits(2) },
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
      name: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১',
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
      name: isEn ? 'SBMC Batch 02' : 'এসবিএমসি ব্যাচ ০২',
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
      batch: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১',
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
      batch: isEn ? 'SBMC Batch 02' : 'এসবিএমসি ব্যাচ ০২',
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
      batch: isEn ? 'SBMC Modules' : 'এসবিএমসি মডিউলস',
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
      batch: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১',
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
      batch: isEn ? 'SBMC Batch 02' : 'এসবিএমসি ব্যাচ ০২',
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
      batch: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১',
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
      batch: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১',
      topic: isEn ? 'Network Issue in Class' : 'ক্লাসে নেটওয়ার্ক সমস্যা',
      query: isEn ? 'Could not access the interactive case study module during lab session.' : 'ল্যাব চলাকালে কেস স্টাডি মডিউল ওপেন করতে সমস্যা হয়েছিল।',
      time: isEn ? '2h ago' : '২ ঘণ্টা আগে',
      status: 'New',
      teacher: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
    },
    {
      id: 'HQ-302',
      student: isEn ? 'Saiful Islam' : 'সাইফুল ইসলাম',
      studentId: 'S-1052',
      batch: isEn ? 'SBMC Batch 02' : 'এসবিএমসি ব্যাচ ০২',
      topic: isEn ? 'Topic Not Clear' : 'টপিক পরিষ্কার নয়',
      query: isEn ? 'Need clarification on Cash Flow forecasting vs P&L account differences.' : 'ক্যাশ ফ্লো প্রক্ষেপণ এবং লাভ-ক্ষতি হিসাবের পার্থক্য পরিষ্কার বুঝতে সহায়তা চাই।',
      time: isEn ? '3h ago' : '৩ ঘণ্টা আগে',
      status: 'New',
      teacher: isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ',
    },
    {
      id: 'HQ-299',
      student: isEn ? 'Habibur Rahman' : 'হাবিবুর রহমান',
      studentId: 'S-1065',
      batch: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১',
      topic: isEn ? 'Break-even Point Formula' : 'ব্রেক-ইভেন পয়েন্ট নির্ণয়',
      query: isEn ? 'Unit pricing and contribution margin calculation doubts.' : 'একক মূল্য এবং কন্ট্রিবিউশন মার্জিন হিসাব বুঝতে সহায়তা প্রয়োজন।',
      time: isEn ? '5h ago' : '৫ ঘণ্টা আগে',
      status: 'In Progress',
      teacher: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
    },
    {
      id: 'HQ-298',
      student: isEn ? 'Nasir Uddin' : 'নাসির উদ্দিন',
      studentId: 'S-1070',
      batch: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১',
      topic: isEn ? 'Inventory Valuation' : 'মজুদ পণ্য মূল্যায়ন',
      query: isEn ? 'Resolved during class review session.' : 'ক্লাসের পর রিভিউ সেশনে বুঝিয়ে দেওয়া হয়েছে।',
      time: isEn ? '1d ago' : '১ দিন আগে',
      status: 'Resolved',
      teacher: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
    },
  ];

  // Search items for Coordinator
  const coordinatorSearchItems = [
    ...batches.map((b) => ({
      type: 'batch',
      titleEn: b.name,
      titleBn: b.name,
      subEn: `${b.teacherEn} • ${b.schedule}`,
      subBn: `${b.teacher} • ${b.schedule}`,
      tab: 'Batches',
    })),
    ...teachers.map((t) => ({
      type: 'teacher',
      titleEn: t.name,
      titleBn: t.name,
      subEn: `${t.role} • ${t.batch}`,
      subBn: `${t.role} • ${t.batch}`,
      tab: 'Teachers',
    })),
    ...atRiskStudents.map((s) => ({
      type: 'student',
      titleEn: s.name,
      titleBn: s.name,
      subEn: `${s.batch} • ${s.subtitle}`,
      subBn: `${s.batch} • ${s.subtitle}`,
      tab: 'Students',
    })),
    {
      type: 'course',
      titleEn: assignedCourseInfo.name,
      titleBn: assignedCourseInfo.name,
      subEn: `${assignedCourseInfo.totalBatches} Batches • ${assignedCourseInfo.totalStudents} Students`,
      subBn: `${toBnDigits(assignedCourseInfo.totalBatches)}টি ব্যাচ • ${toBnDigits(assignedCourseInfo.totalStudents)} জন শিক্ষার্থী`,
      tab: 'CourseOverview',
    },
  ];

  const filteredCoordinatorItems = coordinatorSearchItems.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      item.titleEn.toLowerCase().includes(q) ||
      item.titleBn.toLowerCase().includes(q) ||
      item.subEn.toLowerCase().includes(q) ||
      item.subBn.toLowerCase().includes(q) ||
      item.tab.toLowerCase().includes(q) ||
      q === 'class' ||
      q === 'ক্লাস'
    );
  });

  // Course Performance Bar Chart Data (3 Official Course Departments)
  const coursePerformanceData = [
    { label: isEn ? 'Business Operation' : 'বিজনেস অপারেশন', attendance: 95, progress: 89 },
    { label: isEn ? 'Creative' : 'ক্রিয়েটিভ', attendance: 93, progress: 86 },
    { label: isEn ? 'AI Automation' : 'এআই অটোমেশন', attendance: 94, progress: 88 },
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
    { id: 'SES-01', date: isEn ? '24 Nov 2026' : '২৪ নভে ২০২৬', batch: 'SBMC-01', topic: isEn ? 'Business Operation Setup' : 'বিজনেস অপারেশন সেটাপ', present: 37, absent: 3, rate: 92.5, scanned: 37 },
    { id: 'SES-02', date: isEn ? '24 Nov 2026' : '২৪ নভে ২০২৬', batch: 'SBMC-02', topic: isEn ? 'Market Analysis & Costing' : 'মার্কেট অ্যানালাইসিস ও কস্টিং', present: 33, absent: 5, rate: 86.8, scanned: 32 },
    { id: 'SES-03', date: isEn ? '22 Nov 2026' : '২২ নভে ২০২৬', batch: 'SBMC-01', topic: isEn ? 'Cash Flow Management' : 'ক্যাশ ফ্লো ম্যানেজমেন্ট', present: 38, absent: 2, rate: 95.0, scanned: 38 },
    { id: 'SES-04', date: isEn ? '22 Nov 2026' : '২২ নভে ২০২৬', batch: 'SBMC-02', topic: isEn ? 'Vendor Contract Strategy' : 'ভেন্ডর চুক্তি ও কৌশল', present: 34, absent: 4, rate: 89.5, scanned: 34 },
    { id: 'SES-05', date: isEn ? '20 Nov 2026' : '২০ নভে ২০২৬', batch: 'SBMC-01', topic: isEn ? 'Trade Licensing Procedure' : 'ট্রেড লাইসেন্স নিয়মাবলী', present: 36, absent: 4, rate: 90.0, scanned: 35 },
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
      {/* MAIN CONTAINER: SIDEBAR + WORKSPACE                      */}
      {/* ======================================================== */}
      <div className={`flex-1 flex min-h-0 ${viewMode === 'mobile' ? 'sm:py-8 sm:px-4 sm:items-center sm:justify-center sm:bg-slate-900/10' : ''}`}>
        
        {/* ======================================================== */}
        {/* 1. DESKTOP VIEW                                          */}
        {/* ======================================================== */}
        {viewMode === 'desktop' && (
          <div className="flex-1 flex min-w-0 h-screen overflow-hidden">
            
            {/* Desktop Left Sidebar (Matching Light Mint Theme & Flowing Waves) */}
            <aside className="hidden lg:flex w-64 lg:w-72 bg-gradient-to-b from-[#FCFEFD] via-[#F3FEF7] to-[#EAF8F0] text-slate-800 flex-col shrink-0 select-none sticky top-0 h-screen z-20 relative shadow-sm">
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

                {/* Sidebar Navigation */}
                <nav className="px-3 py-2 space-y-1.5 font-bold text-xs lg:text-[14px]">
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
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition cursor-pointer text-left ${
                          isActive
                            ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                            : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                        }`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-[#14A34E]'}`} />
                          <span className="truncate">{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className="w-5 h-5 rounded-full text-[10px] font-bold bg-[#E53935] text-white flex items-center justify-center shrink-0 shadow-xs tabular-nums">
                            {item.badge}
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
                  <div className="bg-[#EAF8F0] border border-[#C5EBD4] rounded-2xl p-2.5 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 ring-2 ring-emerald-500/20 shadow-2xs">
                        <img
                          src="/images/coordinator_avatar.png"
                          alt="Coordinator Avatar"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs lg:text-sm font-extrabold text-slate-900 truncate">Md. Rahman</div>
                        <div className="text-[10px] lg:text-xs text-slate-600 font-medium truncate">
                          {isEn ? 'Course Coordinator' : 'কোর্স কো-অর্ডিনেটর'}
                        </div>
                      </div>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-[#14A34E] ring-4 ring-[#C5EBD4]" />
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-2xl text-xs lg:text-sm font-bold text-[#E53935] bg-white hover:bg-rose-50/60 border border-emerald-200/90 transition cursor-pointer shadow-2xs"
                  >
                    <LogOut className="w-4 h-4 text-[#E53935]" />
                    <span>{isEn ? 'Logout' : 'লগআউট'}</span>
                  </button>

                  <div className="pt-2 pb-3 text-center">
                    <div className="text-[11px] lg:text-xs font-semibold text-[#128B47] uppercase tracking-wider">
                      {isEn ? 'As-Sunnah Foundation' : 'আস-সুন্নাহ ফাউন্ডেশন'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </aside>

            {/* Desktop Main Workspace Area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
              
              {/* Top Utility Header inside Dashboard (Expanded & Mobile-Optimized) */}
              <header className="h-16 bg-white border-b border-slate-200/80 px-2.5 sm:px-6 flex items-center justify-between sticky top-0 z-30 shrink-0 w-full">
                {/* Left: Mobile menu toggle + Role indicator */}
                <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
                  <button
                    onClick={() => setMobileMenuOpen(true)}
                    className="p-1.5 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition cursor-pointer shrink-0 lg:hidden assdi-pill-btn"
                    title={isEn ? "Open menu" : "মেন্যু খুলুন"}
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                  <div className="hidden sm:flex items-center space-x-2">
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#13884D] text-xs font-semibold shadow-2xs">
                      <GraduationCap className="w-4 h-4 text-[#13884D]" />
                      <span>{isEn ? 'Course Coordinator Console' : 'কোর্স কো-অর্ডিনেটর কনসোল'}</span>
                    </span>
                  </div>
                </div>

                {/* Center: Search Bar with Live Palette Dropdown */}
                <div className="flex-1 min-w-[76px] mx-1 sm:mx-4 max-w-none sm:max-w-md relative">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={isEn ? 'Search...' : 'খুঁজুন...'}
                      className={`w-full bg-[#F4F8F5] border border-slate-200 rounded-full pl-7 sm:pl-8 ${searchQuery ? 'pr-6 sm:pr-7' : 'pr-2.5 sm:pr-7'} py-1.5 sm:py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#13884D]`}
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
                      {filteredCoordinatorItems.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-500">
                          {isEn
                            ? `No results found for "${searchQuery}"`
                            : `"${searchQuery}" সম্পর্কিত কোনো ফলাফল পাওয়া যায়নি`}
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          {filteredCoordinatorItems.map((item, idx) => (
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
                                  <Layers className="w-3.5 h-3.5" />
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

                {/* Right Cluster */}
                <div className="flex items-center space-x-1 sm:space-x-3 shrink-0">
                  {/* Scoped Course Dropdown - hidden on small mobile to give search bar and icons ample room */}
                  <div className="relative hidden md:block">
                    <button
                      onClick={() => setCourseDetailsModalOpen(true)}
                      className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200/80 text-emerald-800 rounded-full text-xs font-bold hover:bg-emerald-100/70 transition cursor-pointer shadow-2xs whitespace-nowrap assdi-pill-btn"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-[#13884D]" />
                      <span>SBMC</span>
                      <ChevronDown className="w-3 h-3 text-emerald-600" />
                    </button>
                  </div>

                  {/* Simulator Toggle */}
                  <div className="hidden sm:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
                    <button
                      onClick={() => setViewMode('desktop')}
                      className="p-1.5 rounded transition cursor-pointer bg-white text-emerald-800 font-bold shadow-2xs assdi-pill-btn"
                      title={isEn ? 'Desktop View' : 'ডেস্কটপ ভিউ'}
                    >
                      <Monitor className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('mobile')}
                      className="p-1.5 rounded transition cursor-pointer text-slate-500 hover:text-slate-900 assdi-pill-btn"
                      title={isEn ? 'Mobile View' : 'মোবাইল স্ক্রিন'}
                    >
                      <Smartphone className="w-4 h-4" />
                    </button>
                  </div>

                  <LanguageToggle onChange={setLang} className="scale-95 sm:scale-100 origin-right" />

                  {/* Notification Bell */}
                  <button
                    onClick={() => setActiveMenu('HelpRequests')}
                    className="p-1.5 sm:p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition relative cursor-pointer shrink-0 assdi-pill-btn"
                    title={isEn ? 'Notifications & Help Requests' : 'নোটিফিকেশন ও সহায়তা রিকোয়েস্ট'}
                  >
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                      {isEn ? '2' : toBnDigits(2)}
                    </span>
                  </button>

                  {/* Profile Badge */}
                  <div className="flex items-center space-x-1.5 sm:space-x-2 pl-1 sm:pl-2 border-l border-slate-200 shrink-0">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#13884D] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                      MR
                    </div>
                    <div className="text-left hidden xl:block">
                      <div className="text-xs font-bold text-slate-800 leading-tight">Md. Rahman</div>
                      <div className="text-[10px] text-slate-500 leading-tight">
                        {isEn ? 'Course Coordinator' : 'কোর্স কো-অর্ডিনেটর'}
                      </div>
                    </div>
                  </div>

                  {/* Quick Logout */}
                  <button
                    onClick={handleLogout}
                    title={isEn ? "Logout" : "লগআউট"}
                    className="p-1 sm:p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer shrink-0 assdi-pill-btn"
                  >
                    <LogOut className="w-4 h-4 lg:w-4.5 lg:h-4.5" strokeWidth={1.75} />
                  </button>
                </div>
              </header>

              {/* Main Content Body - generous top padding prevents header overlap clipping */}
              <div className="p-3.5 sm:p-6 lg:p-8 pt-4 sm:pt-6 space-y-5 sm:space-y-6 max-w-7xl mx-auto w-full min-w-0">
                
                {/* Dynamic Breadcrumb & Header for Sub-Tabs (Hidden on Overview for Zero Clutter & Maximum Space) */}
                {activeMenu !== 'Overview' && activeMenu !== 'CourseOverview' && activeMenu !== 'Dashboard' && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200/80">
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
                        {navItems.find((n) => n.id === activeMenu)?.name || activeMenu}
                      </h1>
                    </div>

                    {/* Date Picker Pill */}
                    <div className="flex items-center space-x-2 self-start sm:self-auto">
                      <button className="flex items-center space-x-2 px-3.5 py-1.5 bg-white border border-slate-200/90 rounded-full text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 transition cursor-pointer whitespace-nowrap assdi-pill-btn">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{isEn ? '23 Nov 2026' : '২৩ নভেম্বর ২০২৬'}</span>
                        <ChevronDown className="w-3 h-3 text-slate-400" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Render Content Based on Active Menu */}
                {(activeMenu === 'Overview' || activeMenu === 'CourseOverview' || activeMenu === 'Dashboard') && (
                  <div className="space-y-6">
                    
                    {/* Harmonized Coordinator Course Welcome Banner (Desktop Only) */}
                    <div className="relative w-full rounded-2xl overflow-hidden border border-emerald-200/80 shadow-2xs bg-gradient-to-r from-[#D7F0DF] via-[#E8F7ED] to-[#E5F5EB] hidden lg:flex items-center justify-between p-3.5 sm:p-4 lg:p-5 min-h-[92px] lg:min-h-[105px]">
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
                            src="/images/coordinator_avatar.png"
                            alt="Coordinator Avatar"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-base sm:text-xl lg:text-2xl font-black text-slate-900 leading-tight truncate">
                            {isEn ? 'Welcome, Md. Rahman!' : 'স্বাগতম, মোঃ রহমান!'}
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

                    {/* 8 Core KPI Cards (2 rows of 4 cards) */}
                    <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                      {[
                        {
                          id: 'students',
                          title: isEn ? 'Total Students' : 'মোট শিক্ষার্থী',
                          value: isEn ? '1,248' : '১,২৪৮',
                          badge: '↑ +12%',
                          badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                          icon: Users,
                        },
                        {
                          id: 'batches',
                          title: isEn ? 'Active Batches' : 'সক্রিয় ব্যাচ',
                          value: formatNum(12, isEn),
                          badge: '↑ +1',
                          badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                          icon: Layers,
                        },
                        {
                          id: 'teachers',
                          title: isEn ? 'Total Teachers' : 'মোট শিক্ষক',
                          value: formatNum(28, isEn),
                          badge: '↑ +2',
                          badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                          icon: GraduationCap,
                        },
                        {
                          id: 'classes',
                          title: isEn ? "Today's Classes" : 'আজকের ক্লাস',
                          value: formatNum(6, isEn),
                          badge: isEn ? 'On Duty' : 'অন-ডিউটি',
                          badgeCls: 'text-emerald-800 bg-emerald-100/70 border-emerald-200',
                          icon: Calendar,
                        },
                        {
                          id: 'attendance',
                          title: isEn ? 'Overall Attendance' : 'সার্বিক হাজিরা',
                          value: formatPercent(94.2, isEn),
                          badge: '↑ +1.8%',
                          badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                          icon: Clock,
                        },
                        {
                          id: 'progress',
                          title: isEn ? 'Learning Progress' : 'শিখন অগ্রগতি',
                          value: formatPercent(87.5, isEn),
                          badge: '↑ +3.4%',
                          badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                          icon: TrendingUp,
                        },
                        {
                          id: 'help_total',
                          title: isEn ? 'Total Help Requests' : 'সহায়তা রিকোয়েস্ট',
                          value: formatNum(14, isEn),
                          badge: '↑ +1',
                          badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                          icon: HelpCircle,
                        },
                        {
                          id: 'help_pending',
                          title: isEn ? 'Pending Help' : 'পেন্ডিং রিকোয়েস্ট',
                          value: formatNum(3, isEn),
                          badge: '↑ +1',
                          badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                          icon: Clock,
                        },
                      ].map((card, idx) => {
                        const CardIcon = card.icon;
                        const delayCls = ['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4];
                        return (
                          <div
                            key={card.id}
                            className={`bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 sm:space-y-3 hover:border-emerald-300 assdi-dash-card assdi-enter-up ${delayCls}`}
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-lg sm:rounded-xl bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                                <CardIcon className="w-4 h-4" />
                              </div>
                              <span className={`text-[9.5px] sm:text-[10.5px] lg:text-xs font-semibold px-2 py-0.5 rounded-full border tabular-nums font-mono whitespace-nowrap ${card.badgeCls}`}>
                                {isEn ? card.badge : toBnDigits(card.badge)}
                              </span>
                            </div>
                            <div>
                              <span className="text-[11.5px] sm:text-xs lg:text-[13.5px] text-slate-500 font-semibold block truncate">
                                {card.title}
                              </span>
                              <span className="text-xl sm:text-2xl lg:text-3xl font-bold font-numeric tabular-nums text-slate-900 tracking-tight mt-0.5 block">
                                {card.value}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Middle Section: Course Performance (65%) & Students Requiring Attention (35%) */}
                    <div className="grid gap-6 grid-cols-1 lg:grid-cols-12">
                      
                      {/* Left: Course Performance Dual-Bar Chart */}
                      <div className="lg:col-span-8 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 assdi-dash-card assdi-enter-up assdi-delay-70">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                          <div className="flex items-center space-x-2">
                            <BarChart2 className="w-4 h-4 text-[#13884D]" />
                            <h3 className="font-bold text-sm text-slate-900">
                              {isEn ? 'Course Performance' : 'কোর্স পারফরম্যান্স'}
                            </h3>
                          </div>
                          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-4 text-xs">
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
                              className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                            >
                              {isEn ? 'View Report →' : 'রিপোর্ট দেখুন →'}
                            </button>
                          </div>
                        </div>

                        {/* Chart Grid with Y-Axis and Dual Bars */}
                        <div className="pt-2">
                          <div className="relative h-56 flex items-end justify-around px-2 sm:px-6 border-b border-slate-200">
                            {/* Horizontal Gridlines */}
                            <div className="absolute inset-x-0 top-0 border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              {formatPercent(100, isEn)}
                            </div>
                            <div className="absolute inset-x-0 top-[20%] border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              {formatPercent(80, isEn)}
                            </div>
                            <div className="absolute inset-x-0 top-[40%] border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              {formatPercent(60, isEn)}
                            </div>
                            <div className="absolute inset-x-0 top-[60%] border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              {formatPercent(40, isEn)}
                            </div>
                            <div className="absolute inset-x-0 top-[80%] border-b border-dashed border-slate-100 flex items-center justify-start text-[10px] text-slate-400 font-mono -translate-y-2">
                              {formatPercent(20, isEn)}
                            </div>

                            {/* Dual Bars for Each Department */}
                            {coursePerformanceData.map((item, idx) => (
                              <div key={idx} className="flex flex-col items-center space-y-2 z-10 group cursor-pointer px-1">
                                <div className="flex items-end space-x-1.5 sm:space-x-2.5 h-48">
                                  {/* Attendance Bar (Emerald) */}
                                  <div
                                    className="w-5 sm:w-7 bg-[#13884D] rounded-t-md transition-all duration-300 hover:brightness-110 relative"
                                    style={{ height: `${item.attendance * 0.48 * 3.8}px` }}
                                    title={`${item.label} ${isEn ? 'Attendance' : 'হাজিরা'}: ${formatPercent(item.attendance, isEn)}`}
                                  />
                                  {/* Progress Bar (Navy Slate) */}
                                  <div
                                    className="w-5 sm:w-7 bg-[#1E293B] rounded-t-md transition-all duration-300 hover:brightness-110 relative"
                                    style={{ height: `${item.progress * 0.48 * 3.8}px` }}
                                    title={`${item.label} ${isEn ? 'Progress' : 'অগ্রগতি'}: ${formatPercent(item.progress, isEn)}`}
                                  />
                                </div>
                                <span className="text-[10.5px] sm:text-xs font-semibold text-slate-600 group-hover:text-slate-900 transition pt-1 text-center leading-tight whitespace-nowrap">
                                  {item.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Students Requiring Attention */}
                      <div className="lg:col-span-4 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-4 assdi-dash-card assdi-enter-up assdi-delay-140">
                        <div>
                          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="font-bold text-sm text-slate-900">
                              {isEn ? 'Students Requiring Attention' : 'নজরদারি প্রয়োজন এমন শিক্ষার্থী'}
                            </h3>
                            <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                              {isEn ? '2' : toBnDigits(2)}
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
                                  className="px-3.5 py-1 bg-white hover:bg-emerald-50 border border-slate-200 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 rounded-full text-xs font-semibold transition cursor-pointer shadow-2xs shrink-0 whitespace-nowrap assdi-pill-btn"
                                >
                                  {isEn ? 'View' : 'দেখুন'}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex justify-center">
                          <button
                            onClick={() => setActiveMenu('Students')}
                            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-xs font-bold whitespace-nowrap cursor-pointer assdi-pill-btn"
                          >
                            {isEn ? 'View All Students →' : 'সকল শিক্ষার্থী দেখুন →'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Section: 3 Cards in a Row */}
                    <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
                      
                      {/* Card 1: Batch-wise Performance */}
                      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 assdi-dash-card assdi-enter-up assdi-delay-140">
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                          <div className="flex items-center space-x-2 min-w-0">
                            <Layers className="w-4 h-4 text-[#13884D] shrink-0" />
                            <h4 className="font-bold text-xs text-slate-900 truncate">
                              {isEn ? 'Batch-wise Performance' : 'ব্যাচভিত্তিক পারফরম্যান্স'}
                            </h4>
                          </div>
                          <button
                            onClick={() => setActiveMenu('Batches')}
                            className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                          >
                            {isEn ? 'View Details →' : 'বিস্তারিত →'}
                          </button>
                        </div>

                        <div className="space-y-3.5 pt-1">
                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>{isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১'}</span>
                              <span className="font-bold text-slate-900">{formatPercent(92, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '92%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>{isEn ? 'SBMC Batch 02' : 'এসবিএমসি ব্যাচ ০২'}</span>
                              <span className="font-bold text-slate-900">{formatPercent(88, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '88%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                              <span>{isEn ? 'Office App Batch' : 'অফিস অ্যাপ ব্যাচ'}</span>
                              <span className="font-bold text-slate-900">{formatPercent(85, isEn)}</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div className="bg-[#13884D] h-1.5 rounded-full" style={{ width: '85%' }} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card 2: Teacher-wise Performance */}
                      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 assdi-dash-card assdi-enter-up assdi-delay-210">
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                          <div className="flex items-center space-x-2 min-w-0">
                            <Users className="w-4 h-4 text-[#13884D] shrink-0" />
                            <h4 className="font-bold text-xs text-slate-900 truncate">
                              {isEn ? 'Teacher-wise Performance' : 'শিক্ষকভিত্তিক পারফরম্যান্স'}
                            </h4>
                          </div>
                          <button
                            onClick={() => setActiveMenu('Teachers')}
                            className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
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
                      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 assdi-dash-card assdi-enter-up assdi-delay-280">
                        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                          <div className="flex items-center space-x-2 min-w-0">
                            <Headphones className="w-4 h-4 text-[#13884D] shrink-0" />
                            <h4 className="font-bold text-xs text-slate-900 truncate">
                              {isEn ? 'Help Requests' : 'সহায়তা রিকোয়েস্ট'}
                            </h4>
                          </div>
                          <button
                            onClick={() => setActiveMenu('HelpRequests')}
                            className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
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
                      <div className="flex flex-wrap items-center gap-2">
                        {(['All', 'SBMC-01', 'SBMC-02'] as const).map((filter) => (
                          <button
                            key={filter}
                            onClick={() => setBatchTabFilter(filter)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer whitespace-nowrap assdi-pill-btn ${
                              batchTabFilter === filter
                                ? 'bg-[#13884D] text-white shadow-2xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {filter === 'All' ? (isEn ? 'All' : 'সকল') : filter}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                      {batches
                        .filter((b) => batchTabFilter === 'All' || b.id === batchTabFilter)
                        .map((b, idx) => (
                          <div key={b.id} className={`bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs space-y-3.5 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70'][idx % 2]}`}>
                            <div className="flex items-center justify-between">
                              <div className="min-w-0 pr-2">
                                <h3 className="font-bold text-sm text-slate-900 truncate">{b.name}</h3>
                                <p className="text-xs text-slate-500 font-medium truncate">{b.schedule}</p>
                              </div>
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 shrink-0">
                                {isEn ? b.status : (b.status === 'Active' ? 'সক্রিয়' : b.status)}
                              </span>
                            </div>

                            <div className="p-3 sm:p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-slate-500 shrink-0">{isEn ? 'Instructor' : 'প্রশিক্ষক'}:</span>
                                <span className="font-bold text-slate-900 truncate ml-2">{isEn ? b.teacherEn : b.teacher}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-slate-500 shrink-0">{isEn ? 'Enrolled Students' : 'মোট শিক্ষার্থী'}:</span>
                                <span className="font-bold text-slate-900 tabular-nums">{formatNum(b.students, isEn)}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-slate-500 shrink-0">{isEn ? 'Modules Covered' : 'সিলেবাস সম্পন্ন'}:</span>
                                <span className="font-bold text-[#13884D] tabular-nums font-mono">{formatNum(b.modulesCovered, isEn)} / {formatNum(b.totalModules, isEn)}</span>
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
                              <th className="py-2 px-3">{isEn ? 'Roll ID' : 'রোল আইডি'}</th>
                              <th className="py-2 px-3">{isEn ? 'Name' : 'নাম'}</th>
                              <th className="py-2 px-3">{isEn ? 'Batch' : 'ব্যাচ'}</th>
                              <th className="py-2 px-3">{isEn ? 'Attendance' : 'হাজিরা'}</th>
                              <th className="py-2 px-3">{isEn ? 'Rating' : 'রেটিং'}</th>
                              <th className="py-2 px-3">{isEn ? 'Status' : 'স্ট্যাটাস'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-medium">
                            {rosterStudents.map((st) => (
                              <tr key={st.id} className="hover:bg-slate-50 transition">
                                <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{st.id}</td>
                                <td className="py-2.5 px-3 font-bold text-slate-900">{st.name}</td>
                                <td className="py-2.5 px-3 text-slate-600">{st.batch}</td>
                                <td className="py-2.5 px-3 font-semibold text-emerald-700">{formatPercent(st.attendance, isEn)}</td>
                                <td className="py-2.5 px-3 font-semibold text-amber-600">{formatNum(st.rating, isEn)} / {isEn ? '5' : toBnDigits(5)}</td>
                                <td className="py-2.5 px-3">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    st.status === 'Regular'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                                  }`}>
                                    {isEn ? st.status : (st.status === 'Regular' ? 'নিয়মিত' : st.status === 'At-Risk' ? 'ঝুঁকিপূর্ণ' : 'নজরদারি')}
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

                    <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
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
                              <span className="font-bold text-slate-700 font-mono">
                                {isEn ? t.helpAvgTime : toBnDigits(t.helpAvgTime).replace('m', ' মি.')}
                              </span>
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

                    <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                      {atRiskStudents.map((st) => (
                        <div key={st.id} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-bold text-sm text-slate-900">{st.name}</h4>
                              <p className="text-xs text-slate-500">{st.id} • {st.batch}</p>
                            </div>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
                              {isEn ? st.status : (st.status === 'Critical' ? 'জরুরি' : st.status === 'Warning' ? 'সতর্কতা' : 'নজরদারি')}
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
                              <th className="py-2.5 px-3">{isEn ? 'Session ID' : 'সেশন আইডি'}</th>
                              <th className="py-2.5 px-3">{isEn ? 'Date' : 'তারিখ'}</th>
                              <th className="py-2.5 px-3">{isEn ? 'Batch' : 'ব্যাচ'}</th>
                              <th className="py-2.5 px-3">{isEn ? 'Topic' : 'বিষয়'}</th>
                              <th className="py-2.5 px-3">{isEn ? 'Present' : 'উপস্থিত'}</th>
                              <th className="py-2.5 px-3">{isEn ? 'Absent' : 'অনুপস্থিত'}</th>
                              <th className="py-2.5 px-3">{isEn ? 'Rate' : 'হার'}</th>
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
                  <div className="space-y-4 sm:space-y-6 pb-20 sm:pb-8">
                    {/* Header Card: Stacked title on mobile, filter buttons below with ample room */}
                    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                      <div className="space-y-1">
                        <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                          {isEn ? 'Help Queue & SLA Resolution Hub' : 'সহায়তা কিউ ও এসএলএ ট্র্যাকার'}
                        </h2>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">
                          {isEn ? 'Student query tracking and teacher intervention velocity' : 'শিক্ষার্থীদের জিজ্ঞাসা ও শিক্ষকের উত্তর প্রদানের সময়'}
                        </p>
                      </div>
                      {/* Filter Buttons: Localized in Bengali with full room, never truncated */}
                      <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-0">
                        {([
                          { key: 'All', bn: 'সকল', en: 'All' },
                          { key: 'Pending', bn: 'পেন্ডিং', en: 'Pending' },
                          { key: 'In Progress', bn: 'চলমান', en: 'In Progress' },
                          { key: 'Resolved', bn: 'সমাধানকৃত', en: 'Resolved' },
                        ] as const).map((filter) => (
                          <button
                            key={filter.key}
                            onClick={() => setHelpFilter(filter.key)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 assdi-pill-btn ${
                              helpFilter === filter.key
                                ? 'bg-[#13884D] text-white shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {isEn ? filter.en : filter.bn}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Ticket Cards: Localized tags, generous bottom padding */}
                    <div className="space-y-3">
                      {helpQueue
                        .filter((item) => {
                          if (helpFilter === 'All') return true;
                          if (helpFilter === 'Pending') return item.status === 'New' || item.status === 'Pending';
                          if (helpFilter === 'In Progress') return item.status === 'In Progress';
                          if (helpFilter === 'Resolved') return item.status === 'Resolved';
                          return true;
                        })
                        .map((item, idx) => (
                        <div
                          key={item.id}
                          className={`bg-white rounded-2xl p-4 sm:p-5 pb-5 sm:pb-5 border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 hover:border-emerald-200 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}
                        >
                          <div className="space-y-2 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-sm text-slate-900">{item.topic}</span>
                              {/* Status Tag: Localized to Bengali */}
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                item.status === 'New' || item.status === 'Pending'
                                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                  : item.status === 'In Progress'
                                  ? 'bg-sky-100 text-sky-800 border border-sky-200'
                                  : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              }`}>
                                {isEn
                                  ? (item.status === 'New' ? 'Pending' : item.status)
                                  : (item.status === 'New' || item.status === 'Pending' ? 'পেন্ডিং' : item.status === 'In Progress' ? 'চলমান' : 'সমাধানকৃত')}
                              </span>
                              {/* Priority Tag: Localized to Bengali */}
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                                {isEn ? 'High Priority' : 'জরুরি'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">{item.query}</p>
                            <p className="text-[11px] text-slate-400 pt-0.5">
                              {isEn ? 'From: ' : 'প্রেরক: '}
                              <span className="font-semibold text-slate-700">{item.student}</span> ({item.studentId}) • {item.batch} • {item.time}
                            </p>
                          </div>
                          <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                            <span className="text-[10px] text-slate-400 font-mono block">
                              {isEn ? 'SLA: < 30 min' : 'এসএলএ: < ৩০ মি.'}
                            </span>
                            <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {isEn ? 'Assigned' : 'অ্যাসাইনকৃত'}
                            </span>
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

                    <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                      {[
                        { title: isEn ? 'Monthly Attendance Digest' : 'মাসিক উপস্থিতি ডাইজেস্ট', desc: isEn ? 'PDF & Excel summaries of SBMC batches' : 'এসবিএমসি ব্যাচসমূহের উপস্থিতি সামারি' },
                        { title: isEn ? 'Comprehension Velocity Report' : 'শিখন মান ও ফিডব্যাক অ্যানালাইসিস', desc: isEn ? 'Understanding rating trends by class topic' : 'টপিকভিত্তিক গড় বোঝাপড়ার পরিসংখ্যান' },
                        { title: isEn ? 'Faculty SLA & Help Resolution' : 'ফ্যাকাল্টি রেসপন্স ও রেজোলিউশন রিপোর্ট', desc: isEn ? 'Teacher response timing and resolution rate' : 'শিক্ষকদের উত্তর প্রদান গতি ও সন্তুষ্টির রিপোর্ট' },
                        { title: isEn ? 'At-Risk Early Intervention Audit' : 'ঝুঁকিপূর্ণ শিক্ষার্থী ফলো-আপ অডিট', desc: isEn ? 'Log of absence counseling directives' : 'ধারাবাহিক অনুপস্থিত শিক্ষার্থীদের অ্যাকশন লগ' },
                      ].map((rep, idx) => (
                        <div key={idx} className={`bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs flex items-center justify-between gap-3 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                          <div>
                            <h4 className="font-bold text-xs text-slate-900">{rep.title}</h4>
                            <p className="text-[11px] text-slate-500 mt-0.5">{rep.desc}</p>
                          </div>
                          <button
                            onClick={() => alert(isEn ? 'Exporting report...' : 'রিপোর্ট ডাউনলোড হচ্ছে...')}
                            className="p-2.5 bg-emerald-50 text-[#13884D] hover:bg-emerald-100 border border-emerald-200/60 rounded-full transition cursor-pointer shrink-0 assdi-pill-btn"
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

            {/* Mobile App Header Bar (Expanded & Clean) */}
            <div className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between shrink-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition cursor-pointer assdi-pill-btn"
                aria-label="Open menu"
                title={isEn ? "Open menu" : "মেন্যু খুলুন"}
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Right tools: Language switcher, Notification bell, Avatar, Logout */}
              <div className="flex items-center space-x-1.5">

                {/* Language Switcher Pill [ BN | EN ] */}
                <div className="flex items-center space-x-0.5 bg-slate-100 p-0.5 rounded-full border border-slate-200/70 shrink-0">
                  <button
                    onClick={() => { setLang('bn'); localStorage.setItem('assdi_lang', 'bn'); }}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition cursor-pointer assdi-pill-btn ${
                      lang === 'bn' ? 'bg-[#13884D] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    BN
                  </button>
                  <button
                    onClick={() => { setLang('en'); localStorage.setItem('assdi_lang', 'en'); }}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition cursor-pointer assdi-pill-btn ${
                      lang === 'en' ? 'bg-[#13884D] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <button
                  onClick={() => setActiveMenu('HelpRequests')}
                  className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition relative cursor-pointer shrink-0 assdi-pill-btn"
                  title={isEn ? 'Help Requests' : 'সহায়তা রিকোয়েস্ট'}
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-rose-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center ring-2 ring-white tabular-nums">
                    {isEn ? '2' : toBnDigits(2)}
                  </span>
                </button>

                {/* Avatar Badge */}
                <div className="w-6 h-6 rounded-full bg-[#13884D] text-white flex items-center justify-center font-bold text-[10px] shrink-0 shadow-2xs">
                  MR
                </div>

                {/* Quick Logout */}
                <button
                  onClick={handleLogout}
                  title={isEn ? "Logout" : "লগআউট"}
                  className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer shrink-0 assdi-pill-btn"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Mobile Search Bar with Live Palette Dropdown */}
            <div className="px-4 pt-2.5 pb-1 relative z-30">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? 'Search students, batches...' : 'শিক্ষার্থী, কোর্স, ব্যাচ সার্চ করুন...'}
                  className="w-full bg-white border border-slate-200/90 rounded-full pl-9 pr-8 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#13884D] shadow-2xs"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer transition"
                    title={isEn ? "Clear" : "মুছুন"}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Instant Live Search Palette Dropdown on Mobile */}
              {searchQuery.trim().length > 0 && (
                <div className="absolute left-4 right-4 top-full mt-1 bg-white rounded-2xl border border-slate-200/90 shadow-2xl p-2.5 z-50 max-h-64 overflow-y-auto">
                  <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-100 text-[10px] font-semibold text-slate-500">
                    <span>{isEn ? 'Search Results' : 'অনুসন্ধান ফলাফল'}</span>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="text-slate-400 hover:text-slate-600 text-xs cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  {filteredCoordinatorItems.length === 0 ? (
                    <div className="p-3 text-center text-[11px] text-slate-500">
                      {isEn
                        ? `No results found for "${searchQuery}"`
                        : `"${searchQuery}" সম্পর্কিত কোনো ফলাফল পাওয়া যায়নি`}
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {filteredCoordinatorItems.map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setActiveMenu(item.tab as any);
                            setSearchQuery('');
                          }}
                          className="p-1.5 hover:bg-emerald-50/70 rounded-xl cursor-pointer flex items-center justify-between group transition-colors"
                        >
                          <div className="flex items-center space-x-2 min-w-0">
                            <div className="w-6 h-6 rounded-md bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                              <Layers className="w-3 h-3" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-800 truncate">
                                {isEn ? item.titleEn : item.titleBn}
                              </p>
                              <p className="text-[9px] text-slate-400 truncate">
                                {isEn ? item.subEn : item.subBn}
                              </p>
                            </div>
                          </div>
                          <span className="text-[9px] font-medium text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-full shrink-0">
                            {item.tab}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Scrollable Main Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
              {/* Dynamic View based on activeMenu */}
              {(activeMenu === 'Overview' || activeMenu === 'CourseOverview' || activeMenu === 'Dashboard') && (
                <>
                  {/* 2x2 Grid of Top Stats (Interactive: Click to Navigate!) */}
                  <div className="grid grid-cols-2 gap-3">
                    {/* Total Students -> goes to Students */}
                    <button
                      onClick={() => setActiveMenu('Students')}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 text-left hover:border-emerald-300 cursor-pointer assdi-dash-card assdi-enter-up assdi-delay-0"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                          <Users className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100 whitespace-nowrap">
                          {isEn ? '↑ +12%' : `↑ +${toBnDigits(12)}%`}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10.5px] text-slate-500 font-semibold block truncate">
                          {isEn ? 'Total Students' : 'মোট শিক্ষার্থী'}
                        </span>
                        <span className="text-lg font-black text-slate-900 block mt-0.5 font-numeric tabular-nums">
                          {isEn ? '1,248' : '১,২৪৮'}
                        </span>
                      </div>
                    </button>

                    {/* Active Batches -> goes to Batches */}
                    <button
                      onClick={() => setActiveMenu('Batches')}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 text-left hover:border-emerald-300 cursor-pointer assdi-dash-card assdi-enter-up assdi-delay-70"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                          <Layers className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100 whitespace-nowrap">
                          {isEn ? '↑ +1' : `↑ +${toBnDigits(1)}`}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10.5px] text-slate-500 font-semibold block truncate">
                          {isEn ? 'Active Batches' : 'সক্রিয় ব্যাচ'}
                        </span>
                        <span className="text-lg font-black text-slate-900 block mt-0.5 font-numeric tabular-nums">
                          {formatNum(12, isEn)}
                        </span>
                      </div>
                    </button>

                    {/* Teachers -> goes to Teachers */}
                    <button
                      onClick={() => setActiveMenu('Teachers')}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 text-left hover:border-emerald-300 cursor-pointer assdi-dash-card assdi-enter-up assdi-delay-140"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100 whitespace-nowrap">
                          {isEn ? '↑ +2' : `↑ +${toBnDigits(2)}`}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10.5px] text-slate-500 font-semibold block truncate">
                          {isEn ? 'Teachers' : 'শিক্ষক সংখ্যা'}
                        </span>
                        <span className="text-lg font-black text-slate-900 block mt-0.5 font-numeric tabular-nums">
                          {formatNum(28, isEn)}
                        </span>
                      </div>
                    </button>

                    {/* Today's Classes */}
                    <button
                      onClick={() => setCourseDetailsModalOpen(true)}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2 text-left hover:border-emerald-300 cursor-pointer assdi-dash-card assdi-enter-up assdi-delay-210"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#13884D] flex items-center justify-center shrink-0">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] font-bold text-emerald-800 bg-emerald-100/70 px-1.5 py-0.5 rounded-full border border-emerald-200 whitespace-nowrap">
                          {isEn ? '→ On Duty' : '→ ডিউটি'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10.5px] text-slate-500 font-semibold block truncate">
                          {isEn ? "Today's Classes" : 'আজকের ক্লাস'}
                        </span>
                        <span className="text-lg font-black text-slate-900 block mt-0.5 font-numeric tabular-nums">
                          {formatNum(6, isEn)}
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Centered Filter Button */}
                  <div className="flex justify-center">
                    <button
                      onClick={() => setMobileFilterOpen(true)}
                      className="px-4 py-1.5 bg-white border border-slate-200 text-slate-700 hover:text-emerald-800 rounded-full text-xs font-bold shadow-2xs flex items-center space-x-1.5 cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <Filter className="w-3.5 h-3.5 text-slate-500" />
                      <span>{isEn ? 'Filter' : 'ফিল্টার'}</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </button>
                  </div>

                  {/* Compact Course Performance Chart */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-3 assdi-dash-card assdi-enter-up assdi-delay-140">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                      <div className="flex items-center space-x-2 min-w-0">
                        <BarChart2 className="w-4 h-4 text-[#13884D] shrink-0" />
                        <h4 className="font-bold text-xs text-slate-900 truncate">
                          {isEn ? 'Course Performance' : 'কোর্স পারফরম্যান্স'}
                        </h4>
                      </div>
                      <button
                        onClick={() => setActiveMenu('Reports')}
                        className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                      >
                        {isEn ? 'View All →' : 'সব দেখুন →'}
                      </button>
                    </div>

                    {/* 3 Compact Bars */}
                    <div className="pt-1">
                      <div className="h-36 flex items-end justify-around px-2 border-b border-slate-200 relative">
                        <div className="absolute inset-x-0 top-0 border-b border-dashed border-slate-100 flex items-center text-[9px] text-slate-400 -translate-y-2">
                          {formatPercent(100, isEn)}
                        </div>
                        <div className="absolute inset-x-0 top-[50%] border-b border-dashed border-slate-100 flex items-center text-[9px] text-slate-400 -translate-y-2">
                          {formatPercent(50, isEn)}
                        </div>

                        {coursePerformanceData.map((item, idx) => (
                          <div key={idx} className="flex flex-col items-center space-y-1.5 z-10 px-1">
                            <div className="flex items-end space-x-1.5 h-28">
                              <div
                                className="w-4 bg-[#13884D] rounded-t-xs"
                                style={{ height: `${item.attendance * 0.28 * 3.4}px` }}
                              />
                              <div
                                className="w-4 bg-[#1E293B] rounded-t-xs"
                                style={{ height: `${item.progress * 0.28 * 3.4}px` }}
                              />
                            </div>
                            <span className="text-[9.5px] font-semibold text-slate-600 text-center leading-tight whitespace-nowrap">
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Stacked Navigation Cards with Chevrons */}
                  <div className="space-y-2 pt-1">
                    <button
                      onClick={() => setActiveMenu('Batches')}
                      className="w-full bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer assdi-dash-card assdi-enter-up assdi-delay-140"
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

                    <button
                      onClick={() => setActiveMenu('Teachers')}
                      className="w-full bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer assdi-dash-card assdi-enter-up assdi-delay-210"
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

                    <button
                      onClick={() => setActiveMenu('Students')}
                      className="w-full bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer assdi-dash-card assdi-enter-up assdi-delay-210"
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
                            {isEn ? '2' : toBnDigits(2)}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>

                    <button
                      onClick={() => setActiveMenu('HelpRequests')}
                      className="w-full bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer assdi-dash-card assdi-enter-up assdi-delay-280"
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
                </>
              )}

              {/* Dynamic Sub-tab 1: BATCHES */}
              {activeMenu === 'Batches' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <button
                      onClick={() => setActiveMenu('Overview')}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-xs font-bold text-[#13884D] cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <span>← {isEn ? 'Back' : 'ফিরে যান'}</span>
                    </button>
                    <span className="font-bold text-xs text-slate-900">{isEn ? 'Assigned Batches' : 'নির্ধারিত ব্যাচসমূহ'}</span>
                  </div>
                  <div className="space-y-3">
                    {batches.map((b, idx) => (
                      <div key={b.id} className={`bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-3 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70'][idx % 2]}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs text-slate-900 truncate">{b.name}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap shrink-0">
                            {isEn ? b.status : (b.status === 'Active' ? 'সক্রিয়' : b.status)}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono">{b.schedule}</div>
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5">
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500 shrink-0">{isEn ? 'Faculty' : 'প্রশিক্ষক'}:</span>
                            <span className="font-semibold text-slate-900 truncate">{isEn ? b.teacherEn : b.teacher}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{isEn ? 'Total Students' : 'মোট শিক্ষার্থী'}:</span>
                            <span className="font-bold text-slate-900 font-mono">{formatNum(b.students, isEn)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{isEn ? 'Attendance' : 'হাজিরা হার'}:</span>
                            <span className="font-bold text-emerald-700 font-mono">{formatPercent(b.attendance, isEn)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{isEn ? 'Syllabus Progress' : 'সিলেবাস অগ্রগতি'}:</span>
                            <span className="font-bold text-blue-700 font-mono">{formatPercent(b.progress, isEn)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dynamic Sub-tab 2: TEACHERS */}
              {activeMenu === 'Teachers' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <button
                      onClick={() => setActiveMenu('Overview')}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-xs font-bold text-[#13884D] cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <span>← {isEn ? 'Back' : 'ফিরে যান'}</span>
                    </button>
                    <span className="font-bold text-xs text-slate-900">{isEn ? 'Faculty Monitoring' : 'শিক্ষক মনিটরিং'}</span>
                  </div>
                  <div className="space-y-3">
                    {teachers.map((t, idx) => (
                      <div key={t.id} className={`bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-3 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140'][idx % 3]}`}>
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 rounded-full bg-emerald-100 text-[#0B4A2D] font-bold flex items-center justify-center text-xs shrink-0">
                            {t.name.slice(0, 2)}
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-xs text-slate-900 truncate">{t.name}</h4>
                            <p className="text-[10.5px] text-slate-500 truncate">{t.role} • {t.batch}</p>
                          </div>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-500">{isEn ? 'Classes Conducted' : 'সম্পন্ন ক্লাস'}:</span>
                            <span className="font-bold text-slate-900 font-mono">{formatNum(t.classesConducted, isEn)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{isEn ? 'Attendance Rate' : 'হাজিরা হার'}:</span>
                            <span className="font-bold text-emerald-700 font-mono">{formatPercent(t.attendanceRate, isEn)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{isEn ? 'Rating' : 'গড় রেটিং'}:</span>
                            <span className="font-bold text-amber-600 font-mono">★ {formatNum(t.rating, isEn)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{isEn ? 'SLA Time' : 'এসএলএ সময়'}:</span>
                            <span className="font-bold text-slate-700 font-mono">
                              {isEn ? t.helpAvgTime : toBnDigits(t.helpAvgTime).replace('m', ' মি.')}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dynamic Sub-tab 3: STUDENTS (AT-RISK) */}
              {activeMenu === 'Students' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <button
                      onClick={() => setActiveMenu('Overview')}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-xs font-bold text-[#13884D] cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <span>← {isEn ? 'Back' : 'ফিরে যান'}</span>
                    </button>
                    <span className="font-bold text-xs text-slate-900">{isEn ? 'At-Risk Watchlist' : 'ঝুঁকিপূর্ণ শিক্ষার্থী রেজিস্ট্রি'}</span>
                  </div>
                  <div className="space-y-3">
                    {atRiskStudents.map((st, idx) => (
                      <div key={st.id} className={`bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-2.5 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140'][idx % 3]}`}>
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="font-bold text-xs text-slate-900 truncate">{st.name}</h4>
                            <p className="text-[10px] text-slate-400 font-mono">{st.id} • {st.batch}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap shrink-0 ${
                            st.status === 'Critical' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                            st.status === 'Warning' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            'bg-sky-50 text-sky-700 border-sky-200'
                          }`}>
                            {isEn ? st.status : (st.status === 'Critical' ? 'জরুরি' : st.status === 'Warning' ? 'সতর্কতা' : 'নজরদারি')}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-tight bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          {st.reason}
                        </p>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="text-[10px] text-slate-400 truncate">{isEn ? 'Last contacted' : 'যোগাযোগ'}: {st.lastContacted}</span>
                          <button
                            onClick={() => {
                              setFollowupModalStudent(st);
                              setFollowupNote('');
                            }}
                            className="px-3 py-1 bg-emerald-50 text-[#13884D] hover:bg-emerald-100 border border-emerald-200/70 rounded-full text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0 assdi-pill-btn"
                          >
                            {isEn ? 'Follow Up' : 'ফলো-আপ করুন'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dynamic Sub-tab 4: REPORTS */}
              {activeMenu === 'Reports' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <button
                      onClick={() => setActiveMenu('Overview')}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-xs font-bold text-[#13884D] cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <span>← {isEn ? 'Back' : 'ফিরে যান'}</span>
                    </button>
                    <span className="font-bold text-xs text-slate-900">{isEn ? 'Academic Reports' : 'একাডেমিক রিপোর্ট'}</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { title: isEn ? 'Monthly Attendance Digest' : 'মাসিক উপস্থিতি ডাইজেস্ট', desc: isEn ? 'PDF & Excel summaries of SBMC batches' : 'এসবিএমসি ব্যাচসমূহের উপস্থিতি সামারি' },
                      { title: isEn ? 'Comprehension Velocity Report' : 'শিখন মান ও ফিডব্যাক অ্যানালাইসিস', desc: isEn ? 'Understanding rating trends by class topic' : 'টপিকভিত্তিক গড় বোঝাপড়ার পরিসংখ্যান' },
                      { title: isEn ? 'Faculty SLA & Help Resolution' : 'ফ্যাকাল্টি রেসপন্স ও রেজোলিউশন রিপোর্ট', desc: isEn ? 'Teacher response timing and resolution rate' : 'শিক্ষকদের উত্তর প্রদান গতি ও সন্তুষ্টির রিপোর্ট' },
                      { title: isEn ? 'At-Risk Early Intervention Audit' : 'ঝুঁকিপূর্ণ শিক্ষার্থী ফলো-আপ অডিট', desc: isEn ? 'Log of absence counseling directives' : 'ধারাবাহিক অনুপস্থিত শিক্ষার্থীদের অ্যাকশন লগ' },
                    ].map((rep, idx) => (
                      <div key={idx} className={`bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs flex items-center justify-between gap-2 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                        <div className="min-w-0 pr-2">
                          <h4 className="font-bold text-xs text-slate-900">{rep.title}</h4>
                          <p className="text-[10px] text-slate-500 mt-0.5 truncate">{rep.desc}</p>
                        </div>
                        <button
                          onClick={() => alert(isEn ? 'Exporting report...' : 'রিপোর্ট ডাউনলোড হচ্ছে...')}
                          className="p-2 bg-emerald-50 text-[#13884D] hover:bg-emerald-100 border border-emerald-200/60 rounded-full transition cursor-pointer shrink-0 assdi-pill-btn"
                          title="Export"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dynamic Sub-tab 5: HELP REQUESTS */}
              {activeMenu === 'HelpRequests' && (
                <div className="space-y-3 pb-6">
                  <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <button
                      onClick={() => setActiveMenu('Overview')}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-xs font-bold text-[#13884D] cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <span>← {isEn ? 'Back' : 'ফিরে যান'}</span>
                    </button>
                    <span className="font-bold text-xs text-slate-900">{isEn ? 'Help Request Queue' : 'সহায়তা কিউ ও এসএলএ ট্র্যাকার'}</span>
                  </div>

                  {/* Filter Buttons in Mobile View: Localized to Bengali, full room */}
                  <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {([
                      { key: 'All', bn: 'সকল', en: 'All' },
                      { key: 'Pending', bn: 'পেন্ডিং', en: 'Pending' },
                      { key: 'In Progress', bn: 'চলমান', en: 'In Progress' },
                      { key: 'Resolved', bn: 'সমাধানকৃত', en: 'Resolved' },
                    ] as const).map((filter) => (
                      <button
                        key={filter.key}
                        onClick={() => setHelpFilter(filter.key)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0 assdi-pill-btn ${
                          helpFilter === filter.key
                            ? 'bg-[#13884D] text-white shadow-xs'
                            : 'bg-white border border-slate-200/80 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {isEn ? filter.en : filter.bn}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    {helpQueue
                      .filter((req) => {
                        if (helpFilter === 'All') return true;
                        if (helpFilter === 'Pending') return req.status === 'New' || req.status === 'Pending';
                        if (helpFilter === 'In Progress') return req.status === 'In Progress';
                        if (helpFilter === 'Resolved') return req.status === 'Resolved';
                        return true;
                      })
                      .map((req, idx) => (
                      <div key={req.id} className={`bg-white rounded-2xl p-4 pb-4 border border-slate-200/90 shadow-2xs space-y-2 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-slate-900">{req.student}</span>
                          <div className="flex items-center space-x-1.5">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                              req.status === 'New' || req.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                              req.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                              'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}>
                              {isEn
                                ? (req.status === 'New' ? 'Pending' : req.status)
                                : (req.status === 'New' || req.status === 'Pending' ? 'পেন্ডিং' : req.status === 'In Progress' ? 'চলমান' : 'সমাধানকৃত')}
                            </span>
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                              {isEn ? 'High Priority' : 'জরুরি'}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">{req.topic}</p>
                        <p className="text-[11px] text-slate-500 leading-normal">{req.query}</p>
                        <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[10px] text-slate-400">
                          <span>{req.batch} • {req.time}</span>
                          <span className="font-mono">{isEn ? 'SLA: < 30 min' : 'এসএলএ: < ৩০ মি.'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dynamic Sub-tab 6: ATTENDANCE */}
              {activeMenu === 'Attendance' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <button
                      onClick={() => setActiveMenu('Overview')}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-xs font-bold text-[#13884D] cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <span>← {isEn ? 'Back' : 'ফিরে যান'}</span>
                    </button>
                    <span className="font-bold text-xs text-slate-900">{isEn ? 'Attendance Records' : 'হাজিরা রেকর্ড'}</span>
                  </div>
                  <div className="space-y-2.5">
                    {attendanceSessions.map((ses, idx) => (
                      <div key={ses.id} className={`bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs space-y-1.5 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs text-slate-900 truncate">{ses.topic}</span>
                          <span className="font-bold text-xs text-emerald-700 font-mono whitespace-nowrap shrink-0">{formatPercent(ses.rate, isEn)}</span>
                        </div>
                        <div className="flex justify-between gap-2 text-[11px] text-slate-500">
                          <span>{ses.batch} • {ses.date}</span>
                          <span className="whitespace-nowrap">{formatNum(ses.present, isEn)} / {formatNum(ses.present + ses.absent, isEn)} {isEn ? 'Present' : 'উপস্থিত'}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Fixed Mobile Bottom Navigation Bar */}
            <div className="h-16 bg-white border-t border-slate-200/90 px-6 flex items-center justify-between absolute bottom-0 inset-x-0 z-30 select-none">
              <button
                onClick={() => setActiveMenu('Overview')}
                className={`flex flex-col items-center space-y-1 cursor-pointer transition assdi-pill-btn ${
                  activeMenu === 'Overview' || activeMenu === 'Dashboard' ? 'text-[#13884D]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <LayoutDashboard className="w-5 h-5" />
                <span className="text-[10px] font-bold">{isEn ? 'Home' : 'হোম'}</span>
              </button>

              <button
                onClick={() => setActiveMenu('Batches')}
                className={`flex flex-col items-center space-y-1 cursor-pointer transition assdi-pill-btn ${
                  activeMenu === 'Batches' ? 'text-[#13884D]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Layers className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{isEn ? 'Batches' : 'ব্যাচ'}</span>
              </button>

              <button
                onClick={() => setActiveMenu('Reports')}
                className={`flex flex-col items-center space-y-1 cursor-pointer transition assdi-pill-btn ${
                  activeMenu === 'Reports' ? 'text-[#13884D]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{isEn ? 'Reports' : 'রিপোর্ট'}</span>
              </button>

              <button
                onClick={() => setActiveMenu('Teachers')}
                className={`flex flex-col items-center space-y-1 cursor-pointer transition assdi-pill-btn ${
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
          <div className="relative w-72 max-w-full bg-gradient-to-b from-[#FCFEFD] via-[#F3FEF7] to-[#EAF8F0] text-slate-800 flex flex-col justify-between p-4 shadow-2xl z-10 border-r border-emerald-100">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 flex items-center justify-center p-0.5 shrink-0">
                    <img src="/assdi-logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <span className="font-extrabold text-xs text-slate-900 block leading-tight">ASSDI EduManage</span>
                    <span className="text-[10px] text-[#128B47] font-semibold block">কোর্স সমন্বয়ক পোর্টাল</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1.5 text-xs font-bold">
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
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl transition cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                          : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#14A34E]'}`} />
                        <span>{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.2 bg-[#E53935] text-white rounded-full text-[9px] font-bold">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 pb-2 border-t border-emerald-100 space-y-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 rounded-2xl text-xs font-bold text-[#E53935] bg-white hover:bg-rose-50/60 border border-emerald-200/90 transition cursor-pointer shadow-2xs"
              >
                <LogOut className="w-4 h-4 text-[#E53935]" />
                <span>{isEn ? 'Logout' : 'লগআউট'}</span>
              </button>
              <div className="text-[10px] font-semibold text-[#128B47] text-center pb-1">
                {isEn ? 'As-Sunnah Foundation' : 'আস-সুন্নাহ ফাউন্ডেশন'}
              </div>
            </div>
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
