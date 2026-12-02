'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  X,
  Menu,
  Smartphone,
  Monitor,
  RefreshCw,
  Mail,
  Lock,
  Download,
  ShieldCheck,
  Check,
  ArrowUpRight,
  Eye,
  Star,
  Activity,
  FileSpreadsheet,
  Wifi,
  Battery,
} from 'lucide-react';

export default function ObserverDashboard() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState('Overview');
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('desktop');
  const [searchQuery, setSearchQuery] = useState('');

  // Searchable Observer items
  const observerSearchItems = [
    { type: 'batch', titleEn: 'SBMC Batch 01 (Morning)', titleBn: 'এসবিএমসি ব্যাচ ০১ (সকাল)', subEn: 'Attendance: 96% • Progress: 90%', subBn: 'হাজিরা: ৯৬% • অগ্রগতি: ৯০%', tab: 'Batches' },
    { type: 'batch', titleEn: 'SBMC Batch 02 (Afternoon)', titleBn: 'এসবিএমসি ব্যাচ ০২ (বিকাল)', subEn: 'Attendance: 94% • Progress: 88%', subBn: 'হাজিরা: ৯৪% • অগ্রগতি: ৮৮%', tab: 'Batches' },
    { type: 'batch', titleEn: 'SBMC Batch 03 (Evening)', titleBn: 'এসবিএমসি ব্যাচ ০৩ (সন্ধ্যা)', subEn: 'Attendance: 92% • Progress: 84%', subBn: 'হাজিরা: ৯২% • অগ্রগতি: ৮৪%', tab: 'Batches' },
    { type: 'batch', titleEn: 'SBMC Batch 04 (Morning)', titleBn: 'এসবিএমসি ব্যাচ ০৪ (সকাল)', subEn: 'Attendance: 95% • Progress: 87%', subBn: 'হাজিরা: ৯৫% • অগ্রগতি: ৮৭%', tab: 'Batches' },
    { type: 'teacher', titleEn: 'Md. Rahman Hossain (Lead)', titleBn: 'মোঃ রহমান হোসেন (প্রধান শিক্ষক)', subEn: 'SBMC-01, SBMC-02 • Rating: 4.8', subBn: 'এসবিএমসি-০১, ০২ • রেটিং: ৪.৮', tab: 'Teachers' },
    { type: 'teacher', titleEn: 'Tanvir Ahmed (Instructor)', titleBn: 'তানভীর আহমেদ (প্রশিক্ষক)', subEn: 'SBMC-03 • Rating: 4.7', subBn: 'এসবিএমসি-০৩ • রেটিং: ৪.৭', tab: 'Teachers' },
    { type: 'teacher', titleEn: 'Nurul Islam (Instructor)', titleBn: 'নুরুল ইসলাম (প্রশিক্ষক)', subEn: 'SBMC-04 • Rating: 4.6', subBn: 'এসবিএমসি-০৪ • রেটিং: ৪.৬', tab: 'Teachers' },
    { type: 'student', titleEn: 'Farhan Ahmed (At-Risk)', titleBn: 'ফারহান আহমেদ (ঝুঁকিপূর্ণ)', subEn: '5 Consecutive Absences • S-1005', subBn: '৫ সেশন অনুপস্থিত • S-১০০৫', tab: 'Students' },
    { type: 'student', titleEn: 'Mehedi Hasan (Warning)', titleBn: 'মেহেদী হাসান (সতর্কবার্তা)', subEn: '4 Consecutive Absences • S-1022', subBn: '৪ সেশন অনুপস্থিত • S-১০২২', tab: 'Students' },
    { type: 'student', titleEn: 'Sumaiya Akter (Attention)', titleBn: 'সুমাইয়া আক্তার (নজরদারি)', subEn: '3 Consecutive Absences • S-1018', subBn: '৩ সেশন অনুপস্থিত • S-১০১৮', tab: 'Students' },
    { type: 'student', titleEn: 'Rafiq Hasan (Critical)', titleBn: 'রফিক হাসান (চরম ঝুঁকিপূর্ণ)', subEn: 'Comprehension: 42% • S-1009', subBn: 'বোধগম্যতা: ৪২% • S-১০০৯', tab: 'Students' },
    { type: 'report', titleEn: 'Monthly Attendance Digest', titleBn: 'মাসিক উপস্থিতি ও স্থায়িত্ব ডাইজেস্ট', subEn: 'PDF & XLSX Export', subBn: 'পিডিএফ ও এক্সেল এক্সপোর্ট', tab: 'Reports' },
    { type: 'report', titleEn: 'Curriculum Pacing Report', titleBn: 'সিলেবাস অগ্রগতি ও শিখন মান রিপোর্ট', subEn: 'PDF & XLSX Export', subBn: 'পিডিএফ ও এক্সেল এক্সপোর্ট', tab: 'Reports' },
    { type: 'help', titleEn: 'Pending Help Queue (6)', titleBn: 'পেন্ডিং সহায়তা কিউ (৬টি)', subEn: 'High Priority SLA Tracking', subBn: 'জরুরি এসএলএ ট্র্যাকিং', tab: 'HelpRequests' },
    { type: 'nav', titleEn: 'Attendance Analytics', titleBn: 'হাজিরা অ্যানালিটিক্স', subEn: 'Live Session Audit Log', subBn: 'লাইভ সেশন অডিট লগ', tab: 'Attendance' },
  ];

  const filteredObserverItems = observerSearchItems.filter(item => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      item.titleEn.toLowerCase().includes(q) ||
      item.titleBn.includes(q) ||
      item.subEn.toLowerCase().includes(q) ||
      item.subBn.includes(q) ||
      item.tab.toLowerCase().includes(q) ||
      q === 'batch' || q === 'ব্যাচ' ||
      q === 'teacher' || q === 'শিক্ষক' ||
      q === 'student' || q === 'শিক্ষার্থী'
    );
  });
  
  // Scoped Course Dropdown State
  const [courseDropdownOpen, setCourseDropdownOpen] = useState(false);
  const [selectedCourseScope, setSelectedCourseScope] = useState({
    code: 'SBMC',
    name: 'SBMC – Small Business Management Course',
  });

  // Modals & Toasts
  const [activeModalTeacher, setActiveModalTeacher] = useState<any | null>(null);
  const [activeModalStudent, setActiveModalStudent] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');

  // 7 Filter Strip States (Overview)
  const [selectedCourse, setSelectedCourse] = useState('SBMC');
  const [selectedBatch, setSelectedBatch] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState('All');
  const [selectedDateRange, setSelectedDateRange] = useState('This Month');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedAttendanceStatus, setSelectedAttendanceStatus] = useState('All');
  const [selectedHelpStatus, setSelectedHelpStatus] = useState('All');

  // Sub-tab Filters for specific views
  const [batchTabFilter, setBatchTabFilter] = useState<'All' | 'SBMC-01' | 'SBMC-02' | 'SBMC-03' | 'SBMC-04'>('All');
  const [helpTabFilter, setHelpTabFilter] = useState<'All' | 'Pending' | 'In Progress' | 'Resolved'>('All');
  const [riskTabFilter, setRiskTabFilter] = useState<'All' | 'Critical' | 'Warning' | 'Attention'>('All');

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') {
      setLang(saved);
    }
  }, []);

  const isEn = lang === 'en';

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleLogout = () => {
    ApiClient.clearToken();
    router.push('/login');
  };

  // Available courses for auditing
  const availableCourses = [
    { code: 'SBMC', name: 'SBMC – Small Business Management Course' },
    { code: 'WDD', name: 'WDD – Web Design & Development' },
    { code: 'AI', name: 'AI – Artificial Intelligence & Automation' },
    { code: 'DM', name: 'DM – Digital Marketing Mastery' },
  ];

  // Sidebar Navigation matching institutional standards
  const navItems = [
    { id: 'Overview', name: isEn ? 'Course Overview' : 'কোর্স ওভারভিউ', icon: LayoutDashboard },
    { id: 'Batches', name: isEn ? 'Assigned Batches' : 'নির্ধারিত ব্যাচসমূহ', icon: Layers },
    { id: 'Teachers', name: isEn ? 'Teacher Monitoring' : 'শিক্ষক মনিটরিং', icon: GraduationCap },
    { id: 'Attendance', name: isEn ? 'Attendance Analytics' : 'হাজিরা অ্যানালিটিক্স', icon: UserCheck },
    { id: 'HelpRequests', name: isEn ? 'Help Requests' : 'সহায়তা রিকোয়েস্ট', icon: Headphones, badge: isEn ? '6' : toBnDigits(6) },
    { id: 'Reports', name: isEn ? 'Academic Reports' : 'একাডেমিক রিপোর্ট', icon: BarChart2 },
    { id: 'Students', name: isEn ? 'Students Requiring Attention' : 'ঝুঁকিপূর্ণ শিক্ষার্থী', icon: AlertTriangle, badge: isEn ? '4' : toBnDigits(4) },
    { id: 'Preferences', name: isEn ? 'Preferences & Audit' : 'সেটিংস ও অডিট', icon: Settings },
  ];

  // 8 Core KPI Metrics (Reference Mockup)
  const kpiData = {
    totalStudents: 480,
    totalStudentsTrend: '+12',
    totalBatches: 8,
    totalBatchesTrend: '+1',
    totalTeachers: 16,
    totalTeachersTrend: '+1',
    todaysClasses: 4,
    todaysClassesBadge: isEn ? 'On Time' : 'অন-শিডিউল',
    overallAttendance: 92.5,
    attendanceTrend: '+1.2%',
    learningProgress: 84.7,
    progressTrend: '+2.1%',
    totalHelpRequests: 18,
    helpTrend: '+3',
    pendingHelpRequests: 6,
    pendingBadge: isEn ? 'Urgent' : 'জরুরি',
  };

  // Batch-wise Performance Bar Chart Data
  const batchPerformance = [
    { batch: 'SBMC-01', attendance: 96, progress: 90 },
    { batch: 'SBMC-02', attendance: 94, progress: 88 },
    { batch: 'SBMC-03', attendance: 92, progress: 84 },
    { batch: 'SBMC-04', attendance: 95, progress: 87 },
  ];

  // Teacher-wise Performance Roster
  const teacherPerformance = [
    {
      id: 'T-101',
      name: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
      assignedBatches: 'SBMC-01, SBMC-02',
      attendance: 95.0,
      progress: 88.5,
      rating: 4.8,
      classesTaken: 42,
      slaResponse: '18m',
      status: 'Active',
    },
    {
      id: 'T-102',
      name: isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ',
      assignedBatches: 'SBMC-03',
      attendance: 93.0,
      progress: 85.2,
      rating: 4.7,
      classesTaken: 38,
      slaResponse: '25m',
      status: 'Active',
    },
    {
      id: 'T-103',
      name: isEn ? 'Nurul Islam' : 'নুরুল ইসলাম',
      assignedBatches: 'SBMC-04',
      attendance: 92.0,
      progress: 83.7,
      rating: 4.6,
      classesTaken: 36,
      slaResponse: '30m',
      status: 'Active',
    },
  ];

  // Cohort Details Data for Batches Tab
  const batchDetails = [
    {
      id: 'SBMC-01',
      name: isEn ? 'SBMC Batch 01' : 'এসবিএমসি ব্যাচ ০১',
      schedule: isEn ? 'Sat / Mon / Wed (10:00 AM – 11:30 AM)' : 'শনি / সোম / বুধ (১০:০০ – ১১:৩০)',
      venue: isEn ? 'Room 101 • Main Campus' : 'রুম ১০১ • প্রধান ক্যাম্পাস',
      teacher: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
      students: 40,
      attendance: 96,
      progress: 90,
      modulesCovered: 16,
      totalModules: 20,
      status: 'Active',
    },
    {
      id: 'SBMC-02',
      name: isEn ? 'SBMC Batch 02' : 'এসবিএমসি ব্যাচ ০২',
      schedule: isEn ? 'Sun / Tue / Thu (02:00 PM – 03:30 PM)' : 'রবি / মঙ্গল / বৃহঃ (০২:০০ – ০৩:৩০)',
      venue: isEn ? 'Lab 02 • Vocational Wing' : 'ল্যাব ০২ • ভকেশনাল উইং',
      teacher: isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন',
      students: 38,
      attendance: 94,
      progress: 88,
      modulesCovered: 15,
      totalModules: 20,
      status: 'Active',
    },
    {
      id: 'SBMC-03',
      name: isEn ? 'SBMC Batch 03' : 'এসবিএমসি ব্যাচ ০৩',
      schedule: isEn ? 'Sat / Mon / Wed (03:00 PM – 04:30 PM)' : 'শনি / সোম / বুধ (০৩:০০ – ০৪:৩০)',
      venue: isEn ? 'Room 103 • Main Campus' : 'রুম ১০৩ • প্রধান ক্যাম্পাস',
      teacher: isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ',
      students: 35,
      attendance: 92,
      progress: 84,
      modulesCovered: 14,
      totalModules: 20,
      status: 'Active',
    },
    {
      id: 'SBMC-04',
      name: isEn ? 'SBMC Batch 04' : 'এসবিএমসি ব্যাচ ০৪',
      schedule: isEn ? 'Sun / Tue / Thu (10:00 AM – 11:30 AM)' : 'রবি / মঙ্গল / বৃহঃ (১০:০০ – ১১:৩০)',
      venue: isEn ? 'Room 104 • Main Campus' : 'রুম ১০৪ • প্রধান ক্যাম্পাস',
      teacher: isEn ? 'Nurul Islam' : 'নুরুল ইসলাম',
      students: 37,
      attendance: 95,
      progress: 87,
      modulesCovered: 14,
      totalModules: 20,
      status: 'Active',
    },
  ];

  // Student Roster Sample Data
  const studentRoster = [
    { id: 'S-1001', name: isEn ? 'Abdullah Al Mamun' : 'আব্দুল্লাহ আল মামুন', batch: 'SBMC-01', attendance: 98, progress: 92, rating: 4.8, status: 'Regular' },
    { id: 'S-1005', name: isEn ? 'Farhan Ahmed' : 'ফারহান আহমেদ', batch: 'SBMC-01', attendance: 68, progress: 54, rating: 2.2, status: 'AtRisk' },
    { id: 'S-1009', name: isEn ? 'Rafiq Hasan' : 'রফিক হাসান', batch: 'SBMC-01', attendance: 78, progress: 42, rating: 2.5, status: 'AtRisk' },
    { id: 'S-1014', name: isEn ? 'Saiful Islam' : 'সাইফুল ইসলাম', batch: 'SBMC-02', attendance: 95, progress: 89, rating: 4.7, status: 'Regular' },
    { id: 'S-1018', name: isEn ? 'Sumaiya Akter' : 'সুমাইয়া আক্তার', batch: 'SBMC-02', attendance: 72, progress: 61, rating: 3.0, status: 'AtRisk' },
    { id: 'S-1022', name: isEn ? 'Mehedi Hasan' : 'মেহেদী হাসান', batch: 'SBMC-03', attendance: 70, progress: 58, rating: 2.8, status: 'AtRisk' },
    { id: 'S-1025', name: isEn ? 'Touhidul Islam' : 'তৌহিদুল ইসলাম', batch: 'SBMC-03', attendance: 96, progress: 91, rating: 4.9, status: 'Regular' },
    { id: 'S-1030', name: isEn ? 'Ayesha Rahman' : 'আয়েশা রহমান', batch: 'SBMC-04', attendance: 74, progress: 65, rating: 3.1, status: 'AtRisk' },
    { id: 'S-1042', name: isEn ? 'Md. Al Amin' : 'মোঃ আল আমিন', batch: 'SBMC-04', attendance: 82, progress: 55, rating: 3.4, status: 'AtRisk' },
  ];

  // Attendance Session Log Data
  const sessionAttendanceLogs = [
    { id: 'SES-101', date: isEn ? 'Today (24 Nov)' : 'আজকে (২৪ নভে)', batch: 'SBMC-01', topic: isEn ? 'Financial Planning & Cash Flow' : 'আর্থিক পরিকল্পনা ও ক্যাশ ফ্লো', present: 38, absent: 2, rate: 95.0, status: 'Compliant' },
    { id: 'SES-102', date: isEn ? 'Today (24 Nov)' : 'আজকে (২৪ নভে)', batch: 'SBMC-02', topic: isEn ? 'Customer Retention & CRM' : 'গ্রাহক ধরে রাখা ও সিআরএম', present: 36, absent: 2, rate: 94.7, status: 'Compliant' },
    { id: 'SES-103', date: isEn ? 'Yesterday (23 Nov)' : 'গতকাল (২৩ নভে)', batch: 'SBMC-03', topic: isEn ? 'Supply Chain & Inventory' : 'সাপ্লাই চেইন ও ইনভেন্টরি ম্যানেজমেন্ট', present: 32, absent: 3, rate: 91.4, status: 'Compliant' },
    { id: 'SES-104', date: isEn ? 'Yesterday (23 Nov)' : 'গতকাল (২৩ নভে)', batch: 'SBMC-04', topic: isEn ? 'Business Law & Trade License' : 'ব্যবসায়িক আইন ও ট্রেড লাইসেন্স', present: 35, absent: 2, rate: 94.6, status: 'Compliant' },
    { id: 'SES-105', date: isEn ? '22 Nov 2026' : '২২ নভে ২০২৬', batch: 'SBMC-01', topic: isEn ? 'Digital Marketing for Retail' : 'রিটেইল ব্যবসার ডিজিটাল মার্কেটিং', present: 39, absent: 1, rate: 97.5, status: 'Compliant' },
    { id: 'SES-106', date: isEn ? '22 Nov 2026' : '২২ নভে ২০২৬', batch: 'SBMC-02', topic: isEn ? 'Pricing Strategies & Unit Margin' : 'প্রাইসিং কৌশল ও ইউনিট মার্জিন', present: 36, absent: 2, rate: 94.7, status: 'Compliant' },
  ];

  // Full Help Queue Data
  const fullHelpRequests = [
    {
      id: 'HQ-101',
      student: isEn ? 'Farhan Ahmed' : 'ফারহান আহমেদ',
      studentId: 'S-1005',
      batch: 'SBMC-01',
      topic: isEn ? 'Need help with Python topic' : 'পাইথন টপিকে সহায়তা প্রয়োজন',
      query: isEn ? 'Unable to configure virtual environment for data scripts.' : 'ডাটা স্ক্রিপ্টের জন্য ভার্চুয়াল এনভায়রনমেন্ট সেটআপ করতে পারছি না।',
      time: isEn ? '2h ago' : '২ ঘণ্টা আগে',
      status: 'Pending',
      priority: 'High',
    },
    {
      id: 'HQ-102',
      student: isEn ? 'Sumaiya Akter' : 'সুমাইয়া আক্তার',
      studentId: 'S-1018',
      batch: 'SBMC-02',
      topic: isEn ? 'Query about assignment 3' : 'অ্যাসাইনমেন্ট ৩ সংক্রান্ত প্রশ্ন',
      query: isEn ? 'Clarification needed on cash flow statement balance calculation.' : 'ক্যাশ ফ্লো স্টেটমেন্টের ব্যালেন্স ক্যালকুলেশন নিয়ে স্পষ্টতা প্রয়োজন।',
      time: isEn ? '5h ago' : '৫ ঘণ্টা আগে',
      status: 'In Progress',
      priority: 'Medium',
    },
    {
      id: 'HQ-103',
      student: isEn ? 'Mehedi Hasan' : 'মেহেদী হাসান',
      studentId: 'S-1022',
      batch: 'SBMC-03',
      topic: isEn ? 'Attendance issue for class 12' : '১২ নম্বর ক্লাসের হাজিরা সংক্রান্ত আপত্তি',
      query: isEn ? 'Was present in offline hall but QR scan timed out.' : 'অফলাইন হলে উপস্থিত ছিলাম কিন্তু কিউআর স্ক্যান টাইমআউট হয়েছিল।',
      time: isEn ? '1 day ago' : '১ দিন আগে',
      status: 'Resolved',
      priority: 'Low',
    },
    {
      id: 'HQ-104',
      student: isEn ? 'Rafiq Hasan' : 'রফিক হাসান',
      studentId: 'S-1009',
      batch: 'SBMC-01',
      topic: isEn ? 'Trade license fee calculation' : 'ট্রেড লাইসেন্স ফি হিসাব',
      query: isEn ? 'What is the required municipality fee format for small scale LLPs?' : 'ক্ষুদ্র এলএলপির জন্য পৌরসভার নির্ধারিত ফি ফরম্যাট কী?',
      time: isEn ? '1 day ago' : '১ দিন আগে',
      status: 'Resolved',
      priority: 'Medium',
    },
    {
      id: 'HQ-105',
      student: isEn ? 'Ayesha Rahman' : 'আয়েশা রহমান',
      studentId: 'S-1030',
      batch: 'SBMC-04',
      topic: isEn ? 'Vendor negotiation model' : 'ভেন্ডর নেগোসিয়েশন মডেল',
      query: isEn ? 'Need lecture slide recording for Session 14.' : '১৪ নম্বর সেশনের লেকচার স্লাইড ও রেকর্ডিং প্রয়োজন।',
      time: isEn ? '2 days ago' : '২ দিন আগে',
      status: 'Resolved',
      priority: 'Low',
    },
  ];

  // At-Risk Students Data
  const fullAtRiskStudents = [
    {
      id: 'S-1005',
      name: isEn ? 'Farhan Ahmed' : 'ফারহান আহমেদ',
      batch: 'SBMC-01',
      consecutiveAbsence: 5,
      progress: 54,
      category: 'Critical',
      reason: isEn ? '5 consecutive session absences detected without prior notice.' : 'কোনো নোটিশ ছাড়াই টানা ৫টি সেশনে অনুপস্থিতি শনাক্ত হয়েছে।',
      lastContact: isEn ? '3 days ago' : '৩ দিন আগে',
    },
    {
      id: 'S-1022',
      name: isEn ? 'Mehedi Hasan' : 'মেহেদী হাসান',
      batch: 'SBMC-03',
      consecutiveAbsence: 4,
      progress: 58,
      category: 'Warning',
      reason: isEn ? '4 consecutive session absences; reported device breakdown.' : 'টানা ৪ সেশন অনুপস্থিত; ডিভাইস নষ্টের আবেদন জমা দিয়েছেন।',
      lastContact: isEn ? '2 days ago' : '২ দিন আগে',
    },
    {
      id: 'S-1018',
      name: isEn ? 'Sumaiya Akter' : 'সুমাইয়া আক্তার',
      batch: 'SBMC-02',
      consecutiveAbsence: 3,
      progress: 61,
      category: 'Attention',
      reason: isEn ? '3 consecutive missed lectures; syllabus comprehension falling behind.' : 'টানা ৩টি লেকচার অনুপস্থিত; সিলেবাসের অগ্রগতি পিছিয়ে পড়ছে।',
      lastContact: isEn ? 'Yesterday' : 'গতকাল',
    },
    {
      id: 'S-1009',
      name: isEn ? 'Rafiq Hasan' : 'রফিক হাসান',
      batch: 'SBMC-01',
      consecutiveAbsence: 2,
      progress: 42,
      category: 'Critical',
      reason: isEn ? 'Severely low comprehension test score (42%). Requires teacher remedial.' : 'শিখন মান পরীক্ষায় চরম ঘাটতি (৪২%)। শিক্ষকের সরাসরি গাইডেন্স প্রয়োজন।',
      lastContact: isEn ? '4 hours ago' : '৪ ঘণ্টা আগে',
    },
    {
      id: 'S-1030',
      name: isEn ? 'Ayesha Rahman' : 'আয়েশা রহমান',
      batch: 'SBMC-04',
      consecutiveAbsence: 3,
      progress: 65,
      category: 'Warning',
      reason: isEn ? 'Missed 3 practical business model workshops.' : 'টানা ৩টি প্র্যাকটিক্যাল বিজনেস মডেল ওয়ার্কশপে অনুপস্থিত।',
      lastContact: isEn ? 'Yesterday' : 'গতকাল',
    },
    {
      id: 'S-1042',
      name: isEn ? 'Md. Al Amin' : 'মোঃ আল আমিন',
      batch: 'SBMC-02',
      consecutiveAbsence: 2,
      progress: 55,
      category: 'Attention',
      reason: isEn ? 'High help request frequency indicating conceptual roadblocks.' : 'বারবার হেল্প রিকোয়েস্ট দিচ্ছেন; মূল বিষয়ে ধারণা অস্পষ্ট।',
      lastContact: isEn ? '5 hours ago' : '৫ ঘণ্টা আগে',
    },
  ];

  // Academic Reports Data
  const academicReportsList = [
    {
      id: 'REP-01',
      title: isEn ? 'Monthly Attendance & Retention Digest' : 'মাসিক উপস্থিতি ও শিক্ষার্থী স্থায়িত্ব ডাইজেস্ট',
      description: isEn ? 'Audited monthly cohort attendance, active enrollment ratios, and leave log breakdown.' : 'ব্যাচভিত্তিক মাসিক উপস্থিতি, সক্রিয় শিক্ষার্থী অনুপাত ও ছুটির বিস্তারিত অডিট।',
      scope: isEn ? 'SBMC • All Batches' : 'SBMC • সকল ব্যাচ',
      fileType: isEn ? 'PDF / XLSX' : 'পিডিএফ / এক্সেল',
      date: isEn ? 'November 2026' : 'নভেম্বর ২০২৬',
    },
    {
      id: 'REP-02',
      title: isEn ? 'Curriculum Pacing & Topic Comprehension' : 'সিলেবাস অগ্রগতি ও বিষয়ভিত্তিক শিখন মান রিপোর্ট',
      description: isEn ? 'Evaluation of module delivery velocity, comprehension scores, and practical deliverables.' : 'মডিউল সম্পন্ন হওয়ার গতি, টপিকভিত্তিক স্কোর এবং প্র্যাকটিক্যাল অ্যাসাইনমেন্ট মূল্যায়ন।',
      scope: isEn ? 'SBMC • 4 Active Batches' : 'SBMC • ৪টি সক্রিয় ব্যাচ',
      fileType: isEn ? 'PDF / XLSX' : 'পিডিএফ / এক্সেল',
      date: isEn ? 'Term Mid-Audit' : 'টার্ম মিড-অডিট',
    },
    {
      id: 'REP-03',
      title: isEn ? 'Faculty SLA & Help Resolution Audit' : 'ফ্যাকাল্টি রেসপন্স ও এসএলএ রেজোলিউশন অডিট',
      description: isEn ? 'Instructor query response times, resolution velocity, and student satisfaction ratings.' : 'শিক্ষকদের উত্তর প্রদানের গড় সময়, টিকিট নিষ্পত্তি হার এবং রেটিং সূচক।',
      scope: isEn ? '16 Instructors' : '১৬ জন শিক্ষক',
      fileType: isEn ? 'PDF / XLSX' : 'পিডিএফ / এক্সেল',
      date: isEn ? 'Weekly Pacing' : 'সাপ্তাহিক পেসিং',
    },
    {
      id: 'REP-04',
      title: isEn ? 'At-Risk Early Intervention Ledger' : 'ঝুঁকিপূর্ণ শিক্ষার্থী ও আর্লি ইন্টারভেনশন লেজার',
      description: isEn ? 'Official record of consecutive absence notices, teacher follow-up flags, and recovery logs.' : 'ধারাবাহিক অনুপস্থিতির সতর্কবার্তা, শিক্ষক ফলো-আপ ডিরেক্টিভ ও রিকভারি লগ।',
      scope: isEn ? 'Audit Trail' : 'অডিট ট্রেইল',
      fileType: isEn ? 'PDF / XLSX' : 'পিডিএফ / এক্সেল',
      date: isEn ? 'Continuous Log' : 'ধারাবাহিক লগ',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F8F5] flex flex-col font-sans text-slate-800 antialiased selection:bg-[#13884D] selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#13884D] text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center space-x-2 border border-emerald-500 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-200" />
          <span className="font-semibold text-xs sm:text-sm">{toastMessage}</span>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. BODY CONTAINER: SIDEBAR + MAIN WORKSPACE              */}
      {/* ======================================================== */}
      <div className={`flex-1 flex min-h-0 ${viewMode === 'mobile' ? 'sm:py-6 sm:px-4 sm:items-center sm:justify-center sm:bg-slate-900/10' : ''}`}>
        
        {/* Desktop Sidebar (Matching Student/Teacher/Admin Light Mint Theme) */}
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
              <nav className="px-3 py-2 space-y-1.5 font-bold text-xs lg:text-[14px]">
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
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition text-left cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                          : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                      }`}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-[#14A34E]'}`} strokeWidth={1.75} />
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
                {/* Profile Card */}
                <div className="bg-[#EAF8F0] border border-[#C5EBD4] rounded-2xl p-2.5 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 ring-2 ring-emerald-500/20 shadow-2xs">
                      <img
                        src="/images/observer_avatar.png"
                        alt="Observer Avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs lg:text-sm font-extrabold text-slate-900 truncate">
                        {isEn ? 'Rafiqul Islam' : 'রফিকুল ইসলাম'}
                      </div>
                      <div className="text-[10px] lg:text-xs text-slate-600 font-medium truncate">
                        {isEn ? 'Management Observer' : 'ম্যানেজমেন্ট অবজারভার'}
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

        {/* 2. MAIN WORKSPACE / PHONE DEVICE FRAME */}
        <div
          className={`flex-1 flex flex-col min-w-0 ${
            viewMode === 'mobile'
              ? 'w-full max-w-full sm:max-w-[420px] sm:h-[860px] sm:max-h-[92vh] sm:rounded-[44px] sm:shadow-2xl sm:border-[10px] sm:border-slate-900 sm:bg-[#F4F8F5] overflow-x-hidden relative sm:ring-4 sm:ring-slate-900/10'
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
          {/* Top Utility Header (Expanded & Mobile-Optimized) */}
          <header className={`bg-white border-b border-slate-200/80 h-16 flex items-center justify-between sticky top-0 z-30 shrink-0 w-full ${viewMode === 'mobile' ? 'px-2.5 gap-1' : 'px-2.5 sm:px-6'}`}>
            {/* Left: Mobile Menu Trigger + Role Indicator */}
            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className={`p-1.5 text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer shrink-0 assdi-pill-btn ${
                  viewMode === 'mobile' ? 'block' : 'lg:hidden'
                }`}
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" strokeWidth={1.75} />
              </button>

              {viewMode !== 'mobile' && (
                <div className="hidden sm:flex items-center space-x-1.5 sm:space-x-2 text-slate-700 min-w-0">
                  <Users className="w-4 h-4 text-[#13884D] shrink-0" strokeWidth={1.75} />
                  <span className="font-semibold text-slate-900 tracking-tight truncate text-xs sm:text-sm lg:text-base">
                    {isEn ? 'Management Observer' : 'ম্যানেজমেন্ট অবজারভার'}
                  </span>
                  <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] lg:text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 shrink-0 whitespace-nowrap">
                    <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 text-amber-600" strokeWidth={1.75} />
                    {isEn ? 'Read-Only' : 'রিড-অনলি'}
                  </span>
                </div>
              )}
            </div>

            {/* Center: Search Bar with Live Dropdown Palette */}
            <div className={`flex-1 min-w-[76px] relative ${viewMode === 'mobile' ? 'mx-1' : 'mx-1 sm:mx-4 max-w-none sm:max-w-md'}`}>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? "Search..." : "খুঁজুন..."}
                  className={`w-full ${viewMode === 'mobile' ? `pl-7 ${searchQuery ? 'pr-6' : 'pr-2'} py-1.5` : `pl-7 sm:pl-8 ${searchQuery ? 'pr-6 sm:pr-7' : 'pr-2.5 sm:pr-7'} py-1.5 sm:py-2`} bg-slate-50 border border-slate-200/80 rounded-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#13884D]/30 focus:border-[#13884D] transition`}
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
                  {filteredObserverItems.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500">
                      {isEn
                        ? `No results found for "${searchQuery}"`
                        : `"${searchQuery}" সম্পর্কিত কোনো ফলাফল পাওয়া যায়নি`}
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {filteredObserverItems.map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setActiveMenu(item.tab);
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

            {/* Course Selector Dropdown (Shown on Desktop Only) */}
            {viewMode !== 'mobile' && (
              <div className="relative hidden xl:block shrink-0">
                <button
                  onClick={() => setCourseDropdownOpen(!courseDropdownOpen)}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full text-xs font-semibold text-slate-800 shadow-2xs transition cursor-pointer whitespace-nowrap assdi-pill-btn"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#13884D]" strokeWidth={1.75} />
                  <span>{selectedCourseScope.name}</span>
                  <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${courseDropdownOpen ? 'rotate-180' : ''}`} strokeWidth={1.75} />
                </button>

                {/* Interactive Course Dropdown Menu */}
                {courseDropdownOpen && (
                  <div className="absolute left-0 mt-1.5 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-1.5 space-y-1">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                      {isEn ? 'Select Auditing Scope' : 'অডিট আওতাভুক্ত কোর্স নির্বাচন'}
                    </div>
                    {availableCourses.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          setSelectedCourseScope(c);
                          setSelectedCourse(c.code);
                          setCourseDropdownOpen(false);
                          showToast(isEn ? `Auditing scope switched to ${c.code}` : `অডিট স্কোপ ${c.code}-এ পরিবর্তিত হয়েছে`);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition cursor-pointer ${
                          selectedCourseScope.code === c.code
                            ? 'bg-emerald-50 text-[#13884D] font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="truncate">{c.name}</span>
                        {selectedCourseScope.code === c.code && <Check className="w-3.5 h-3.5 text-[#13884D] shrink-0" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Right: Viewport Toggle (Desktop Only), Language, Notifications, Profile, Logout */}
            <div className={`flex items-center shrink-0 ${viewMode === 'mobile' ? 'space-x-1' : 'space-x-1 sm:space-x-2.5'}`}>
              {/* Simulator Toggle (Desktop Only) */}
              {viewMode === 'desktop' && (
                <div className="hidden 2xl:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
                  <button
                    onClick={() => setViewMode('desktop')}
                    className="p-1.5 rounded transition cursor-pointer bg-white text-emerald-800 font-semibold shadow-2xs assdi-pill-btn"
                    title={isEn ? 'Desktop View' : 'ডেস্কটপ ভিউ'}
                  >
                    <Monitor className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                  <button
                    onClick={() => setViewMode('mobile')}
                    className="p-1.5 rounded transition cursor-pointer text-slate-500 hover:text-slate-900 assdi-pill-btn"
                    title={isEn ? 'Mobile Screen' : 'মোবাইল স্ক্রিন'}
                  >
                    <Smartphone className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              )}

              <LanguageToggle onChange={setLang} className={viewMode === 'mobile' ? 'scale-90 origin-right' : ''} />

              {/* Notification Bell with Badge 3 */}
              <button
                onClick={() => setActiveMenu('HelpRequests')}
                className={`${viewMode === 'mobile' ? 'p-1.5' : 'p-1.5 sm:p-2'} text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition relative cursor-pointer shrink-0 assdi-pill-btn`}
                title={isEn ? 'Audit Notifications' : 'অডিট নোটিফিকেশন'}
              >
                <Bell className="w-4 h-4" strokeWidth={1.75} />
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-rose-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center ring-2 ring-white tabular-nums">
                  {isEn ? '3' : toBnDigits(3)}
                </span>
              </button>

              {/* User Profile Pill */}
              <div className={`flex items-center space-x-1.5 border-l border-slate-200 shrink-0 ${viewMode === 'mobile' ? 'pl-1' : 'pl-1.5 sm:pl-2'}`}>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#13884D] text-white flex items-center justify-center font-semibold text-[11px] sm:text-xs shrink-0 shadow-2xs">
                  {isEn ? 'RI' : 'র'}
                </div>
                {viewMode !== 'mobile' && (
                  <div className="text-left hidden 2xl:block">
                    <div className="text-xs font-semibold text-slate-900 leading-tight">
                      {isEn ? 'Rafiqul Islam' : 'রফিকুল ইসলাম'}
                    </div>
                    <div className="text-[10px] text-slate-500 leading-tight">
                      {isEn ? 'Management Observer' : 'ম্যানেজমেন্ট অবজারভার'}
                    </div>
                  </div>
                )}
              </div>

              {/* Visible, Unclipped Logout Button */}
              <button
                onClick={handleLogout}
                title={isEn ? 'Log Out' : 'লগআউট'}
                className={`${viewMode === 'mobile' ? 'p-1' : 'p-1.5 sm:p-2 ml-0.5'} text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer shrink-0 assdi-pill-btn`}
              >
                <LogOut className="w-4 h-4 text-slate-500 hover:text-rose-600" strokeWidth={1.75} />
              </button>
            </div>
          </header>

        {/* Main Content Workspace */}
        <main className={`flex-1 flex flex-col min-w-0 overflow-x-hidden ${viewMode === 'mobile' ? 'pb-20' : 'overflow-y-auto'}`}>
          <div className={`${viewMode === 'mobile' ? 'p-3 space-y-4' : 'p-3 sm:p-6 lg:p-8 space-y-6'} max-w-7xl mx-auto w-full overflow-x-hidden`}>
            
            {/* Dynamic Breadcrumb & Header for Sub-Tabs (Hidden on Overview for Zero Clutter & Maximum Space) */}
            {activeMenu !== 'Overview' && (
              <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-2.5' : 'flex-col sm:flex-row sm:items-center justify-between gap-3'} pb-2.5 border-b border-slate-200/80`}>
                <div className="min-w-0">
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-medium mb-0.5">
                    <LayoutDashboard className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.75} />
                    <span>{isEn ? 'Dashboard' : 'ড্যাশবোর্ড'}</span>
                    <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" strokeWidth={1.75} />
                    <span className="text-slate-600 font-semibold truncate">
                      {navItems.find((n) => n.id === activeMenu)?.name || activeMenu}
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {navItems.find((n) => n.id === activeMenu)?.name || activeMenu}
                  </h1>
                </div>

                <div className="self-start sm:self-auto shrink-0">
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#13884D] text-xs font-semibold shadow-2xs whitespace-nowrap">
                    <GraduationCap className="w-3.5 h-3.5 text-[#13884D] shrink-0" strokeWidth={1.75} />
                    <span>{isEn ? `Assigned Course: ${selectedCourseScope.code}` : `অনুমোদিত কোর্স: ${selectedCourseScope.code}`}</span>
                  </span>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* VIEW 1: COURSE OVERVIEW (Original Mockup Realignment)    */}
            {/* ======================================================== */}
            {activeMenu === 'Overview' && (
              <div className="space-y-6">

                {/* Hero Welcome Banner (Tailored Observer Governance Visual - Desktop Only) */}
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
                        src="/images/observer_avatar.png"
                        alt="Observer Avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-xl lg:text-2xl font-black text-slate-900 leading-tight truncate">
                        {isEn ? 'Welcome, Rafiqul Islam!' : 'স্বাগতম, রফিকুল ইসলাম!'}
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
                
                {/* 7-Criteria Filter Strip */}
                <div className="bg-white rounded-2xl p-4 lg:p-5 border border-slate-200/80 shadow-2xs space-y-3.5 assdi-dash-card assdi-enter-up assdi-delay-0">
                  <div className={`grid ${viewMode === 'mobile' ? 'grid-cols-2 gap-2 text-xs' : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs lg:text-[13.5px]'}`}>
                    <div>
                      <label className="block text-[10px] lg:text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Course' : 'কোর্স'}</label>
                      <select
                        value={selectedCourse}
                        onChange={(e) => {
                          setSelectedCourse(e.target.value);
                          const matched = availableCourses.find(c => c.code === e.target.value);
                          if (matched) setSelectedCourseScope(matched);
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-9 lg:h-10 px-2.5 text-xs lg:text-[13px] font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                      >
                        <option value="SBMC">SBMC</option>
                        <option value="WDD">Web Dev (WDD)</option>
                        <option value="AI">AI Automation</option>
                        <option value="DM">Digital Marketing</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] lg:text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Batch' : 'ব্যাচ'}</label>
                      <select
                        value={selectedBatch}
                        onChange={(e) => setSelectedBatch(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-9 lg:h-10 px-2.5 text-xs lg:text-[13px] font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                      >
                        <option value="All">{isEn ? 'All Batches' : 'সকল ব্যাচ'}</option>
                        <option value="SBMC-01">SBMC-01</option>
                        <option value="SBMC-02">SBMC-02</option>
                        <option value="SBMC-03">SBMC-03</option>
                        <option value="SBMC-04">SBMC-04</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] lg:text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Teacher' : 'শিক্ষক'}</label>
                      <select
                        value={selectedTeacher}
                        onChange={(e) => setSelectedTeacher(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-9 lg:h-10 px-2.5 text-xs lg:text-[13px] font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                      >
                        <option value="All">{isEn ? 'All Teachers' : 'সকল শিক্ষক'}</option>
                        <option value="T-101">{isEn ? 'Md. Rahman Hossain' : 'মোঃ রহমান হোসেন'}</option>
                        <option value="T-102">{isEn ? 'Tanvir Ahmed' : 'তানভীর আহমেদ'}</option>
                        <option value="T-103">{isEn ? 'Nurul Islam' : 'নুরুল ইসলাম'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] lg:text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Date Range' : 'সময়কাল'}</label>
                      <select
                        value={selectedDateRange}
                        onChange={(e) => setSelectedDateRange(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-9 lg:h-10 px-2.5 text-xs lg:text-[13px] font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                      >
                        <option value="This Month">{isEn ? 'This Month' : 'চলতি মাস'}</option>
                        <option value="This Week">{isEn ? 'This Week' : 'চলতি সপ্তাহ'}</option>
                        <option value="Today">{isEn ? 'Today' : 'আজকে'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] lg:text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Class Topic' : 'টপিক'}</label>
                      <select
                        value={selectedTopic}
                        onChange={(e) => setSelectedTopic(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-9 lg:h-10 px-2.5 text-xs lg:text-[13px] font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                      >
                        <option value="All">{isEn ? 'All Topics' : 'সকল টপিক'}</option>
                        <option value="Business Operations">{isEn ? 'Business Operations' : 'বিজনেস অপারেশন'}</option>
                        <option value="Cash Flow">{isEn ? 'Cash Flow' : 'ক্যাশ ফ্লো'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] lg:text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Attendance Status' : 'হাজিরার অবস্থা'}</label>
                      <select
                        value={selectedAttendanceStatus}
                        onChange={(e) => setSelectedAttendanceStatus(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-9 lg:h-10 px-2.5 text-xs lg:text-[13px] font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                      >
                        <option value="All">{isEn ? 'All Status' : 'সকল স্ট্যাটাস'}</option>
                        <option value="Regular">{isEn ? 'Regular (≥ 90%)' : 'নিয়মিত'}</option>
                        <option value="AtRisk">{isEn ? 'At-Risk (< 75%)' : 'ঝুঁকিপূর্ণ'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] lg:text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Help Request Status' : 'সহায়তা অবস্থা'}</label>
                      <select
                        value={selectedHelpStatus}
                        onChange={(e) => setSelectedHelpStatus(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg h-9 lg:h-10 px-2.5 text-xs lg:text-[13px] font-semibold text-slate-800 outline-none focus:ring-1 focus:ring-[#13884D]"
                      >
                        <option value="All">{isEn ? 'All Status' : 'সকল স্ট্যাটাস'}</option>
                        <option value="Pending">{isEn ? 'Pending' : 'পেন্ডিং'}</option>
                        <option value="Resolved">{isEn ? 'Resolved' : 'সমাধানকৃত'}</option>
                      </select>
                    </div>
                  </div>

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
                        showToast(isEn ? 'Filters reset to default' : 'ফিল্টার রিসেট করা হয়েছে');
                      }}
                      className="px-3.5 py-1.5 lg:px-4 lg:py-2 bg-white border border-slate-200 text-slate-600 hover:text-[#13884D] hover:border-emerald-300 rounded-full text-xs lg:text-sm font-semibold shadow-2xs flex items-center space-x-1.5 transition cursor-pointer whitespace-nowrap assdi-pill-btn"
                    >
                      <RefreshCw className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#13884D]" strokeWidth={1.75} />
                      <span>{isEn ? 'Reset Filters' : 'ফিল্টার রিসেট'}</span>
                    </button>
                  </div>
                </div>

                {/* 8 Core KPI Cards */}
                <div className={`w-full ${viewMode === 'mobile' ? 'grid grid-cols-2 gap-2 sm:gap-2.5' : 'grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4'}`}>
                  {[
                    {
                      id: 'students',
                      title: isEn ? 'Total Students' : 'মোট শিক্ষার্থী',
                      value: formatNum(kpiData.totalStudents, isEn),
                      badge: `↑ ${kpiData.totalStudentsTrend}`,
                      badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                      icon: Users,
                    },
                    {
                      id: 'batches',
                      title: isEn ? 'Active Batches' : 'মোট ব্যাচ',
                      value: formatNum(kpiData.totalBatches, isEn),
                      badge: `↑ ${kpiData.totalBatchesTrend}`,
                      badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                      icon: Layers,
                    },
                    {
                      id: 'teachers',
                      title: isEn ? 'Total Teachers' : 'মোট শিক্ষক',
                      value: formatNum(kpiData.totalTeachers, isEn),
                      badge: `↑ ${kpiData.totalTeachersTrend}`,
                      badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                      icon: GraduationCap,
                    },
                    {
                      id: 'classes',
                      title: isEn ? "Today's Classes" : 'আজকের ক্লাস',
                      value: formatNum(kpiData.todaysClasses, isEn),
                      badge: kpiData.todaysClassesBadge,
                      badgeCls: 'text-emerald-800 bg-emerald-50 border-emerald-200',
                      icon: Calendar,
                    },
                    {
                      id: 'attendance',
                      title: isEn ? 'Overall Attendance' : 'সার্বিক হাজিরা',
                      value: formatPercent(kpiData.overallAttendance, isEn),
                      badge: `↑ ${kpiData.attendanceTrend}`,
                      badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                      icon: CheckCircle2,
                    },
                    {
                      id: 'progress',
                      title: isEn ? 'Learning Progress' : 'শিখন অগ্রগতি',
                      value: formatPercent(kpiData.learningProgress, isEn),
                      badge: `↑ ${kpiData.progressTrend}`,
                      badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                      icon: TrendingUp,
                    },
                    {
                      id: 'help',
                      title: isEn ? 'Total Help Requests' : 'সহায়তা রিকোয়েস্ট',
                      value: formatNum(kpiData.totalHelpRequests, isEn),
                      badge: `↑ ${kpiData.helpTrend}`,
                      badgeCls: 'text-emerald-700 bg-emerald-50 border-emerald-100',
                      icon: HelpCircle,
                    },
                    {
                      id: 'pending',
                      title: isEn ? 'Pending Help' : 'পেন্ডিং রিকোয়েস্ট',
                      value: formatNum(kpiData.pendingHelpRequests, isEn),
                      badge: kpiData.pendingBadge,
                      badgeCls: 'text-rose-700 bg-rose-50 border-rose-200',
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
                            <CardIcon className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={1.75} />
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

                {/* Middle Section: Batch Dual-Bar Chart & Teacher Table */}
                <div className={`w-full ${viewMode === 'mobile' ? 'flex flex-col space-y-4' : 'grid grid-cols-1 lg:grid-cols-2 gap-6'}`}>
                  
                  {/* Left Column: Batch-wise Performance Bar Chart */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 assdi-dash-card assdi-enter-up assdi-delay-70">
                    <div className={`flex ${viewMode === 'mobile' ? 'flex-col items-start gap-2' : 'flex-col sm:flex-row sm:items-center justify-between gap-2'} border-b border-slate-100 pb-3`}>
                      <div className="flex items-center space-x-2">
                        <BarChart2 className="w-4 h-4 lg:w-5 lg:h-5 text-[#13884D]" strokeWidth={1.75} />
                        <h3 className="font-bold text-sm lg:text-base text-slate-900">
                          {isEn ? 'Batch-wise Performance' : 'ব্যাচভিত্তিক পারফরম্যান্স'}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-4 text-xs lg:text-sm">
                        <div className="flex items-center space-x-3 text-slate-600 font-medium">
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
                          className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] lg:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                        >
                          {isEn ? 'View Details →' : 'বিস্তারিত →'}
                        </button>
                      </div>
                    </div>

                    <div className="pt-2">
                      <div className="relative h-64 w-full flex flex-col justify-end">
                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
                          <div className="border-b border-dashed border-slate-100 flex items-center justify-between text-[10px] lg:text-xs text-slate-400 font-mono">
                            <span>{formatPercent(100, isEn)}</span>
                          </div>
                          <div className="border-b border-dashed border-slate-100 flex items-center justify-between text-[10px] lg:text-xs text-slate-400 font-mono">
                            <span>{formatPercent(80, isEn)}</span>
                          </div>
                          <div className="border-b border-dashed border-slate-100 flex items-center justify-between text-[10px] lg:text-xs text-slate-400 font-mono">
                            <span>{formatPercent(60, isEn)}</span>
                          </div>
                          <div className="border-b border-dashed border-slate-100 flex items-center justify-between text-[10px] lg:text-xs text-slate-400 font-mono">
                            <span>{formatPercent(40, isEn)}</span>
                          </div>
                          <div className="border-b border-dashed border-slate-100 flex items-center justify-between text-[10px] lg:text-xs text-slate-400 font-mono">
                            <span>{formatPercent(20, isEn)}</span>
                          </div>
                          <div className="border-b border-slate-200 flex items-center justify-between text-[10px] lg:text-xs text-slate-400 font-mono">
                            <span>{formatPercent(0, isEn)}</span>
                          </div>
                        </div>

                        <div className="relative z-10 flex items-end justify-around px-2 sm:px-6 h-56 pb-8">
                          {batchPerformance.map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center">
                              <div className="flex items-end space-x-2 h-44">
                                <div className="flex flex-col items-center justify-end h-full">
                                  <span className="text-[10px] lg:text-xs font-bold text-[#13884D] mb-1 tabular-nums font-mono">
                                    {formatPercent(item.attendance, isEn)}
                                  </span>
                                  <div
                                    className="w-5 sm:w-6 lg:w-7 bg-[#13884D] rounded-t-sm transition-all duration-300 hover:brightness-110"
                                    style={{ height: `${(item.attendance / 100) * 140}px` }}
                                  />
                                </div>

                                <div className="flex flex-col items-center justify-end h-full">
                                  <span className="text-[10px] lg:text-xs font-bold text-[#1E293B] mb-1 tabular-nums font-mono">
                                    {formatPercent(item.progress, isEn)}
                                  </span>
                                  <div
                                    className="w-5 sm:w-6 lg:w-7 bg-[#1E293B] rounded-t-sm transition-all duration-300 hover:brightness-110"
                                    style={{ height: `${(item.progress / 100) * 140}px` }}
                                  />
                                </div>
                              </div>
                              
                              <span className="text-xs lg:text-sm font-semibold text-slate-700 pt-2 block">
                                {item.batch}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Teacher Performance Table */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 overflow-hidden assdi-dash-card assdi-enter-up assdi-delay-140">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="flex items-center space-x-2 min-w-0">
                        <Users className="w-4 h-4 lg:w-5 lg:h-5 text-[#13884D] shrink-0" strokeWidth={1.75} />
                        <h3 className="font-bold text-sm lg:text-base text-slate-900 truncate">
                          {isEn ? 'Teacher-wise Performance' : 'শিক্ষকভিত্তিক পারফরম্যান্স'}
                        </h3>
                      </div>
                      <button
                        onClick={() => setActiveMenu('Teachers')}
                        className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] lg:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                      >
                        {isEn ? 'View Details →' : 'বিস্তারিত →'}
                      </button>
                    </div>

                    {/* Responsive Teacher Performance Display */}
                    {viewMode === 'mobile' ? (
                      /* Mobile Touch Card Stream */
                      <div className="space-y-2.5">
                        {teacherPerformance.map((t) => (
                          <div key={t.id} className="p-3 bg-slate-50/80 border border-slate-100 rounded-xl space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <span className="font-bold text-slate-900 text-xs block">{t.name}</span>
                                <span className="text-[10px] text-slate-400 font-mono">{t.id} • {t.assignedBatches}</span>
                              </div>
                              <button
                                onClick={() => setActiveModalTeacher(t)}
                                className="px-3 py-1 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer assdi-pill-btn"
                              >
                                {isEn ? 'View' : 'দেখুন'}
                              </button>
                            </div>
                            <div className="flex items-center space-x-3 text-xs pt-1 border-t border-slate-200/60">
                              <span className="text-slate-500">{isEn ? 'Attendance' : 'হাজিরা'}: <strong className="text-[#13884D] font-mono">{formatPercent(t.attendance, isEn)}</strong></span>
                              <span className="text-slate-300">|</span>
                              <span className="text-slate-500">{isEn ? 'Progress' : 'অগ্রগতি'}: <strong className="text-slate-800 font-mono">{formatPercent(t.progress, isEn)}</strong></span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      /* Desktop Table */
                      <div className="overflow-x-auto -mx-1 sm:mx-0">
                        <table className="w-full text-left text-xs lg:text-sm">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase text-[10px] lg:text-xs tracking-wider">
                              <th className="py-2.5 px-3">{isEn ? 'Teacher' : 'শিক্ষক'}</th>
                              <th className="py-2.5 px-3">{isEn ? 'Assigned Batches' : 'নির্ধারিত ব্যাচ'}</th>
                              <th className="py-2.5 px-3 text-center">{isEn ? 'Attendance' : 'হাজিরা'}</th>
                              <th className="py-2.5 px-3 text-center">{isEn ? 'Progress' : 'অগ্রগতি'}</th>
                              <th className="py-2.5 px-3 text-right">{isEn ? 'Action' : 'ব্যবস্থা'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-medium">
                            {teacherPerformance.map((t) => (
                              <tr key={t.id} className="hover:bg-slate-50/80 transition">
                                <td className="py-3 px-3">
                                  <span className="font-bold text-slate-900 block text-xs lg:text-sm">{t.name}</span>
                                  <span className="text-[10px] lg:text-xs text-slate-400 font-mono">{t.id}</span>
                                </td>
                                <td className="py-3 px-3 text-slate-600 font-medium text-xs lg:text-sm">{t.assignedBatches}</td>
                                <td className="py-3 px-3 text-center font-bold text-[#13884D] tabular-nums font-mono text-xs lg:text-sm">
                                  {formatPercent(t.attendance, isEn)}
                                </td>
                                <td className="py-3 px-3 text-center font-bold text-slate-800 tabular-nums font-mono text-xs lg:text-sm">
                                  {formatPercent(t.progress, isEn)}
                                </td>
                                <td className="py-3 px-3 text-right">
                                  <button
                                    onClick={() => setActiveModalTeacher(t)}
                                    className="px-3.5 py-1.5 lg:px-4 lg:py-2 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80 rounded-full text-xs lg:text-sm font-semibold transition cursor-pointer shadow-2xs whitespace-nowrap assdi-pill-btn"
                                  >
                                    {isEn ? 'View' : 'দেখুন'}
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

                {/* Bottom Section: 4 Executive Monitoring Cards */}
                <div className={`grid gap-4 ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
                  
                  {/* Card 1: Help Request Queue */}
                  <div className="bg-white rounded-2xl p-4 lg:p-5 border border-slate-200/80 shadow-2xs space-y-3.5 assdi-dash-card assdi-enter-up assdi-delay-0">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 gap-1">
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <Headphones className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#13884D] shrink-0" strokeWidth={1.75} />
                        <h4 className="font-bold text-xs lg:text-sm text-slate-900 truncate">
                          {isEn ? 'Help Request Queue' : 'সহায়তা রিকোয়েস্ট কিউ'}
                        </h4>
                      </div>
                      <button
                        onClick={() => setActiveMenu('HelpRequests')}
                        className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold cursor-pointer shrink-0 whitespace-nowrap assdi-pill-btn"
                      >
                        {isEn ? 'View All →' : 'সব দেখুন →'}
                      </button>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      {fullHelpRequests.slice(0, 3).map((item) => (
                        <div key={item.id} className="p-2.5 lg:p-3 bg-slate-50/70 border border-slate-100 rounded-xl space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs lg:text-sm font-semibold text-slate-800 truncate pr-1">{item.topic}</span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] lg:text-xs font-semibold shrink-0 ${
                                item.status === 'Pending'
                                  ? 'bg-amber-100 text-amber-800'
                                  : item.status === 'In Progress'
                                  ? 'bg-sky-100 text-sky-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {isEn
                                ? item.status
                                : item.status === 'Pending'
                                ? 'পেন্ডিং'
                                : item.status === 'In Progress'
                                ? 'চলমান'
                                : 'সমাধানকৃত'}
                            </span>
                          </div>
                          <span className="text-[10px] lg:text-xs text-slate-400 font-medium block">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card 2: Repeated Absence */}
                  <div className="bg-white rounded-2xl p-4 lg:p-5 border border-slate-200/80 shadow-2xs space-y-3.5 assdi-dash-card assdi-enter-up assdi-delay-70">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 gap-1">
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <AlertTriangle className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-rose-600 shrink-0" strokeWidth={1.75} />
                        <h4 className="font-bold text-xs lg:text-sm text-slate-900 truncate">
                          {isEn ? 'Repeated Absence' : 'ধারাবাহিক অনুপস্থিতি'}
                        </h4>
                      </div>
                      <button
                        onClick={() => setActiveMenu('Students')}
                        className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold cursor-pointer shrink-0 whitespace-nowrap assdi-pill-btn"
                      >
                        {isEn ? 'View All →' : 'সব দেখুন →'}
                      </button>
                    </div>

                    <div className="space-y-2 pt-1 text-xs lg:text-sm">
                      <div className="flex items-center justify-between text-[10px] lg:text-xs text-slate-400 font-semibold uppercase pb-1 border-b border-slate-50">
                        <span>{isEn ? 'Student' : 'শিক্ষার্থী'}</span>
                        <span>{isEn ? 'Absence Count' : 'অনুপস্থিতি সংখ্যা'}</span>
                      </div>

                      {fullAtRiskStudents.slice(0, 3).map((st, idx) => (
                        <div key={idx} className="flex items-center justify-between py-1.5">
                          <span className="font-semibold text-slate-800">{st.name}</span>
                          <span className={`px-2.5 py-0.5 rounded text-[10px] lg:text-xs font-semibold border tabular-nums ${
                            idx === 0 ? 'bg-rose-50 text-rose-700 border-rose-200' :
                            idx === 1 ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            'bg-sky-50 text-sky-700 border-sky-200'
                          }`}>
                            {formatNum(st.consecutiveAbsence, isEn)} {isEn ? 'times' : 'বার'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card 3: Students Requiring Attention */}
                  <div className="bg-white rounded-2xl p-4 lg:p-5 border border-slate-200/80 shadow-2xs space-y-3.5 assdi-dash-card assdi-enter-up assdi-delay-140">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 gap-1">
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <Users className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#13884D] shrink-0" strokeWidth={1.75} />
                        <h4 className="font-bold text-xs lg:text-sm text-slate-900 truncate" title={isEn ? 'Students Requiring Attention' : 'নজরদারি প্রয়োজন এমন শিক্ষার্থী'}>
                          {isEn ? 'Students Requiring Attention' : 'নজরদারি প্রয়োজন এমন শিক্ষার্থী'}
                        </h4>
                      </div>
                      <button
                        onClick={() => setActiveMenu('Students')}
                        className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold cursor-pointer shrink-0 whitespace-nowrap assdi-pill-btn"
                      >
                        {isEn ? 'View All →' : 'সব দেখুন →'}
                      </button>
                    </div>

                    <div className="space-y-3 pt-1">
                      {fullAtRiskStudents.slice(3, 6).map((st, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs lg:text-sm">
                            <span className="font-semibold text-slate-800">{st.name}</span>
                            <span className="text-[10px] lg:text-xs text-slate-500 font-medium">{formatPercent(st.progress, isEn)}</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 lg:h-2 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${idx === 0 ? 'bg-amber-500' : idx === 1 ? 'bg-rose-500' : 'bg-[#13884D]'}`}
                              style={{ width: `${st.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card 4: Teacher Follow-up Required */}
                  <div className="bg-white rounded-2xl p-4 lg:p-5 border border-slate-200/80 shadow-2xs space-y-3.5 assdi-dash-card assdi-enter-up assdi-delay-210">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 gap-1">
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <Mail className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-emerald-700 shrink-0" strokeWidth={1.75} />
                        <h4 className="font-bold text-xs lg:text-sm text-slate-900 truncate">
                          {isEn ? 'Teacher Follow-up' : 'শিক্ষক ফলো-আপ'}
                        </h4>
                        <span className="w-4 h-4 lg:w-5 lg:h-5 rounded-full bg-rose-500 text-white text-[9px] lg:text-xs font-bold flex items-center justify-center tabular-nums shrink-0">
                          {isEn ? '3' : toBnDigits(3)}
                        </span>
                      </div>
                      <button
                        onClick={() => setActiveMenu('Teachers')}
                        className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-[#13884D] hover:bg-emerald-100/80 border border-emerald-200/70 text-[11px] font-bold cursor-pointer shrink-0 whitespace-nowrap assdi-pill-btn"
                      >
                        {isEn ? 'View All →' : 'সব দেখুন →'}
                      </button>
                    </div>

                    <div className="space-y-2 pt-1">
                      {[
                        { batch: 'SBMC-01', issue: isEn ? 'Help Request pending' : 'সহায়তা রিকোয়েস্ট অনিষ্পন্ন', time: isEn ? '2h ago' : '২ ঘণ্টা আগে', color: 'bg-amber-500' },
                        { batch: 'SBMC-03', issue: isEn ? 'Low Attendance' : 'কম উপস্থিতি শনাক্ত', time: isEn ? '4h ago' : '৪ ঘণ্টা আগে', color: 'bg-rose-500' },
                        { batch: 'SBMC-04', issue: isEn ? 'Poor Progress' : 'শিখন অগ্রগতি ধীরগতি', time: isEn ? '1 day ago' : '১ দিন আগে', color: 'bg-emerald-500' },
                      ].map((item, idx) => (
                        <div
                          key={idx}
                          onClick={() => setActiveMenu('Teachers')}
                          className="p-2 lg:p-2.5 bg-slate-50/80 hover:bg-slate-100/80 rounded-xl flex items-center justify-between text-xs lg:text-sm transition cursor-pointer"
                        >
                          <div className="flex items-center space-x-2 min-w-0 pr-1">
                            <span className={`w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full ${item.color} shrink-0`} />
                            <div className="truncate">
                              <span className="font-semibold text-slate-800">{item.batch}</span>
                              <span className="text-slate-500 text-[11px] lg:text-xs"> - {item.issue}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1 shrink-0 text-slate-400 text-[10px] lg:text-xs">
                            <span className="tabular-nums">{item.time}</span>
                            <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ======================================================== */}
            {/* VIEW 2: ASSIGNED BATCHES MANAGEMENT                      */}
            {/* ======================================================== */}
            {activeMenu === 'Batches' && (
              <div className="space-y-6">
                <div className={`bg-white ${viewMode === 'mobile' ? 'p-4 flex-col items-start gap-3' : 'p-4 sm:p-5 flex-col sm:flex-row sm:items-center justify-between gap-3'} rounded-2xl border border-slate-200/80 shadow-2xs flex assdi-dash-card assdi-enter-up assdi-delay-0`}>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {isEn ? 'Assigned Batches Management' : 'নির্ধারিত ব্যাচসমূহ ব্যবস্থাপনা'}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {isEn ? `Active cohort syllabus progress and enrolled student roster for ${selectedCourseScope.code}` : `${selectedCourseScope.code} কোর্সের ব্যাচ অগ্রগতি, সিলেবাস ও শিক্ষার্থী রোস্টার`}
                    </p>
                  </div>
                  <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
                    {(['All', 'SBMC-01', 'SBMC-02', 'SBMC-03', 'SBMC-04'] as const).map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setBatchTabFilter(filter)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap assdi-pill-btn ${
                          batchTabFilter === filter
                            ? 'bg-[#13884D] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {filter === 'All' ? (isEn ? 'All' : 'সকল') : filter}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cohort Cards */}
                <div className={`grid gap-4 ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
                  {batchDetails
                    .filter((b) => batchTabFilter === 'All' || b.id === batchTabFilter)
                    .map((b, idx) => (
                      <div key={b.id} className={`bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3.5 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                        <div className="flex items-center justify-between">
                          <div className="min-w-0 pr-2">
                            <h3 className="font-bold text-sm text-slate-900 truncate">{b.name}</h3>
                            <p className="text-xs text-slate-500 font-medium truncate">{b.schedule}</p>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 shrink-0">
                            {isEn ? b.status : (b.status === 'Active' ? 'সক্রিয়' : b.status)}
                          </span>
                        </div>

                        <div className="p-3 sm:p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500 shrink-0">{isEn ? 'Lead Instructor' : 'প্রশিক্ষক'}:</span>
                            <span className="font-semibold text-slate-900 truncate ml-2">{b.teacher}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500 shrink-0">{isEn ? 'Enrolled Students' : 'মোট শিক্ষার্থী'}:</span>
                            <span className="font-semibold text-slate-900 tabular-nums">{formatNum(b.students, isEn)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500 shrink-0">{isEn ? 'Attendance Rate' : 'হাজিরা হার'}:</span>
                            <span className="font-bold text-[#13884D] tabular-nums font-mono">{formatPercent(b.attendance, isEn)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500 shrink-0">{isEn ? 'Syllabus Progress' : 'সিলেবাস অগ্রগতি'}:</span>
                            <span className="font-bold text-slate-800 tabular-nums font-mono">{formatPercent(b.progress, isEn)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500 shrink-0">{isEn ? 'Modules Covered' : 'সিলেবাস সম্পন্ন'}:</span>
                            <span className="font-bold text-emerald-700 tabular-nums font-mono">
                              {formatNum(b.modulesCovered, isEn)} / {formatNum(b.totalModules, isEn)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Enrolled Student Roster Table / Mobile Cards */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 assdi-dash-card assdi-enter-up assdi-delay-140">
                  <h3 className="font-bold text-sm text-slate-900">
                    {isEn ? 'Enrolled Student Audit Roster' : 'এনরোল্ড শিক্ষার্থী অডিট রোস্টার'}
                  </h3>
                  {viewMode === 'mobile' ? (
                    <div className="space-y-2.5">
                      {studentRoster
                        .filter((st) => batchTabFilter === 'All' || st.batch === batchTabFilter)
                        .map((st) => (
                          <div key={st.id} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/70 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <span className="font-bold text-xs text-slate-900 block truncate">{st.name}</span>
                                <span className="text-[10px] text-slate-500 font-mono">{st.id} • {st.batch}</span>
                              </div>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap shrink-0 ${
                                st.status === 'Regular'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-rose-50 text-rose-700 border-rose-200'
                              }`}>
                                {isEn ? st.status : (st.status === 'Regular' ? 'নিয়মিত' : 'ঝুঁকিপূর্ণ')}
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 pt-1.5 border-t border-slate-200/60 text-center text-[10.5px]">
                              <div className="bg-white p-1.5 rounded-lg border border-slate-100">
                                <span className="text-slate-400 block text-[9.5px]">{isEn ? 'Attendance' : 'উপস্থিতি'}</span>
                                <span className="font-bold text-emerald-700 font-mono">{formatPercent(st.attendance, isEn)}</span>
                              </div>
                              <div className="bg-white p-1.5 rounded-lg border border-slate-100">
                                <span className="text-slate-400 block text-[9.5px]">{isEn ? 'Progress' : 'অগ্রগতি'}</span>
                                <span className="font-bold text-slate-800 font-mono">{formatPercent(st.progress, isEn)}</span>
                              </div>
                              <div className="bg-white p-1.5 rounded-lg border border-slate-100">
                                <span className="text-slate-400 block text-[9.5px]">{isEn ? 'Rating' : 'রেটিং'}</span>
                                <span className="font-bold text-amber-600 font-mono">★ {formatNum(st.rating, isEn)}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                            <th className="py-2.5 px-3">{isEn ? 'Roll ID' : 'রোল আইডি'}</th>
                            <th className="py-2.5 px-3">{isEn ? 'Name' : 'নাম'}</th>
                            <th className="py-2.5 px-3">{isEn ? 'Batch' : 'ব্যাচ'}</th>
                            <th className="py-2.5 px-3 text-center">{isEn ? 'Attendance' : 'উপস্থিতি'}</th>
                            <th className="py-2.5 px-3 text-center">{isEn ? 'Progress' : 'অগ্রগতি'}</th>
                            <th className="py-2.5 px-3 text-center">{isEn ? 'Rating' : 'রেটিং'}</th>
                            <th className="py-2.5 px-3 text-right">{isEn ? 'Status' : 'স্ট্যাটাস'}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium">
                          {studentRoster
                            .filter((st) => batchTabFilter === 'All' || st.batch === batchTabFilter)
                            .map((st) => (
                              <tr key={st.id} className="hover:bg-slate-50/80 transition">
                                <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{st.id}</td>
                                <td className="py-2.5 px-3 font-semibold text-slate-900">{st.name}</td>
                                <td className="py-2.5 px-3 text-slate-600">{st.batch}</td>
                                <td className="py-2.5 px-3 text-center font-bold text-emerald-700 tabular-nums font-mono">
                                  {formatPercent(st.attendance, isEn)}
                                </td>
                                <td className="py-2.5 px-3 text-center font-bold text-slate-800 tabular-nums font-mono">
                                  {formatPercent(st.progress, isEn)}
                                </td>
                                <td className="py-2.5 px-3 text-center font-semibold text-amber-600 tabular-nums font-mono">
                                  ★ {formatNum(st.rating, isEn)} / {isEn ? '5' : toBnDigits(5)}
                                </td>
                                <td className="py-2.5 px-3 text-right">
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border whitespace-nowrap ${
                                    st.status === 'Regular'
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                      : 'bg-rose-50 text-rose-700 border-rose-200'
                                  }`}>
                                    {isEn ? st.status : (st.status === 'Regular' ? 'নিয়মিত' : 'ঝুঁকিপূর্ণ')}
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
            {/* VIEW 3: TEACHER MONITORING                               */}
            {/* ======================================================== */}
            {activeMenu === 'Teachers' && (
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {isEn ? 'Faculty Monitoring & Teaching Velocity' : 'শিক্ষক মনিটরিং ও পাঠদান গতিবিধি'}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {isEn ? 'Supervise assigned instructors, session attendance rates, and help desk SLA resolution' : 'নির্ধারিত শিক্ষকদের হাজিরা, গড় রেটিং এবং সহায়তা রিকোয়েস্ট নিষ্পত্তির সময়'}
                    </p>
                  </div>
                </div>

                <div className={`grid gap-4 ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'}`}>
                  {teacherPerformance.map((t, idx) => (
                    <div key={t.id} className={`bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140'][idx % 3]}`}>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#08331E] font-bold flex items-center justify-center text-xs shrink-0">
                          {t.name.slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs text-slate-900 truncate">{t.name}</h4>
                          <p className="text-[11px] text-slate-500 font-mono truncate">{t.id} • {t.assignedBatches}</p>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">{isEn ? 'Classes Taken' : 'সম্পন্ন ক্লাস'}:</span>
                          <span className="font-semibold text-slate-900 tabular-nums">{formatNum(t.classesTaken, isEn)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">{isEn ? 'Attendance Rate' : 'হাজিরা হার'}:</span>
                          <span className="font-bold text-emerald-700 tabular-nums font-mono">{formatPercent(t.attendance, isEn)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">{isEn ? 'Curriculum Progress' : 'সিলেবাস অগ্রগতি'}:</span>
                          <span className="font-bold text-slate-800 tabular-nums font-mono">{formatPercent(t.progress, isEn)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">{isEn ? 'Average Rating' : 'গড় রেটিং'}:</span>
                          <span className="font-semibold text-amber-600 tabular-nums font-mono">★ {formatNum(t.rating, isEn)} / {isEn ? '5' : toBnDigits(5)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">{isEn ? 'SLA Response Time' : 'গড় রেসপন্স সময়'}:</span>
                          <span className="font-semibold text-slate-700 font-mono">{isEn ? t.slaResponse : toBnDigits(t.slaResponse).replace('m', ' মি.')}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveModalTeacher(t)}
                        className="w-full py-2 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/80 rounded-full text-xs font-semibold transition cursor-pointer flex items-center justify-center space-x-1.5 whitespace-nowrap assdi-pill-btn"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{isEn ? 'View Faculty Audit Dossier' : 'শিক্ষক অডিট তথ্য দেখুন'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* VIEW 4: ATTENDANCE ANALYTICS                             */}
            {/* ======================================================== */}
            {activeMenu === 'Attendance' && (
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {isEn ? 'Attendance Analytics & Session Consensus' : 'হাজিরা অ্যানালিটিক্স ও সেশন হিস্ট্রি'}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {isEn ? 'Comprehensive session attendance tracking, QR verification velocity, and absence distribution' : 'প্রতিটি সেশনের উপস্থিতি এবং কিউআর ভেরিফিকেশন লগ'}
                    </p>
                  </div>
                </div>

                {/* Attendance Metric Strip */}
                <div className={`grid gap-3 ${viewMode === 'mobile' ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4 gap-4'}`}>
                  <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 assdi-dash-card assdi-enter-up assdi-delay-0">
                    <span className="text-xs text-slate-500 font-medium block truncate">{isEn ? 'Institutional Rate' : 'প্রাতিষ্ঠানিক গড়'}</span>
                    <span className="text-xl font-bold text-slate-900 tabular-nums font-mono">{formatPercent(92.5, isEn)}</span>
                  </div>
                  <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 assdi-dash-card assdi-enter-up assdi-delay-70">
                    <span className="text-xs text-slate-500 font-medium block truncate">{isEn ? 'Daily Attendance' : 'দৈনিক উপস্থিতি'}</span>
                    <span className="text-xl font-bold text-slate-900 tabular-nums font-mono">{isEn ? '148 / 160' : `${toBnDigits(148)} / ${toBnDigits(160)}`}</span>
                  </div>
                  <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 assdi-dash-card assdi-enter-up assdi-delay-140">
                    <span className="text-xs text-slate-500 font-medium block truncate">{isEn ? 'QR Scan Success' : 'কিউআর স্ক্যান সফল'}</span>
                    <span className="text-xl font-bold text-emerald-700 tabular-nums font-mono">{formatPercent(98.4, isEn)}</span>
                  </div>
                  <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 assdi-dash-card assdi-enter-up assdi-delay-210">
                    <span className="text-xs text-slate-500 font-medium block truncate">{isEn ? 'Flagged Absences' : 'চিহ্নিত অনুপস্থিতি'}</span>
                    <span className="text-xl font-bold text-rose-600 tabular-nums font-mono">{formatNum(4, isEn)}</span>
                  </div>
                </div>

                {/* Session Attendance Table / Mobile Cards */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-4 assdi-dash-card assdi-enter-up assdi-delay-140">
                  <h3 className="font-bold text-sm text-slate-900">
                    {isEn ? 'Live Session Audit Log' : 'লাইভ সেশন অডিট লগ'}
                  </h3>
                  {viewMode === 'mobile' ? (
                    <div className="space-y-2.5">
                      {sessionAttendanceLogs.map((ses) => (
                        <div key={ses.id} className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/70 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-slate-800">{ses.id} • {ses.batch}</span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap shrink-0">
                              {isEn ? ses.status : (ses.status === 'Compliant' ? 'অনুমোদিত' : ses.status)}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-900 leading-snug">{ses.topic}</p>
                          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1.5 border-t border-slate-200/60">
                            <span>{ses.date}</span>
                            <span className="font-mono font-bold text-[#13884D]">
                              {formatNum(ses.present, isEn)}/{formatNum(ses.present + ses.absent, isEn)} ({formatPercent(ses.rate, isEn)})
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                            <th className="py-2.5 px-3">{isEn ? 'Session ID' : 'সেশন আইডি'}</th>
                            <th className="py-2.5 px-3">{isEn ? 'Date' : 'তারিখ'}</th>
                            <th className="py-2.5 px-3">{isEn ? 'Batch' : 'ব্যাচ'}</th>
                            <th className="py-2.5 px-3">{isEn ? 'Topic' : 'টপিক'}</th>
                            <th className="py-2.5 px-3 text-center">{isEn ? 'Present' : 'উপস্থিত'}</th>
                            <th className="py-2.5 px-3 text-center">{isEn ? 'Absent' : 'অনুপস্থিত'}</th>
                            <th className="py-2.5 px-3 text-center">{isEn ? 'Rate' : 'হার'}</th>
                            <th className="py-2.5 px-3 text-right">{isEn ? 'Audit' : 'অডিট'}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium">
                          {sessionAttendanceLogs.map((ses) => (
                            <tr key={ses.id} className="hover:bg-slate-50/80 transition">
                              <td className="py-2.5 px-3 font-mono font-bold text-slate-700">{ses.id}</td>
                              <td className="py-2.5 px-3 text-slate-600">{ses.date}</td>
                              <td className="py-2.5 px-3 font-bold text-slate-800">{ses.batch}</td>
                              <td className="py-2.5 px-3 text-slate-700">{ses.topic}</td>
                              <td className="py-2.5 px-3 text-center font-bold text-emerald-700 tabular-nums font-mono">
                                {formatNum(ses.present, isEn)}
                              </td>
                              <td className="py-2.5 px-3 text-center font-bold text-rose-600 tabular-nums font-mono">
                                {formatNum(ses.absent, isEn)}
                              </td>
                              <td className="py-2.5 px-3 text-center font-bold text-[#13884D] tabular-nums font-mono">
                                {formatPercent(ses.rate, isEn)}
                              </td>
                              <td className="py-2.5 px-3 text-right">
                                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                                  {isEn ? ses.status : (ses.status === 'Compliant' ? 'অনুমোদিত' : ses.status)}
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
            {/* VIEW 5: HELP REQUESTS QUEUE                              */}
            {/* ======================================================== */}
            {activeMenu === 'HelpRequests' && (
              <div className="space-y-6">
                <div className={`bg-white ${viewMode === 'mobile' ? 'p-4 flex-col items-start gap-3' : 'p-4 sm:p-5 flex-col sm:flex-row sm:items-center justify-between gap-3'} rounded-2xl border border-slate-200/80 shadow-2xs flex assdi-dash-card assdi-enter-up assdi-delay-0`}>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {isEn ? 'Help Queue & SLA Resolution Hub' : 'সহায়তা কিউ ও এসএলএ ট্র্যাকার'}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {isEn ? 'Student query tracking and teacher intervention velocity' : 'শিক্ষার্থীদের জিজ্ঞাসা ও শিক্ষকের উত্তর প্রদানের সময়'}
                    </p>
                  </div>
                  <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
                    {(['All', 'Pending', 'In Progress', 'Resolved'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => setHelpTabFilter(status)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap assdi-pill-btn ${
                          helpTabFilter === status
                            ? 'bg-[#13884D] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {isEn
                          ? status
                          : status === 'All'
                          ? 'সকল'
                          : status === 'Pending'
                          ? 'পেন্ডিং'
                          : status === 'In Progress'
                          ? 'চলমান'
                          : 'সমাধানকৃত'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {fullHelpRequests
                    .filter((item) => helpTabFilter === 'All' || item.status === helpTabFilter)
                    .map((item, idx) => (
                      <div key={item.id} className={`bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex ${viewMode === 'mobile' ? 'flex-col items-stretch gap-3' : 'flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4'} assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex items-center flex-wrap gap-2">
                            <span className="font-bold text-sm text-slate-900">{item.topic}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 whitespace-nowrap ${
                              item.status === 'Pending'
                                ? 'bg-amber-100 text-amber-800'
                                : item.status === 'In Progress'
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {isEn
                                ? item.status
                                : item.status === 'Pending'
                                ? 'পেন্ডিং'
                                : item.status === 'In Progress'
                                ? 'চলমান'
                                : 'সমাধানকৃত'}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 shrink-0 whitespace-nowrap">
                              {isEn
                                ? `${item.priority} Priority`
                                : item.priority === 'High'
                                ? 'জরুরি অগ্রাধিকার'
                                : item.priority === 'Medium'
                                ? 'মাঝারি অগ্রাধিকার'
                                : 'সাধারণ অগ্রাধিকার'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{item.query}</p>
                          <p className="text-[11px] text-slate-400">
                            {isEn ? 'From: ' : 'প্রেরক: '}
                            <span className="font-semibold text-slate-700">{item.student}</span> ({item.studentId}) • {item.batch} • {item.time}
                          </p>
                        </div>
                        <div className={viewMode === 'mobile' ? 'flex items-center justify-between border-t pt-2 border-slate-100' : 'shrink-0 sm:text-right flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100'}>
                          <span className="text-[10px] text-slate-400 font-mono block whitespace-nowrap">
                            {isEn ? 'SLA: < 30 min' : 'এসএলএ: < ৩০ মি.'}
                          </span>
                          <span className="inline-block sm:mt-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200 whitespace-nowrap">
                            {isEn ? 'Audited' : 'যাচাইকৃত'}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* VIEW 6: ACADEMIC REPORTS                                 */}
            {/* ======================================================== */}
            {activeMenu === 'Reports' && (
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {isEn ? 'Academic Reports & Compliance Digests' : 'একাডেমিক রিপোর্ট ও অডিট ডাউনলোড'}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {isEn ? 'Export PDF & XLSX data digests for institutional management' : 'মাসিক উপস্থিতি ডাইজেস্ট, ব্যাচ র‍্যাংকিং এবং প্রাতিষ্ঠানিক রিপোর্ট'}
                    </p>
                  </div>
                </div>

                <div className={`grid gap-4 ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
                  {academicReportsList.map((rep, idx) => (
                    <div key={rep.id} className={`bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between space-y-4 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-mono">
                            {rep.id}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">{rep.date}</span>
                        </div>
                        <h4 className="font-bold text-sm text-slate-900">{rep.title}</h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{rep.description}</p>
                        <p className="text-[11px] text-slate-400 mt-2 font-mono">{isEn ? 'Scope:' : 'আওতা:'} {rep.scope}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-xs font-semibold text-slate-500">{rep.fileType}</span>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => showToast(isEn ? `Downloading PDF for ${rep.id}...` : `${rep.id} পিডিএফ ডাউনলোড হচ্ছে...`)}
                            className="px-3 py-1.5 bg-emerald-50 text-[#13884D] hover:bg-emerald-100 border border-emerald-200/80 rounded-full text-xs font-semibold transition cursor-pointer flex items-center space-x-1 whitespace-nowrap assdi-pill-btn"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>PDF</span>
                          </button>
                          <button
                            onClick={() => showToast(isEn ? `Exporting Excel for ${rep.id}...` : `${rep.id} এক্সেল এক্সপোর্ট হচ্ছে...`)}
                            className="px-3 py-1.5 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-full text-xs font-semibold transition cursor-pointer flex items-center space-x-1 whitespace-nowrap assdi-pill-btn"
                          >
                            <FileSpreadsheet className="w-3.5 h-3.5" />
                            <span>XLSX</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* VIEW 7: STUDENTS REQUIRING ATTENTION                     */}
            {/* ======================================================== */}
            {activeMenu === 'Students' && (
              <div className="space-y-6">
                <div className={`bg-white ${viewMode === 'mobile' ? 'p-4 flex-col items-start gap-3' : 'p-4 sm:p-5 flex-col sm:flex-row sm:items-center justify-between gap-3'} rounded-2xl border border-slate-200/80 shadow-2xs flex assdi-dash-card assdi-enter-up assdi-delay-0`}>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {isEn ? 'Students Requiring Attention & Early Intervention' : 'ঝুঁকিপূর্ণ শিক্ষার্থী ও দ্রুত সহায়তা রেজিস্ট্রি'}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {isEn ? 'Early warning registry tracking consecutive absences and low comprehension scores' : 'টানা অনুপস্থিতি বা কম রেটিং প্রাপ্ত শিক্ষার্থীদের তালিকা'}
                    </p>
                  </div>
                  <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
                    {(['All', 'Critical', 'Warning', 'Attention'] as const).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setRiskTabFilter(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap assdi-pill-btn ${
                          riskTabFilter === cat
                            ? 'bg-[#13884D] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {isEn
                          ? cat
                          : cat === 'All'
                          ? 'সকল'
                          : cat === 'Critical'
                          ? 'চরম ঝুঁকিপূর্ণ'
                          : cat === 'Warning'
                          ? 'সতর্কবার্তা'
                          : 'নজরদারি'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`grid gap-4 ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
                  {fullAtRiskStudents
                    .filter((st) => riskTabFilter === 'All' || st.category === riskTabFilter)
                    .map((st, idx) => (
                      <div key={st.id} className={`bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3 assdi-dash-card assdi-enter-up ${['assdi-delay-0', 'assdi-delay-70', 'assdi-delay-140', 'assdi-delay-210'][idx % 4]}`}>
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="font-bold text-sm text-slate-900 truncate">{st.name}</h4>
                            <p className="text-xs text-slate-500 font-mono">{st.id} • {st.batch}</p>
                          </div>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 ${
                            st.category === 'Critical'
                              ? 'bg-rose-100 text-rose-800'
                              : st.category === 'Warning'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-sky-100 text-sky-800'
                          }`}>
                            {isEn
                              ? st.category
                              : st.category === 'Critical'
                              ? 'চরম ঝুঁকিপূর্ণ'
                              : st.category === 'Warning'
                              ? 'সতর্কবার্তা'
                              : 'নজরদারি'}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
                          {st.reason}
                        </p>

                        <div className="flex items-center justify-between gap-2 text-xs pt-1">
                          <span className="text-slate-400 text-[11px] truncate">
                            {isEn ? 'Last Contact: ' : 'সর্বশেষ যোগাযোগ: '}{st.lastContact}
                          </span>
                          <button
                            onClick={() => setActiveModalStudent(st)}
                            className="px-3.5 py-1.5 bg-[#13884D] text-white hover:bg-[#0E6C3D] rounded-full text-xs font-semibold transition cursor-pointer flex items-center space-x-1 whitespace-nowrap shrink-0 assdi-pill-btn"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>{isEn ? 'View Audit Profile' : 'অডিট প্রোফাইল'}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* VIEW 8: PREFERENCES & GOVERNANCE SETTINGS                */}
            {/* ======================================================== */}
            {activeMenu === 'Preferences' && (
              <div className="space-y-6">
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs assdi-dash-card assdi-enter-up assdi-delay-0">
                  <h2 className="text-lg font-bold text-slate-900">
                    {isEn ? 'Institutional Governance & Observer Settings' : 'সেটিংস ও অডিট কনফিগারেশন'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    {isEn ? 'Read-only observer role authority, threshold rules, and security compliance' : 'ম্যানেজমেন্ট অবজারভারের প্রাতিষ্ঠানিক অনুমোদন স্তর, থ্রেশহোল্ড ও অডিট ট্রেইল'}
                  </p>
                </div>

                <div className={`grid gap-4 ${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
                  {/* Authority Level Card */}
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3 assdi-dash-card assdi-enter-up assdi-delay-70">
                    <div className="flex items-center space-x-2">
                      <ShieldCheck className="w-5 h-5 text-[#13884D]" />
                      <h3 className="font-bold text-sm text-slate-900">
                        {isEn ? 'Observer Role Authority' : 'অবজারভার রোলের আওতা'}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {isEn
                        ? 'Enforced Section 4.5 of ASSDI Requisition: Observer holds institution-wide read-only visibility over attendance logs, student submissions, and teacher response metrics without mutation permissions.'
                        : 'আস-সুন্নাহ রিকুইজিশনের সেকশন ৪.৫ অনুযায়ী অবজারভার সমগ্র কোর্সের সকল হাজিরা, শিখন মান এবং শিক্ষকের পারফরম্যান্স সরাসরি অডিট করতে পারেন (রিড-অনলি মোড)।'}
                    </p>
                    <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 font-medium flex items-center space-x-2">
                      <Lock className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>{isEn ? 'Read-Only Mode Active • Mutation Blocked' : 'রিড-অনলি মোড সক্রিয় • তথ্য পরিবর্তন সুরক্ষিত'}</span>
                    </div>
                  </div>

                  {/* Early Warning Trigger Rules */}
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3 assdi-dash-card assdi-enter-up assdi-delay-140">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-5 h-5 text-[#13884D]" />
                      <h3 className="font-bold text-sm text-slate-900">
                        {isEn ? 'Automated Early Warning Rules' : 'স্বয়ংক্রিয় সতর্কবার্তা নীতি'}
                      </h3>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 flex justify-between items-center gap-2">
                        <span className="text-slate-600">{isEn ? 'Consecutive Absences Alert' : 'ধারাবাহিক অনুপস্থিতি এলার্ট'}:</span>
                        <span className="font-bold text-rose-600 font-mono whitespace-nowrap">≥ {formatNum(3, isEn)} {isEn ? 'Classes' : 'টি ক্লাস'}</span>
                      </div>
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 flex justify-between items-center gap-2">
                        <span className="text-slate-600">{isEn ? 'Low Progress Threshold' : 'শিখন অগ্রগতি ঘাটতি'}:</span>
                        <span className="font-bold text-amber-600 font-mono whitespace-nowrap">&lt; {formatPercent(75, isEn)}</span>
                      </div>
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 flex justify-between items-center gap-2">
                        <span className="text-slate-600">{isEn ? 'Help SLA Warning' : 'সহায়তা এসএলএ সতর্কতা'}:</span>
                        <span className="font-bold text-slate-800 font-mono whitespace-nowrap">&gt; {formatNum(30, isEn)} {isEn ? 'Minutes' : 'মিনিট'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
          </div>

          {/* Mobile Bottom Navigation Bar */}
          {viewMode === 'mobile' && (
            <nav className="bg-white/95 backdrop-blur-md border-t border-slate-200/80 sticky bottom-0 z-40 px-2 py-1.5 shrink-0 select-none">
              <div className="grid grid-cols-5 h-12">
                {[
                  { id: 'Overview', label: isEn ? 'Overview' : 'ওভারভিউ', icon: LayoutDashboard },
                  { id: 'Batches', label: isEn ? 'Batches' : 'ব্যাচসমূহ', icon: Layers },
                  { id: 'Teachers', label: isEn ? 'Teachers' : 'শিক্ষক', icon: GraduationCap },
                  { id: 'Attendance', label: isEn ? 'Attendance' : 'হাজিরা', icon: UserCheck },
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
                        isActive ? 'text-[#13884D] font-bold' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <div className={`p-1 rounded-full ${isActive ? 'bg-emerald-100 text-[#13884D]' : ''}`}>
                        <Icon className={`w-3.5 h-3.5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                      </div>
                      <span className="text-[9.5px] mt-0.5 truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          )}

          {/* Phone Bottom Home Bar (Desktop simulator only) */}
          {viewMode === 'mobile' && (
            <div className="hidden sm:flex bg-white py-1.5 justify-center shrink-0 border-t border-slate-100 z-50">
              <div className="w-28 h-1 bg-slate-300 rounded-full"></div>
            </div>
          )}
        </div>
      </div>

      {/* ======================================================== */}
      {/* MOBILE DRAWER MODAL (With Light Mint Theme)               */}
      {/* ======================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-full bg-gradient-to-b from-[#FCFEFD] via-[#F3FEF7] to-[#EAF8F0] text-slate-800 flex flex-col justify-between shadow-2xl z-10 border-r border-emerald-100 animate-in slide-in-from-left duration-200">
            <div className="p-4 space-y-4 flex-1 overflow-y-auto">
              {/* Official As-Sunnah Institutional Brand Header */}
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
                  <X className="w-5 h-5" strokeWidth={1.75} />
                </button>
              </div>

              {/* Sub-Brand Box */}
              <div className="bg-[#EAF8F0] border border-[#C5EBD4] rounded-2xl p-2.5 text-center shadow-2xs">
                <h2 className="font-extrabold text-xs text-slate-900 leading-tight">
                  ASSDI EduManage
                </h2>
                <p className="text-[10px] text-[#128B47] font-semibold truncate mt-0.5">
                  {isEn ? 'Observer Console • Rafiqul Islam' : 'পর্যবেক্ষক কনসোল • রফিকুল ইসলাম'}
                </p>
              </div>

              {/* Navigation Items in Drawer */}
              <nav className="space-y-1.5 font-bold text-xs pt-1">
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
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl transition text-left cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#14A34E] to-[#1AB756] text-white font-bold shadow-sm shadow-emerald-500/25'
                          : 'text-slate-800 hover:bg-emerald-100/60 hover:text-[#128B47]'
                      }`}
                    >
                      <div className="flex items-center space-x-3 truncate">
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#14A34E]'}`} strokeWidth={1.75} />
                        <span className="truncate">{item.name}</span>
                      </div>
                      {item.badge && (
                        <span className="w-4 h-4 bg-[#E53935] text-white text-[9px] font-bold rounded-full flex items-center justify-center shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer: Logout & Waves */}
            <div className="pt-3 border-t border-emerald-100 text-center relative overflow-hidden bg-transparent">
              <div className="px-3 pb-2 space-y-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-2xl text-xs font-bold text-[#E53935] bg-white hover:bg-rose-50/60 border border-emerald-200/90 transition cursor-pointer shadow-2xs"
                >
                  <LogOut className="w-4 h-4 text-[#E53935]" strokeWidth={1.75} />
                  <span>{isEn ? 'Logout' : 'লগআউট'}</span>
                </button>
                <div className="text-[10px] font-semibold text-[#128B47] pb-2">
                  {isEn ? 'As-Sunnah Foundation' : 'আস-সুন্নাহ ফাউন্ডেশন'}
                </div>
              </div>
            </div>
          </aside>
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
                <GraduationCap className="w-5 h-5 text-[#13884D]" strokeWidth={1.75} />
                <h3 className="font-semibold text-sm text-slate-900">
                  {isEn ? 'Faculty Quality & Performance Audit' : 'শিক্ষক পারফরম্যান্স অডিট (রিড-অনলি)'}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalTeacher(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-xs space-y-1">
              <h4 className="font-bold text-emerald-950 text-sm">{activeModalTeacher.name}</h4>
              <p className="text-emerald-800 text-[11px] font-mono">{activeModalTeacher.id} • {activeModalTeacher.assignedBatches}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{isEn ? 'Attendance Rate' : 'হাজিরা হার'}</span>
                <span className="font-bold text-emerald-700 mt-0.5 block tabular-nums font-mono">{formatPercent(activeModalTeacher.attendance, isEn)}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{isEn ? 'Curriculum Progress' : 'সিলেবাস অগ্রগতি'}</span>
                <span className="font-bold text-slate-900 mt-0.5 block tabular-nums font-mono">{formatPercent(activeModalTeacher.progress, isEn)}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{isEn ? 'Student Rating' : 'শিক্ষার্থী রেটিং'}</span>
                <span className="font-bold text-amber-600 mt-0.5 block tabular-nums font-mono">★ {formatNum(activeModalTeacher.rating, isEn)} / {isEn ? '5' : toBnDigits(5)}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">{isEn ? 'Authority Status' : 'অনুমোদন স্ট্যাটাস'}</span>
                <span className="font-bold text-[#13884D] mt-0.5 block">{isEn ? 'Compliant & Audited' : 'যাচাইকৃত ও অনুমোদিত'}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveModalTeacher(null)}
                className="py-2 px-5 rounded-lg text-xs font-semibold text-white bg-[#13884D] hover:bg-[#0E6C3D] transition shadow-xs cursor-pointer"
              >
                {isEn ? 'Close Audit View' : 'বন্ধ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* READ-ONLY STUDENT AUDIT MODAL                            */}
      {/* ======================================================== */}
      {activeModalStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" strokeWidth={1.75} />
                <h3 className="font-semibold text-sm text-slate-900">
                  {isEn ? 'Student Early Intervention Audit' : 'শিক্ষার্থী অডিট ও পর্যবেক্ষণ তথ্য'}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalStudent(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="p-4 bg-rose-50 rounded-xl border border-rose-100 text-xs space-y-1">
              <h4 className="font-bold text-rose-950 text-sm">{activeModalStudent.name}</h4>
              <p className="text-rose-800 text-[11px] font-mono">{activeModalStudent.id} • {activeModalStudent.batch}</p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">{isEn ? 'Consecutive Absences' : 'টানা অনুপস্থিতি'}:</span>
                <span className="font-bold text-rose-700 font-mono">{formatNum(activeModalStudent.consecutiveAbsence, isEn)} {isEn ? 'sessions' : 'সেশন'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{isEn ? 'Learning Progress' : 'শিখন অগ্রগতি'}:</span>
                <span className="font-bold text-slate-800 font-mono">{formatPercent(activeModalStudent.progress, isEn)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{isEn ? 'Risk Category' : 'ঝুঁকির মাত্রা'}:</span>
                <span className="font-bold text-amber-700">
                  {isEn
                    ? activeModalStudent.category
                    : activeModalStudent.category === 'Critical'
                    ? 'চরম ঝুঁকিপূর্ণ'
                    : activeModalStudent.category === 'Warning'
                    ? 'সতর্কবার্তা'
                    : 'নজরদারি'}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <span className="text-slate-500 block mb-1">{isEn ? 'Observation Reason' : 'পর্যবেক্ষণের কারণ'}:</span>
                <p className="text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 text-[11px] leading-relaxed">
                  {activeModalStudent.reason}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveModalStudent(null)}
                className="py-2 px-5 rounded-lg text-xs font-semibold text-white bg-[#13884D] hover:bg-[#0E6C3D] transition shadow-xs cursor-pointer"
              >
                {isEn ? 'Close Student Audit' : 'বন্ধ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Institutional Footer */}
      <footer className="w-full text-center py-3 text-xs text-slate-400 font-medium border-t border-slate-200/60 bg-white shrink-0">
        <p>
          © {isEn ? new Date().getFullYear() : toBnDigits(new Date().getFullYear())} ASSDI EduManage |{' '}
          {isEn ? 'Institutional Observer Console • As-Sunnah Skill Development Institute' : 'ইনস্টিটিউশনাল অবজারভার কনসোল • আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট'}
        </p>
      </footer>
    </div>
  );
}
