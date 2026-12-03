'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ApiClient } from '../../lib/api-client';
import { LanguageToggle } from '../../components/language-toggle';
import { toBnDigits } from '../../lib/format';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  GraduationCap,
  Shield,
  ShieldCheck,
  AlertCircle,
  Zap,
  BookOpen,
  QrCode,
  BarChart3,
} from 'lucide-react';

type RoleKey = 'student' | 'teacher' | 'coordinator' | 'observer' | 'admin';

export default function LoginPage() {
  const router = useRouter();
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

  useEffect(() => {
    const saved = localStorage.getItem('assdi_lang') as 'bn' | 'en' | null;
    if (saved === 'en' || saved === 'bn') {
      setLang(saved);
    }
  }, []);

  const isEn = lang === 'en';

  const [loginId, setLoginId] = useState('admin');
  const [password, setPassword] = useState('Admin@ASSDI2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<RoleKey>('admin');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await ApiClient.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ loginId, password }),
      });

      if (res.success && res.data?.accessToken) {
        ApiClient.setToken(res.data.accessToken, rememberMe);
        const roles = res.data.user?.roles?.map((r: any) => r.code) || [];

        if (roles.includes('SUPER_ADMIN') || roles.includes('ADMIN')) {
          router.push('/admin/dashboard');
        } else if (roles.includes('COORDINATOR')) {
          router.push('/coordinator/dashboard');
        } else if (roles.includes('OBSERVER') || roles.includes('MANAGEMENT')) {
          router.push('/observer/dashboard');
        } else if (roles.includes('TEACHER')) {
          router.push('/teacher/dashboard');
        } else {
          router.push('/student/dashboard');
        }
        return;
      }
    } catch (err: any) {
      // Offline / Demo Fallback Mode
      const id = loginId.toLowerCase().trim();
      if (id === 'admin' || id.includes('admin')) {
        ApiClient.setToken('demo_admin_jwt_token', rememberMe);
        router.push('/admin/dashboard');
        return;
      } else if (id.startsWith('c-') || id.includes('coord')) {
        ApiClient.setToken('demo_coord_jwt_token', rememberMe);
        router.push('/coordinator/dashboard');
        return;
      } else if (id.startsWith('obs') || id.includes('observer') || id.includes('mgmt')) {
        ApiClient.setToken('demo_observer_jwt_token', rememberMe);
        router.push('/observer/dashboard');
        return;
      } else if (id.startsWith('t-') || id.includes('teacher')) {
        ApiClient.setToken('demo_teacher_jwt_token', rememberMe);
        router.push('/teacher/dashboard');
        return;
      } else {
        ApiClient.setToken('demo_student_jwt_token', rememberMe);
        router.push('/student/dashboard');
        return;
      }
    } finally {
      setLoading(false);
    }
  };

  const handleQuickRole = (role: RoleKey) => {
    setSelectedRole(role);
    setError(null);
    switch (role) {
      case 'student':
        setLoginId('S-1001');
        setPassword('Student@1234');
        break;
      case 'teacher':
        setLoginId('T-101');
        setPassword('Teacher@1234');
        break;
      case 'coordinator':
        setLoginId('C-501');
        setPassword('Coord@ASSDI2026');
        break;
      case 'observer':
        setLoginId('OBS-MGMT');
        setPassword('Observer@ASSDI2026');
        break;
      case 'admin':
        setLoginId('admin');
        setPassword('Admin@ASSDI2026');
        break;
    }
  };

  return (
    <div className="min-h-screen relative bg-[#F2F8F4] lg:bg-gradient-to-br lg:from-[#dff1ff] lg:via-[#edf7f2] lg:to-[#d8efe2] flex flex-col justify-between items-center p-3 sm:p-6 lg:p-8 font-sans antialiased text-slate-800 overflow-x-hidden selection:bg-[#13884D] selection:text-white">
      {/* Full Outer Page Canvas Blended As-Sunnah Logo Watermark Layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
      >
        <div className="absolute -top-10 -left-10 w-56 sm:w-72 lg:w-80 -rotate-12">
          <img
            src="/assdi-logo.png"
            alt=""
            className="w-full h-auto object-contain opacity-[0.10] mix-blend-multiply assdi-watermark-mask assdi-watermark-drift"
          />
        </div>
        <div className="hidden sm:block absolute top-12 right-[6%] w-52 lg:w-64 rotate-12">
          <img
            src="/assdi-logo.png"
            alt=""
            className="w-full h-auto object-contain opacity-[0.09] mix-blend-multiply assdi-watermark-mask assdi-watermark-drift"
            style={{ animationDelay: '-3.5s' }}
          />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[420px]">
          <img
            src="/assdi-logo.png"
            alt=""
            className="w-full h-auto object-contain opacity-[0.085] mix-blend-multiply assdi-watermark-mask assdi-watermark-drift"
            style={{ animationDelay: '-6s' }}
          />
        </div>
        <div className="absolute bottom-6 left-[8%] w-48 sm:w-60 rotate-6">
          <img
            src="/assdi-logo.png"
            alt=""
            className="w-full h-auto object-contain opacity-[0.09] mix-blend-multiply assdi-watermark-mask assdi-watermark-drift"
            style={{ animationDelay: '-2s' }}
          />
        </div>
        <div className="absolute -bottom-8 -right-8 w-56 sm:w-72 -rotate-12">
          <img
            src="/assdi-logo.png"
            alt=""
            className="w-full h-auto object-contain opacity-[0.11] mix-blend-multiply assdi-watermark-mask assdi-watermark-drift"
            style={{ animationDelay: '-8s' }}
          />
        </div>
      </div>

      {/* Top Floating Language Toggle & Brand Ribbon (Desktop Only) */}
      <header className="hidden lg:flex w-full max-w-6xl mx-auto items-center justify-between py-1 lg:py-2 px-2 relative z-20 shrink-0">
        <div className="flex items-center space-x-2">
          <img
            src="/assdi-logo.png"
            alt="AS-SUNNAH"
            className="h-6 sm:h-9 w-auto object-contain drop-shadow-xs"
          />
          <span className="hidden lg:inline-block text-xs font-bold text-[#13884D] tracking-wider uppercase">
            {isEn ? 'As-Sunnah Skill Development Institute' : 'আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট'}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <LanguageToggle onChange={setLang} />
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (>= 1024px): 2-Column As-Sunnah Emerald + Nature Card     */}
      {/* ========================================================================= */}
      <main className="hidden lg:flex w-full max-w-5xl my-auto items-center justify-center py-2 relative z-10">
        <div className="w-full bg-white rounded-[32px] shadow-2xl shadow-emerald-950/15 border border-emerald-100/80 overflow-hidden flex flex-row items-stretch min-h-[600px] assdi-enter-up assdi-delay-0">
          
          {/* LEFT HALF: As-Sunnah Institutional Emerald Branding Panel (No Campus Image) */}
          <div className="w-[48%] relative min-h-[600px] bg-gradient-to-br from-[#0A4D2B] via-[#13884D] to-[#0D6E3F] p-8 flex flex-col justify-between overflow-hidden text-white">
            {/* Subtle Geometric Light Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-emerald-300/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-24 -right-20 w-72 h-72 rounded-full bg-teal-300/10 blur-2xl"
            />

            {/* Translucent Botanical Leaf Silhouettes (Top-Right & Bottom-Left) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 220"
              fill="none"
              className="pointer-events-none select-none absolute top-0 right-0 w-52 h-48 z-0 assdi-leaf-sway-alt origin-top-right"
            >
              <path
                d="M246,-14 C196,2 156,36 144,84 C188,74 224,40 246,-14 Z"
                fill="#FFFFFF"
                fillOpacity="0.09"
              />
              <path
                d="M204,-18 C150,-4 108,30 92,74 C136,66 178,34 204,-18 Z"
                fill="#A7F3D0"
                fillOpacity="0.11"
              />
              <path
                d="M248,32 C202,48 168,84 156,126 C198,116 232,80 248,32 Z"
                fill="#FFFFFF"
                fillOpacity="0.07"
              />
              <path
                d="M238,-8 C200,24 168,56 148,82 M200,-12 C160,16 122,46 96,72"
                stroke="#FFFFFF"
                strokeOpacity="0.14"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 220 200"
              fill="none"
              className="pointer-events-none select-none absolute bottom-0 left-0 w-44 h-40 z-0 assdi-leaf-sway origin-bottom-left"
            >
              <path
                d="M-14,210 C32,188 64,154 74,108 C32,118 2,154 -14,210 Z"
                fill="#FFFFFF"
                fillOpacity="0.08"
              />
              <path
                d="M28,214 C76,196 112,162 124,118 C82,126 48,162 28,214 Z"
                fill="#A7F3D0"
                fillOpacity="0.09"
              />
              <path
                d="M-8,204 C24,174 54,142 72,112"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            {/* Top/Center Brand Lockup */}
            <div className="relative z-10 flex flex-col items-center text-center pt-2 assdi-enter-up assdi-delay-70">
              <div className="bg-white/95 ring-4 ring-white/15 rounded-2xl p-3.5 shadow-xl shadow-emerald-950/20 inline-flex items-center justify-center mb-3.5 backdrop-blur-xs">
                <img
                  src="/assdi-logo.png"
                  alt="As-Sunnah Logo"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight leading-tight">
                ASSDI <span className="text-emerald-200">EduManage</span>
              </h2>
              <p className="text-xs font-semibold text-emerald-100/95 mt-1">
                {isEn
                  ? 'Learning & Course Management System'
                  : 'লার্নিং অ্যান্ড কোর্স ম্যানেজমেন্ট সিস্টেম'}
              </p>
              <div className="flex items-center justify-center space-x-2.5 mt-2">
                <span className="w-8 h-[1px] bg-white/35" />
                <span className="text-[11px] font-semibold text-emerald-100/90 tracking-wider italic">
                  Learn • Progress • Excel
                </span>
                <span className="w-8 h-[1px] bg-white/35" />
              </div>
            </div>

            {/* Concise Institutional Academic LMS Summary Pills */}
            <div className="relative z-10 space-y-2.5 my-5 assdi-enter-up assdi-delay-140">
              <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 backdrop-blur-xs flex items-center space-x-3 transition-colors duration-200 hover:bg-white/15">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-emerald-100 shrink-0">
                  <QrCode className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-tight">
                    {isEn ? 'Smart QR Attendance' : 'স্মার্ট কিউআর হাজিরা'}
                  </p>
                  <p className="text-[11px] text-emerald-100/80 leading-snug mt-0.5">
                    {isEn
                      ? 'Instant class check-ins and live roll tracking'
                      : 'তাৎক্ষণিক ক্লাস উপস্থিতি ও রিয়েল-টাইম ট্র্যাকিং'}
                  </p>
                </div>
              </div>

              <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 backdrop-blur-xs flex items-center space-x-3 transition-colors duration-200 hover:bg-white/15">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-emerald-100 shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-tight">
                    {isEn ? 'Daily Comprehension Feedback' : 'দৈনিক পাঠ বোধগম্যতা'}
                  </p>
                  <p className="text-[11px] text-emerald-100/80 leading-snug mt-0.5">
                    {isEn
                      ? 'Structured daily lesson clarity & learner reviews'
                      : 'প্রতিদিনের পাঠ মূল্যায়ন ও শিক্ষার্থী মতামত'}
                  </p>
                </div>
              </div>

              <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 backdrop-blur-xs flex items-center space-x-3 transition-colors duration-200 hover:bg-white/15">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-emerald-100 shrink-0">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white leading-tight">
                    {isEn ? 'Real-Time Academic Analytics' : 'রিয়েল-টাইম একাডেমিক বিশ্লেষণ'}
                  </p>
                  <p className="text-[11px] text-emerald-100/80 leading-snug mt-0.5">
                    {isEn
                      ? 'Unified progress insights across batches & roles'
                      : 'ব্যাচ ও ভূমিকায় সমন্বিত অগ্রগতির পূর্ণাঙ্গ চিত্র'}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Full Unbroken Institutional Quote */}
            <div className="relative z-10 bg-black/15 border border-white/15 rounded-2xl px-5 py-4 backdrop-blur-xs text-center assdi-enter-up assdi-delay-210">
              <p className="text-sm font-semibold text-white/95 leading-relaxed">
                {isEn
                  ? '“ Seek knowledge, build yourself, contribute to a better society! ”'
                  : '“ জ্ঞান অর্জন করুন, নিজেকে গড়ে তুলুন, উন্নত সমাজ গঠনে ভূমিকা রাখুন! ”'}
              </p>
            </div>
          </div>

          {/* RIGHT HALF: White Login Card with Cohesive Botanical Accent & Blended Watermark */}
          <div className="w-[52%] bg-white p-7 lg:p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Blended As-Sunnah Logo Watermark Inside Right Card */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0 overflow-hidden"
            >
              <div className="translate-y-2">
                <img
                  src="/assdi-logo.png"
                  alt=""
                  className="w-[360px] h-auto object-contain opacity-[0.14] mix-blend-multiply assdi-watermark-mask-card assdi-watermark-drift"
                  style={{ animationDelay: '-2.5s' }}
                />
              </div>
            </div>

            {/* Translucent Botanical Green SVG Leaf Accent (Matching Mobile #05 Theme) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 190"
              fill="none"
              className="pointer-events-none select-none absolute top-0 right-0 w-40 h-36 z-0 assdi-leaf-sway-alt origin-top-right"
            >
              <path
                d="M226,-12 C182,2 146,32 136,74 C174,66 206,36 226,-12 Z"
                fill="#22C55E"
                fillOpacity="0.28"
              />
              <path
                d="M190,-16 C142,-6 102,24 88,64 C128,58 166,28 190,-16 Z"
                fill="#86EFAC"
                fillOpacity="0.42"
              />
              <path
                d="M230,24 C188,36 154,68 144,106 C182,98 214,66 230,24 Z"
                fill="#13884D"
                fillOpacity="0.20"
              />
              <path
                d="M148,-12 C110,4 78,34 68,70 C104,62 132,32 148,-12 Z"
                fill="#BBF7D0"
                fillOpacity="0.48"
              />
              <path
                d="M220,-8 C186,20 156,48 138,72 M186,-10 C150,14 114,40 90,62"
                stroke="#13884D"
                strokeOpacity="0.20"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10">
              {/* Card Header */}
              <div className="relative z-20 mb-5 pt-1 assdi-enter-up assdi-delay-140">
                <h1 className="text-3xl font-extrabold text-[#0D2A4A] tracking-tight">
                  {isEn ? 'Welcome Back!' : 'স্বাগতম!'}
                </h1>
                <p className="mt-1 text-sm text-slate-500 font-medium">
                  {isEn
                    ? 'Login to your ASSDI EduManage account'
                    : 'আপনার ASSDI EduManage অ্যাকাউন্টে লগইন করুন'}
                </p>
              </div>

              {/* Error Alert */}
              {error && (
                <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span className="font-medium">{error}</span>
                </div>
              )}

              {/* Form Controls */}
              <form onSubmit={handleSubmit} className="space-y-3.5 relative z-20">
                {/* User ID Input */}
                <div className="assdi-enter-up assdi-delay-210">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#13884D]/70 transition-colors duration-200 group-focus-within:text-[#13884D]">
                      <User className="h-5 w-5" />
                    </div>
                    <input
                      type="text"
                      required
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                      placeholder={isEn ? 'Student ID / Employee ID / Phone' : 'শিক্ষার্থী আইডি / ইউজারনেম / ফোন'}
                      className="block w-full rounded-2xl border border-slate-200/90 bg-white/70 backdrop-blur-[2px] py-3 pl-11 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#13884D] focus:bg-white/90 focus:ring-2 focus:ring-[#13884D]/20 shadow-xs focus:shadow-md focus:shadow-[#13884D]/10 outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="assdi-enter-up assdi-delay-210">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#13884D]/70 transition-colors duration-200 group-focus-within:text-[#13884D]">
                      <Lock className="h-5 w-5" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={isEn ? 'Password' : 'পাসওয়ার্ড'}
                      className="block w-full rounded-2xl border border-slate-200/90 bg-white/70 backdrop-blur-[2px] py-3 pl-11 pr-11 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#13884D] focus:bg-white/90 focus:ring-2 focus:ring-[#13884D]/20 shadow-xs focus:shadow-md focus:shadow-[#13884D]/10 outline-none transition-all duration-200"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-[#13884D] transition-colors duration-200"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password Row */}
                <div className="flex items-center justify-between text-sm pt-0.5 assdi-enter-up assdi-delay-210">
                  <label className="flex items-center space-x-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 text-[#13884D] rounded-md border-slate-300 focus:ring-[#13884D] accent-[#13884D]"
                    />
                    <span className="text-slate-600 font-medium">
                      {isEn ? 'Remember Me' : 'আমাকে মনে রাখুন'}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      alert(
                        isEn
                          ? 'Please contact the ASSDI admin office for password recovery.'
                          : 'পাসওয়ার্ড পুনরুদ্ধারের জন্য ইনস্টিটিউট অফিসের অ্যাডমিনের সঙ্গে যোগাযোগ করুন।'
                      )
                    }
                    className="text-[#13884D] hover:text-[#0D6E3F] hover:underline font-semibold transition-colors"
                  >
                    {isEn ? 'Forgot Password?' : 'পাসওয়ার্ড ভুলে গেছেন?'}
                  </button>
                </div>

                {/* Primary Emerald Login Button */}
                <div className="assdi-enter-up assdi-delay-280">
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative overflow-hidden w-full flex justify-center items-center py-3.5 px-6 rounded-2xl shadow-lg shadow-emerald-700/20 hover:shadow-xl hover:shadow-[#13884D]/30 text-base font-bold text-white bg-gradient-to-r from-[#189856] to-[#13884D] hover:from-[#13884D] hover:to-[#0E6C3D] hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#13884D] transition-all duration-200 disabled:opacity-50 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
                    />
                    <LogIn className="w-5 h-5 mr-2 shrink-0 relative z-10 transition-transform duration-200 group-hover:translate-x-0.5" />
                    <span className="relative z-10">
                      {loading ? (isEn ? 'Verifying...' : 'যাচাই করা হচ্ছে...') : (isEn ? 'Login' : 'লগইন করুন')}
                    </span>
                  </button>
                </div>
              </form>

              {/* Or Divider */}
              <div className="relative my-4 assdi-enter-up assdi-delay-280">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white/75 backdrop-blur-xs rounded-full px-3 text-slate-400 font-semibold lowercase">
                    {isEn ? 'or' : 'অথবা'}
                  </span>
                </div>
              </div>

              {/* Quick Login (Development Mode) Box - 5 Roles in a Balanced Grid */}
              <div className="bg-[#F0FDF4]/70 backdrop-blur-[2px] border border-[#DCFCE7] rounded-2xl p-3 relative z-20 assdi-enter-up assdi-delay-280">
                <div className="flex items-center space-x-1.5 mb-2">
                  <Zap className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                  <h2 className="text-xs font-bold text-slate-800">
                    {isEn ? 'Quick Login (Development Mode)' : 'দ্রুত লগইন (ডেভেলপমেন্ট মোড)'}
                  </h2>
                </div>

                {/* 5 Roles in a Balanced Grid */}
                <div className="grid grid-cols-5 gap-1.5">
                  {/* 1. Student */}
                  <button
                    type="button"
                    onClick={() => handleQuickRole('student')}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                      selectedRole === 'student'
                        ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-[#13884D]/15 ring-1 ring-[#13884D]'
                        : 'bg-white/75 hover:bg-white/90 border-emerald-100/90 text-slate-700 ring-1 ring-transparent hover:ring-emerald-200'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 mb-1">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-bold block leading-tight truncate w-full">
                      {isEn ? 'Student' : 'শিক্ষার্থী'}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">S-1001</span>
                  </button>

                  {/* 2. Teacher */}
                  <button
                    type="button"
                    onClick={() => handleQuickRole('teacher')}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                      selectedRole === 'teacher'
                        ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-[#13884D]/15 ring-1 ring-[#13884D]'
                        : 'bg-white/75 hover:bg-white/90 border-emerald-100/90 text-slate-700 ring-1 ring-transparent hover:ring-emerald-200'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 mb-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-bold block leading-tight truncate w-full">
                      {isEn ? 'Teacher' : 'শিক্ষক'}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">T-101</span>
                  </button>

                  {/* 3. Coordinator */}
                  <button
                    type="button"
                    onClick={() => handleQuickRole('coordinator')}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                      selectedRole === 'coordinator'
                        ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-[#13884D]/15 ring-1 ring-[#13884D]'
                        : 'bg-white/75 hover:bg-white/90 border-emerald-100/90 text-slate-700 ring-1 ring-transparent hover:ring-emerald-200'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 mb-1">
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-bold block leading-tight truncate w-full">
                      {isEn ? 'Coordinator' : 'সমন্বয়ক'}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">C-501</span>
                  </button>

                  {/* 4. Observer */}
                  <button
                    type="button"
                    onClick={() => handleQuickRole('observer')}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                      selectedRole === 'observer'
                        ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-[#13884D]/15 ring-1 ring-[#13884D]'
                        : 'bg-white/75 hover:bg-white/90 border-emerald-100/90 text-slate-700 ring-1 ring-transparent hover:ring-emerald-200'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 mb-1">
                      <Eye className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-bold block leading-tight truncate w-full">
                      {isEn ? 'Observer' : 'পর্যবেক্ষক'}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">OBS</span>
                  </button>

                  {/* 5. Admin */}
                  <button
                    type="button"
                    onClick={() => handleQuickRole('admin')}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                      selectedRole === 'admin'
                        ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-[#13884D]/15 ring-1 ring-[#13884D]'
                        : 'bg-white/75 hover:bg-white/90 border-emerald-100/90 text-slate-700 ring-1 ring-transparent hover:ring-emerald-200'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 mb-1">
                      <Shield className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-bold block leading-tight truncate w-full">
                      {isEn ? 'Admin' : 'অ্যাডমিন'}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">admin</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Security Trust Badge */}
            <div className="mt-4 flex items-center justify-center space-x-2 text-xs font-semibold text-slate-600 relative z-20 assdi-enter-up assdi-delay-280">
              <ShieldCheck className="w-4 h-4 text-[#13884D]" />
              <span>
                {isEn ? 'Secure & Trusted by As-Sunnah' : 'আস-সুন্নাহ দ্বারা সুরক্ষিত ও বিশ্বস্ত'}
              </span>
            </div>
          </div>

        </div>
      </main>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< 1024px): #05 Nature-Inspired Airy Botanical Experience   */}
      {/* ========================================================================= */}
      <main className="flex lg:hidden w-full max-w-md my-auto flex-col items-center py-1 relative z-10">
        <div className="w-full bg-[#FAFCFB] rounded-[28px] sm:rounded-[32px] shadow-xl shadow-emerald-950/10 border border-emerald-100/80 overflow-hidden relative assdi-enter-up assdi-delay-0">
          {/* Blended As-Sunnah Logo Watermark Inside Mobile Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0 overflow-hidden"
          >
            <div className="translate-y-2">
              <img
                src="/assdi-logo.png"
                alt=""
                className="w-72 sm:w-80 h-auto object-contain opacity-[0.14] mix-blend-multiply assdi-watermark-mask-card assdi-watermark-drift"
                style={{ animationDelay: '-4s' }}
              />
            </div>
          </div>

          {/* Botanical Corner Leaves: Top-Left Delicate Translucent Sprig */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 180"
            fill="none"
            className="pointer-events-none select-none absolute top-0 left-0 w-40 h-36 z-0 assdi-leaf-sway origin-top-left"
          >
            <path
              d="M-12,-10 C22,4 48,28 56,64 C26,56 2,34 -12,-10 Z"
              fill="#86EFAC"
              fillOpacity="0.45"
            />
            <path
              d="M-6,18 C34,26 68,52 80,88 C44,82 14,58 -6,18 Z"
              fill="#4ADE80"
              fillOpacity="0.28"
            />
            <path
              d="M18,-14 C56,-2 88,20 100,52 C68,46 38,24 18,-14 Z"
              fill="#A7F3D0"
              fillOpacity="0.55"
            />
            <path
              d="M-14,54 C14,66 36,92 42,124 C16,114 -4,90 -14,54 Z"
              fill="#6EE7B7"
              fillOpacity="0.32"
            />
            <path
              d="M-8,-6 C16,18 42,46 56,64 M-2,22 C28,44 58,68 78,86"
              stroke="#13884D"
              strokeOpacity="0.16"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Botanical Corner Leaves: Top-Right Layered Foliage */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 190"
            fill="none"
            className="pointer-events-none select-none absolute top-0 right-0 w-44 h-40 z-0 assdi-leaf-sway-alt origin-top-right"
          >
            <path
              d="M226,-12 C182,2 146,32 136,74 C174,66 206,36 226,-12 Z"
              fill="#22C55E"
              fillOpacity="0.34"
            />
            <path
              d="M190,-16 C142,-6 102,24 88,64 C128,58 166,28 190,-16 Z"
              fill="#86EFAC"
              fillOpacity="0.48"
            />
            <path
              d="M230,24 C188,36 154,68 144,106 C182,98 214,66 230,24 Z"
              fill="#13884D"
              fillOpacity="0.24"
            />
            <path
              d="M148,-12 C110,4 78,34 68,70 C104,62 132,32 148,-12 Z"
              fill="#BBF7D0"
              fillOpacity="0.55"
            />
            <path
              d="M224,78 C196,92 178,118 176,148 C200,136 218,110 224,78 Z"
              fill="#4ADE80"
              fillOpacity="0.32"
            />
            <path
              d="M220,-8 C186,20 156,48 138,72 M186,-10 C150,14 114,40 90,62 M224,30 C194,54 166,80 146,104"
              stroke="#13884D"
              strokeOpacity="0.22"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>

          {/* Botanical Edge Accent: Delicate Mid-Right Leaf Sprig */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 120"
            fill="none"
            className="pointer-events-none select-none absolute top-28 right-0 w-14 h-24 z-0 assdi-leaf-sway origin-right"
          >
            <path
              d="M84,14 C56,22 36,44 30,72 C56,66 76,44 84,14 Z"
              fill="#4ADE80"
              fillOpacity="0.26"
            />
            <path
              d="M86,52 C64,62 50,82 48,104 C68,96 80,78 86,52 Z"
              fill="#86EFAC"
              fillOpacity="0.36"
            />
          </svg>

          {/* Top-Right Language Toggle Inside Card */}
          <div className="relative z-20 flex items-center justify-end px-4 pt-3.5">
            <LanguageToggle
              onChange={setLang}
              className="bg-white/90 backdrop-blur-xs border-emerald-200/80 shadow-xs"
            />
          </div>

          {/* Mobile Card Body */}
          <div className="px-5 sm:px-6 pt-1 pb-5 relative z-10">
            {/* Centered Brand Logo & Identity (Seamless Radial Glow, No Square Box) */}
            <div className="flex flex-col items-center text-center mb-3.5 assdi-enter-up assdi-delay-70">
              <div className="relative inline-flex items-center justify-center mb-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_25%,rgba(167,243,208,0.22)_62%,transparent_75%)]"
                />
                <img
                  src="/assdi-logo.png"
                  alt="As-Sunnah Logo"
                  className="relative z-10 h-12 w-auto object-contain drop-shadow-xs"
                />
              </div>
              <div className="text-base font-black text-[#0D2A4A] tracking-tight leading-tight">
                ASSDI <span className="text-[#13884D]">EduManage</span>
              </div>
              <p className="text-[11px] font-semibold text-slate-500 mt-0.5 leading-snug">
                {isEn
                  ? 'As-Sunnah Skill Development Institute'
                  : 'আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট'}
              </p>
              <div className="flex items-center justify-center space-x-2 mt-1">
                <span className="w-6 h-[1px] bg-[#13884D]/35" />
                <span className="text-[10px] font-semibold text-[#13884D] tracking-wide italic">
                  Learn • Progress • Excel
                </span>
                <span className="w-6 h-[1px] bg-[#13884D]/35" />
              </div>
            </div>

            {/* Centered Emerald Greeting (Matching #05 Hierarchy) */}
            <div className="text-center mb-4 assdi-enter-up assdi-delay-140">
              <h1 className="text-2xl font-extrabold text-[#13884D] tracking-tight">
                {isEn ? 'Welcome!' : 'স্বাগতম!'}
              </h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {isEn
                  ? 'Sign in to your ASSDI EduManage account'
                  : 'আপনার ASSDI EduManage অ্যাকাউন্টে লগইন করুন'}
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="mb-3 p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* User ID Field */}
              <div className="relative group assdi-enter-up assdi-delay-210">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#13884D]/70 transition-colors duration-200 group-focus-within:text-[#13884D]">
                  <User className="h-4.5 w-4.5" />
                </div>
                <input
                  type="text"
                  required
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder={isEn ? 'Student ID / Employee ID / Phone' : 'শিক্ষার্থী আইডি / ইউজারনেম / ফোন'}
                  className="block w-full rounded-xl border border-emerald-100/90 bg-white/70 backdrop-blur-[2px] py-3 pl-10 pr-3.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#13884D] focus:bg-white/90 focus:ring-2 focus:ring-[#13884D]/15 shadow-xs shadow-emerald-950/5 focus:shadow-md focus:shadow-[#13884D]/10 outline-none transition-all duration-200"
                />
              </div>

              {/* Password Field */}
              <div className="relative group assdi-enter-up assdi-delay-210">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#13884D]/70 transition-colors duration-200 group-focus-within:text-[#13884D]">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isEn ? 'Password' : 'পাসওয়ার্ড'}
                  className="block w-full rounded-xl border border-emerald-100/90 bg-white/70 backdrop-blur-[2px] py-3 pl-10 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#13884D] focus:bg-white/90 focus:ring-2 focus:ring-[#13884D]/15 shadow-xs shadow-emerald-950/5 focus:shadow-md focus:shadow-[#13884D]/10 outline-none transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-[#13884D] transition-colors duration-200"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {/* Remember Me & Forgot Password Row */}
              <div className="flex items-center justify-between text-xs pt-0.5 assdi-enter-up assdi-delay-210">
                <label className="flex items-center space-x-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-[#13884D] rounded border-emerald-200 focus:ring-[#13884D] accent-[#13884D]"
                  />
                  <span className="text-slate-600 font-medium">
                    {isEn ? 'Remember Me' : 'আমাকে মনে রাখুন'}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() =>
                    alert(
                      isEn
                        ? 'Please contact the ASSDI admin office for password recovery.'
                        : 'পাসওয়ার্ড পুনরুদ্ধারের জন্য ইনস্টিটিউট অফিসের অ্যাডমিনের সঙ্গে যোগাযোগ করুন।'
                    )
                  }
                  className="text-[#13884D] hover:text-[#0D6E3F] hover:underline font-semibold transition-colors"
                >
                  {isEn ? 'Forgot Password?' : 'পাসওয়ার্ড ভুলে গেছেন?'}
                </button>
              </div>

              {/* Primary Emerald Login CTA */}
              <div className="assdi-enter-up assdi-delay-280">
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative overflow-hidden w-full flex justify-center items-center py-3 px-4 rounded-xl shadow-lg shadow-[#13884D]/25 hover:shadow-xl hover:shadow-[#13884D]/30 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#189856] to-[#13884D] hover:from-[#13884D] hover:to-[#0E6C3D] hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#13884D] transition-all duration-200 disabled:opacity-50 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
                  />
                  <LogIn className="w-4 h-4 mr-2 shrink-0 relative z-10 transition-transform duration-200 group-hover:translate-x-0.5" />
                  <span className="relative z-10">
                    {loading ? (isEn ? 'Verifying...' : 'যাচাই করা হচ্ছে...') : (isEn ? 'Login' : 'লগইন করুন')}
                  </span>
                </button>
              </div>
            </form>

            {/* Minimal Divider */}
            <div className="relative my-3.5 assdi-enter-up assdi-delay-280">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-emerald-100/90" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[#FAFCFB]/80 backdrop-blur-xs rounded-full px-3 text-slate-400 font-medium lowercase">
                  {isEn ? 'or' : 'অথবা'}
                </span>
              </div>
            </div>

            {/* Nature-Inspired Quick Login: 5 Site Roles */}
            <div className="bg-[#F0FDF4]/70 backdrop-blur-[2px] border border-[#DCFCE7] rounded-2xl p-2.5 assdi-enter-up assdi-delay-280">
              <div className="flex items-center justify-center space-x-1.5 mb-2">
                <Zap className="w-3.5 h-3.5 text-[#13884D] fill-[#13884D]" />
                <h2 className="text-[11px] font-bold text-slate-700">
                  {isEn ? 'Quick Login (Development Mode)' : 'দ্রুত লগইন (ডেভেলপমেন্ট মোড)'}
                </h2>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {/* 1. Student */}
                <button
                  type="button"
                  onClick={() => handleQuickRole('student')}
                  className={`flex flex-col items-center justify-center py-2 px-0.5 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                    selectedRole === 'student'
                      ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-emerald-950/10 ring-1 ring-[#13884D]'
                      : 'bg-white/75 hover:bg-white/90 border-emerald-100/80 text-slate-700 shadow-2xs shadow-emerald-950/5 ring-1 ring-transparent hover:ring-emerald-200'
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-[#ECFDF3] flex items-center justify-center text-[#13884D] shrink-0 mb-1">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9.5px] sm:text-[10px] font-bold block leading-tight whitespace-nowrap">
                    {isEn ? 'Student' : 'শিক্ষার্থী'}
                  </span>
                  <span className="text-[8px] text-slate-400 font-mono mt-0.5">S-1001</span>
                </button>

                {/* 2. Teacher */}
                <button
                  type="button"
                  onClick={() => handleQuickRole('teacher')}
                  className={`flex flex-col items-center justify-center py-2 px-0.5 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                    selectedRole === 'teacher'
                      ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-emerald-950/10 ring-1 ring-[#13884D]'
                      : 'bg-white/75 hover:bg-white/90 border-emerald-100/80 text-slate-700 shadow-2xs shadow-emerald-950/5 ring-1 ring-transparent hover:ring-emerald-200'
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-[#ECFDF3] flex items-center justify-center text-[#13884D] shrink-0 mb-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9.5px] sm:text-[10px] font-bold block leading-tight whitespace-nowrap">
                    {isEn ? 'Teacher' : 'শিক্ষক'}
                  </span>
                  <span className="text-[8px] text-slate-400 font-mono mt-0.5">T-101</span>
                </button>

                {/* 3. Coordinator */}
                <button
                  type="button"
                  onClick={() => handleQuickRole('coordinator')}
                  className={`flex flex-col items-center justify-center py-2 px-0.5 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                    selectedRole === 'coordinator'
                      ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-emerald-950/10 ring-1 ring-[#13884D]'
                      : 'bg-white/75 hover:bg-white/90 border-emerald-100/80 text-slate-700 shadow-2xs shadow-emerald-950/5 ring-1 ring-transparent hover:ring-emerald-200'
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-[#ECFDF3] flex items-center justify-center text-[#13884D] shrink-0 mb-1">
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9.5px] sm:text-[10px] font-bold block leading-tight whitespace-nowrap">
                    {isEn ? 'Coord' : 'সমন্বয়ক'}
                  </span>
                  <span className="text-[8px] text-slate-400 font-mono mt-0.5">C-501</span>
                </button>

                {/* 4. Observer */}
                <button
                  type="button"
                  onClick={() => handleQuickRole('observer')}
                  className={`flex flex-col items-center justify-center py-2 px-0.5 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                    selectedRole === 'observer'
                      ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-emerald-950/10 ring-1 ring-[#13884D]'
                      : 'bg-white/75 hover:bg-white/90 border-emerald-100/80 text-slate-700 shadow-2xs shadow-emerald-950/5 ring-1 ring-transparent hover:ring-emerald-200'
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-[#ECFDF3] flex items-center justify-center text-[#13884D] shrink-0 mb-1">
                    <Eye className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9.5px] sm:text-[10px] font-bold block leading-tight whitespace-nowrap">
                    {isEn ? 'Obs' : 'পর্যবেক্ষক'}
                  </span>
                  <span className="text-[8px] text-slate-400 font-mono mt-0.5">OBS</span>
                </button>

                {/* 5. Admin */}
                <button
                  type="button"
                  onClick={() => handleQuickRole('admin')}
                  className={`flex flex-col items-center justify-center py-2 px-0.5 rounded-xl border text-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                    selectedRole === 'admin'
                      ? 'bg-white/90 border-[#13884D] text-[#13884D] shadow-sm shadow-emerald-950/10 ring-1 ring-[#13884D]'
                      : 'bg-white/75 hover:bg-white/90 border-emerald-100/80 text-slate-700 shadow-2xs shadow-emerald-950/5 ring-1 ring-transparent hover:ring-emerald-200'
                  }`}
                >
                  <div className="w-6 h-6 rounded-lg bg-[#ECFDF3] flex items-center justify-center text-[#13884D] shrink-0 mb-1">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9.5px] sm:text-[10px] font-bold block leading-tight whitespace-nowrap">
                    {isEn ? 'Admin' : 'অ্যাডমিন'}
                  </span>
                  <span className="text-[8px] text-slate-400 font-mono mt-0.5">admin</span>
                </button>
              </div>
            </div>

            {/* Mobile Security Trust Badge */}
            <div className="mt-3.5 flex items-center justify-center space-x-1.5 text-xs font-semibold text-slate-600 assdi-enter-up assdi-delay-280">
              <ShieldCheck className="w-4 h-4 text-[#13884D]" />
              <span>
                {isEn ? 'Secure & Trusted by As-Sunnah' : 'আস-সুন্নাহ দ্বারা সুরক্ষিত ও বিশ্বস্ত'}
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Attribution */}
      <footer className="w-full text-center py-2 text-[10px] sm:text-xs text-slate-500 font-medium relative z-10">
        <p>
          © {isEn ? new Date().getFullYear() : toBnDigits(new Date().getFullYear())} ASSDI EduManage |{' '}
          {isEn ? 'As-Sunnah Skill Development Institute' : 'আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট'}
        </p>
      </footer>
    </div>
  );
}
