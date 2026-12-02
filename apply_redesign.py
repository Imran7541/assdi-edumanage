import re

with open('apps/web/src/app/admin/dashboard/page.tsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Verify Lucide import
import_line_idx = -1
for i, l in enumerate(lines[:60]):
    if "} from 'lucide-react';" in l:
        import_line_idx = i
        break

if 'Zap,' not in "".join(lines[:60]):
    lines.insert(import_line_idx, "  Zap,\n")

# Re-read lines after insert
content = "".join(lines)

start_idx = -1
end_idx = -1
for i, l in enumerate(lines):
    if '{/* 0. SIMULATOR TOP BAR' in l:
        start_idx = i
    if '{/* TAB 2: STUDENTS' in l:
        end_idx = i
        break

print(f"start_idx: {start_idx}, end_idx: {end_idx}")

new_section = '''      {/* ======================================================== */}
      {/* 1. LEFT SIDEBAR (DARK INSTITUTIONAL EMERALD #08331e)     */}
      {/* ======================================================== */}
      {viewMode === 'desktop' && (
        <aside className="hidden lg:flex w-64 bg-[#08331e] text-white flex-col justify-between shrink-0 sticky top-0 h-screen select-none z-30 shadow-xl overflow-hidden border-r border-emerald-950">
          <div className="flex flex-col flex-1 min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-emerald-800">
            {/* Sidebar Header / Branding */}
            <div className="flex flex-col items-center text-center px-4 pt-5 pb-3 shrink-0">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center p-1 bg-white/10 backdrop-blur-xs mb-2 border border-emerald-600/30">
                <img src="/assdi-logo.png" alt="As-Sunnah" className="w-full h-full object-contain filter brightness-110" />
              </div>
              <div className="text-[11px] font-black tracking-wider text-emerald-300 uppercase leading-none">
                AS-SUNNAH
              </div>
              <div className="text-[8px] font-bold tracking-widest text-emerald-400/80 uppercase mt-1 leading-none">
                SKILL DEVELOPMENT INSTITUTE
              </div>

              <div className="mt-3.5 w-full flex items-center justify-center space-x-2 pt-2.5 border-t border-emerald-800/60">
                <div className="w-6 h-6 rounded-md bg-emerald-700/40 flex items-center justify-center p-0.5 border border-emerald-500/30 shrink-0">
                  <img src="/images/edumanage-emblem-transparent.png" alt="Emblem" className="w-full h-full object-contain" />
                </div>
                <div className="text-left min-w-0">
                  <h2 className="font-extrabold text-[13px] text-white leading-tight tracking-tight">
                    ASSDI EduManage
                  </h2>
                  <p className="text-[9px] text-emerald-300/70 font-medium truncate">
                    Learning &amp; Course Management System
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="px-3 py-2 space-y-1 text-xs">
              {[
                { id: 'System Overview', name: 'System Overview', icon: Home, hasSubmenu: false },
                { id: 'Users & Roles', name: 'Users & Roles', icon: Users, hasSubmenu: true },
                { id: 'Students', name: 'Students', icon: Users, hasSubmenu: false },
                { id: 'Teachers', name: 'Teachers', icon: GraduationCap, hasSubmenu: false },
                { id: 'Courses & Modules', name: 'Courses & Modules', icon: BookOpen, hasSubmenu: false },
                { id: 'Batches & Enrollments', name: 'Batches & Enrollments', icon: Layers, hasSubmenu: false },
                { id: 'Classes & Sessions', name: 'Classes & Sessions', icon: Calendar, hasSubmenu: false },
                { id: 'Attendance', name: 'Attendance', icon: CheckCircle2, hasSubmenu: false },
                { id: 'Learning Feedback', name: 'Learning Feedback', icon: MessageSquare, hasSubmenu: false },
                { id: 'Help Requests', name: 'Help Requests', icon: HelpCircle, hasSubmenu: false },
                { id: 'Reports & Analytics', name: 'Reports & Analytics', icon: BarChart2, hasSubmenu: false },
                { id: 'Announcements', name: 'Announcements', icon: Megaphone, hasSubmenu: false },
                { id: 'Audit Logs', name: 'Audit Logs', icon: ShieldCheck, hasSubmenu: false },
                { id: 'Settings', name: 'Settings', icon: Settings, hasSubmenu: false },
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
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition text-left text-xs cursor-pointer group ${
                      isCurrentActive
                        ? 'bg-[#13884D] text-white font-bold shadow-md shadow-emerald-950/40'
                        : 'text-emerald-100/75 hover:bg-emerald-900/60 hover:text-white font-medium'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      <Icon className={`w-4 h-4 shrink-0 transition ${isCurrentActive ? 'text-white' : 'text-emerald-300/70 group-hover:text-emerald-200'}`} />
                      <span className="truncate">{item.name}</span>
                    </div>
                    {item.hasSubmenu && (
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isCurrentActive ? 'text-white' : 'text-emerald-400/50'}`} />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer with Islamic Mosque Silhouette Watermark */}
          <div className="relative shrink-0 pt-3 pb-3 px-3 text-center border-t border-emerald-900/60 bg-gradient-to-t from-emerald-950/80 to-transparent">
            <div className="w-full flex justify-center mb-1 pointer-events-none opacity-25">
              <svg className="w-44 h-14 text-emerald-400" viewBox="0 0 200 60" fill="currentColor">
                <rect x="18" y="24" width="6" height="36" />
                <polygon points="18,24 21,12 24,24" />
                <rect x="20" y="8" width="2" height="4" />
                <rect x="176" y="24" width="6" height="36" />
                <polygon points="176,24 179,12 182,24" />
                <rect x="178" y="8" width="2" height="4" />
                <path d="M 38 60 L 38 38 C 38 30, 48 24, 56 24 C 64 24, 74 30, 74 38 L 74 60 Z" />
                <circle cx="56" cy="22" r="1.5" />
                <path d="M 126 60 L 126 38 C 126 30, 136 24, 144 24 C 152 24, 162 30, 162 38 L 162 60 Z" />
                <circle cx="144" cy="22" r="1.5" />
                <path d="M 72 60 L 72 32 C 72 20, 90 10, 100 6 C 110 10, 128 20, 128 32 L 128 60 Z" />
                <line x1="100" y1="6" x2="100" y2="1" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="100" cy="1" r="1" />
                <rect x="10" y="58" width="180" height="2" />
              </svg>
            </div>
            <div className="text-[11px] font-medium tracking-wide text-emerald-200/60">
              Learn • Progress • Excel
            </div>
          </div>
        </aside>
      )}

      {/* ======================================================== */}
      {/* MOBILE SLIDE-OVER DRAWER (DARK EMERALD THEME)           */}
      {/* ======================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <aside className="fixed inset-y-0 left-0 w-72 bg-[#08331e] text-white border-r border-emerald-950 flex flex-col justify-between shadow-2xl z-50 animate-in slide-in-from-left duration-200">
            <div className="p-4 space-y-4 flex-1 overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-800/60">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center p-1 border border-emerald-600/30">
                    <img src="/assdi-logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h2 className="font-bold text-xs text-white leading-tight">ASSDI EduManage</h2>
                    <p className="text-[10px] text-emerald-300/70 font-medium">Executive Console</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-emerald-300 hover:text-white rounded-lg hover:bg-emerald-900/50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1 text-xs">
                {[
                  { id: 'System Overview', name: 'System Overview', icon: Home },
                  { id: 'Users & Roles', name: 'Users & Roles', icon: Users },
                  { id: 'Students', name: 'Students', icon: Users },
                  { id: 'Teachers', name: 'Teachers', icon: GraduationCap },
                  { id: 'Courses & Modules', name: 'Courses & Modules', icon: BookOpen },
                  { id: 'Batches & Enrollments', name: 'Batches & Enrollments', icon: Layers },
                  { id: 'Classes & Sessions', name: 'Classes & Sessions', icon: Calendar },
                  { id: 'Attendance', name: 'Attendance', icon: CheckCircle2 },
                  { id: 'Learning Feedback', name: 'Learning Feedback', icon: MessageSquare },
                  { id: 'Help Requests', name: 'Help Requests', icon: HelpCircle },
                  { id: 'Reports & Analytics', name: 'Reports & Analytics', icon: BarChart2 },
                  { id: 'Announcements', name: 'Announcements', icon: Megaphone },
                  { id: 'Audit Logs', name: 'Audit Logs', icon: ShieldCheck },
                  { id: 'Settings', name: 'Settings', icon: Settings },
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
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition text-left text-xs ${
                        isCurrentActive
                          ? 'bg-[#13884D] text-white font-bold shadow-xs'
                          : 'text-emerald-100/75 hover:bg-emerald-900/60 hover:text-white font-medium'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className="w-4 h-4 shrink-0 text-white" />
                        <span>{item.name}</span>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-3 border-t border-emerald-900/60 text-center">
              <p className="text-[11px] text-emerald-200/60 font-medium">Learn • Progress • Excel</p>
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
          {/* Top Header */}
          <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shrink-0 w-full">
            <div className="flex items-center space-x-3 min-w-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition cursor-pointer shrink-0"
                title="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Search Bar (Centered Pill) */}
            <div className="flex-1 max-w-lg mx-3 sm:mx-6">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search students, courses, batches..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-50/90 border border-slate-200/90 rounded-full text-xs text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-[#13884D] focus:ring-2 focus:ring-emerald-500/10 outline-none transition shadow-2xs"
                />
              </div>
            </div>

            {/* Top Right Tools */}
            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              {/* Language Switcher Pill [ BN | EN ] */}
              <div className="flex items-center space-x-1 bg-slate-100 p-0.5 rounded-full border border-slate-200/70">
                <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 hidden sm:block" />
                <button
                  onClick={() => { setLang('bn'); localStorage.setItem('assdi_lang', 'bn'); }}
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    lang === 'bn' ? 'bg-[#13884D] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  BN
                </button>
                <button
                  onClick={() => { setLang('en'); localStorage.setItem('assdi_lang', 'en'); }}
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    lang === 'en' ? 'bg-[#13884D] text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Notification Bell with Red Badge 3 */}
              <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl relative transition cursor-pointer">
                <Bell className="w-4 h-4" />
                <span className="w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full absolute top-1 right-1 flex items-center justify-center ring-2 ring-white">
                  3
                </span>
              </button>

              {/* User Profile */}
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
                <div className="w-8 h-8 rounded-full bg-[#0D2A4A] text-white font-bold flex items-center justify-center text-xs shadow-2xs shrink-0 ring-2 ring-emerald-500/20">
                  A
                </div>
                <div className="hidden sm:block text-left">
                  <p className="font-bold text-slate-900 leading-tight text-xs">Admin</p>
                  <p className="text-[10px] text-slate-400 font-medium">Super Admin</p>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 transition cursor-pointer ml-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </header>

          {/* Dashboard Main Scrollable Body */}
          <main className={`p-4 sm:p-6 lg:p-7 space-y-4 sm:space-y-5 w-full flex-1 overflow-x-hidden max-w-full bg-[#F8FAFC] ${viewMode === 'mobile' ? 'pb-20' : 'pb-24 lg:pb-8'}`}>
            {/* ======================================================== */}
            {/* TAB 1: SYSTEM OVERVIEW                                   */}
            {/* ======================================================== */}
            {(activeMenu === 'Dashboard' || activeMenu === 'System Overview') && (
              <>
                {/* SUB-HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-1">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                      <Home className="w-3.5 h-3.5 text-slate-400" />
                      <span>&gt;</span>
                      <span className="text-slate-600 font-medium">Dashboard</span>
                    </div>

                    <div className="flex items-center space-x-2.5">
                      <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                        System Overview
                      </h1>
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#DCFCE7] text-[#15803D] border border-emerald-200/80 shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]"></span>
                        <span>Super Admin</span>
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 font-medium">
                      Welcome to ASSDI EduManage. Here's what's happening at your institute today.
                    </p>
                  </div>

                  {/* Date Selector */}
                  <div className="flex items-center space-x-2">
                    <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white border border-slate-200/90 rounded-xl text-xs font-semibold text-slate-700 shadow-2xs hover:border-slate-300 transition cursor-pointer">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>23 November 2026</span>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* ROW 1: 8 KPI METRIC CARDS (2x4 GRID) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {/* Card 1: Total Students */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#13884D] flex items-center justify-center text-white shrink-0 shadow-2xs">
                          <Users className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">Total Students</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      —
                    </div>
                  </div>

                  {/* Card 2: Active Batches */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#0B2545] flex items-center justify-center text-white shrink-0 shadow-2xs">
                          <Layers className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">Active Batches</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      —
                    </div>
                  </div>

                  {/* Card 3: Total Teachers */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#13884D] flex items-center justify-center text-white shrink-0 shadow-2xs">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">Total Teachers</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      —
                    </div>
                  </div>

                  {/* Card 4: Today's Classes */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#0B2545] flex items-center justify-center text-white shrink-0 shadow-2xs">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">Today's Classes</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-slate-300" />
                    </div>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      —
                    </div>
                  </div>

                  {/* Card 5: Overall Attendance */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#0B2545] flex items-center justify-center text-white shrink-0 shadow-2xs">
                          <Clock className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">Overall Attendance</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-slate-300" />
                    </div>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      —
                    </div>
                  </div>

                  {/* Card 6: Overall Learning Progress */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#13884D] flex items-center justify-center text-white shrink-0 shadow-2xs">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">Overall Learning Progress</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      —
                    </div>
                  </div>

                  {/* Card 7: Total Help Requests */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#0B2545] flex items-center justify-center text-white shrink-0 shadow-2xs">
                          <HelpCircle className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">Total Help Requests</span>
                      </div>
                    </div>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      —
                    </div>
                  </div>

                  {/* Card 8: Pending Help Requests */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#13884D] flex items-center justify-center text-white shrink-0 shadow-2xs">
                          <Clock className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">Pending Help Requests</span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="text-2xl font-black text-slate-900 tracking-tight">
                      —
                    </div>
                  </div>
                </div>

                {/* ROW 2: MID SECTION GRID (COURSE/BATCH PERFORMANCE + QUICK ACTIONS) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Left: Course / Batch Performance (col-span-8) */}
                  <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-xs flex flex-col justify-between">
                    <div>
                      {/* Header */}
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div className="flex items-center space-x-2">
                          <BarChart2 className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            Course / Batch Performance
                          </h2>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Reports')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-1 cursor-pointer"
                        >
                          <span>View Details</span>
                          <span>→</span>
                        </button>
                      </div>

                      {/* Filter row: 7 dropdowns */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-3 pb-4">
                        {[
                          { label: 'Course', value: 'All' },
                          { label: 'Batch', value: 'All' },
                          { label: 'Teacher', value: 'All' },
                          { label: 'Date Range', value: 'This Month' },
                          { label: 'Topic', value: 'All' },
                          { label: 'Attendance', value: 'All' },
                          { label: 'Help Request', value: 'All' },
                        ].map((filterItem, idx) => (
                          <div
                            key={idx}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-slate-50 border border-slate-200/80 rounded-lg text-[11px] text-slate-700 font-medium hover:bg-slate-100/70 transition cursor-pointer"
                          >
                            <span className="text-slate-500">{filterItem.label}:</span>
                            <span className="font-semibold text-slate-800">{filterItem.value}</span>
                            <ChevronDown className="w-3 h-3 text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Chart Area / Empty State */}
                    <div className="relative h-48 sm:h-56 w-full flex items-center justify-center border-t border-slate-100 pt-2">
                      {/* Y Axis labels */}
                      <div className="absolute left-0 inset-y-2 flex flex-col justify-between text-[10px] font-medium text-slate-400 select-none pr-2">
                        <span>100</span>
                        <span>80</span>
                        <span>60</span>
                        <span>40</span>
                        <span>20</span>
                        <span>0</span>
                      </div>

                      {/* Grid lines */}
                      <div className="w-full pl-7 flex flex-col justify-between h-full pointer-events-none">
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-dashed border-slate-100 h-0"></div>
                        <div className="w-full border-b border-slate-200 h-0"></div>
                      </div>

                      {/* Center Empty State */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pl-7 pointer-events-none">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-1.5 shadow-2xs">
                          <BarChart2 className="w-5 h-5 text-slate-400" />
                        </div>
                        <p className="font-bold text-xs sm:text-sm text-slate-800">
                          No data available yet
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Data will appear here once available from the system.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Quick Actions (col-span-4) */}
                  <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-xs flex flex-col">
                    {/* Header */}
                    <div className="flex items-center space-x-2 pb-3 mb-3 border-b border-slate-100">
                      <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <h2 className="font-bold text-sm text-slate-900">
                        Quick Actions
                      </h2>
                    </div>

                    {/* 6 Actions Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2.5 flex-1">
                      {/* 1. Add Student */}
                      <button
                        onClick={() => setActiveMenu('Students')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200/80 bg-white hover:border-emerald-500 hover:shadow-xs transition cursor-pointer group text-center"
                      >
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#13884D] flex items-center justify-center mb-1.5 group-hover:scale-110 transition">
                          <UserPlus className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800 leading-tight">
                          Add Student
                        </span>
                      </button>

                      {/* 2. Import CSV/XLSX */}
                      <button
                        onClick={() => showToast('Import CSV / XLSX ready')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200/80 bg-white hover:border-blue-500 hover:shadow-xs transition cursor-pointer group text-center"
                      >
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5 group-hover:scale-110 transition">
                          <UploadCloud className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800 leading-tight">
                          Import CSV/XLSX
                        </span>
                      </button>

                      {/* 3. Create Course */}
                      <button
                        onClick={() => setActiveMenu('Courses')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200/80 bg-white hover:border-emerald-500 hover:shadow-xs transition cursor-pointer group text-center"
                      >
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#13884D] flex items-center justify-center mb-1.5 group-hover:scale-110 transition">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800 leading-tight">
                          Create Course
                        </span>
                      </button>

                      {/* 4. Create Batch */}
                      <button
                        onClick={() => setActiveMenu('Batches')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200/80 bg-white hover:border-blue-500 hover:shadow-xs transition cursor-pointer group text-center"
                      >
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5 group-hover:scale-110 transition">
                          <Layers className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800 leading-tight">
                          Create Batch
                        </span>
                      </button>

                      {/* 5. Assign Teacher */}
                      <button
                        onClick={() => setActiveMenu('Teachers')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200/80 bg-white hover:border-emerald-500 hover:shadow-xs transition cursor-pointer group text-center"
                      >
                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#13884D] flex items-center justify-center mb-1.5 group-hover:scale-110 transition">
                          <UserCheck className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800 leading-tight">
                          Assign Teacher
                        </span>
                      </button>

                      {/* 6. Schedule Class */}
                      <button
                        onClick={() => setActiveMenu('Classes')}
                        className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200/80 bg-white hover:border-blue-500 hover:shadow-xs transition cursor-pointer group text-center"
                      >
                        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5 group-hover:scale-110 transition">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800 leading-tight">
                          Schedule Class
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* ROW 3: BOTTOM CONTENT GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Left: Course & Batch Overview + Today's Classes (col-span-7) */}
                  <div className="lg:col-span-7 space-y-4">
                    {/* Card 1: Course & Batch Overview */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                        <div className="flex items-center space-x-2">
                          <GraduationCap className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            Course &amp; Batch Overview
                          </h2>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Courses')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-1 cursor-pointer"
                        >
                          <span>View All</span>
                          <span>→</span>
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-500 font-semibold">
                              <th className="pb-2.5 font-semibold">Course</th>
                              <th className="pb-2.5 font-semibold">Batch</th>
                              <th className="pb-2.5 font-semibold">Assigned Teacher</th>
                              <th className="pb-2.5 font-semibold text-center">Students</th>
                              <th className="pb-2.5 font-semibold text-center">Attendance</th>
                              <th className="pb-2.5 font-semibold text-center">Learning Progress</th>
                              <th className="pb-2.5 font-semibold text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            <tr>
                              <td className="py-2.5 font-bold text-slate-900">SBMC</td>
                              <td className="py-2.5">
                                <span className="text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded text-[11px]">
                                  Initial Rollout
                                </span>
                              </td>
                              <td className="py-2.5 text-slate-400">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-right">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  Active
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className="py-2.5 font-bold text-slate-900">Creative, Office Application</td>
                              <td className="py-2.5">
                                <span className="text-purple-600 font-semibold bg-purple-50 px-2 py-0.5 rounded text-[11px]">
                                  Future Expansion
                                </span>
                              </td>
                              <td className="py-2.5 text-slate-400">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-right">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                  Planned
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className="py-2.5 font-bold text-slate-900">AI Automation</td>
                              <td className="py-2.5">
                                <span className="text-purple-600 font-semibold bg-purple-50 px-2 py-0.5 rounded text-[11px]">
                                  Future Expansion
                                </span>
                              </td>
                              <td className="py-2.5 text-slate-400">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-slate-400 text-center">—</td>
                              <td className="py-2.5 text-right">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                  Planned
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Card 2: Today's Classes */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            Today's Classes
                          </h2>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Classes')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-1 cursor-pointer"
                        >
                          <span>View All</span>
                          <span>→</span>
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs mb-3">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-500 font-semibold">
                              <th className="pb-2 font-semibold">Class</th>
                              <th className="pb-2 font-semibold">Topic</th>
                              <th className="pb-2 font-semibold">Teacher</th>
                              <th className="pb-2 font-semibold text-right">Time</th>
                            </tr>
                          </thead>
                        </table>
                      </div>

                      <div className="py-6 flex flex-col items-center justify-center text-center">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-1">
                          <Calendar className="w-4 h-4 text-slate-400" />
                        </div>
                        <p className="text-xs text-slate-400 font-medium">
                          No live class data
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Help Request Queue + Students Requiring Attention + Reports & Exports (col-span-5) */}
                  <div className="lg:col-span-5 space-y-4">
                    {/* 1. Help Request Queue */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                        <div className="flex items-center space-x-2">
                          <Headphones className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            Help Request Queue
                          </h2>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Help Requests')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-1 cursor-pointer"
                        >
                          <span>View All</span>
                          <span>→</span>
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex items-center space-x-3 p-2 rounded-lg bg-amber-50/50 border border-amber-100/80">
                          <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                            <Clock className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-xs text-slate-800">Pending</p>
                            <p className="text-[11px] text-slate-500 truncate">Awaiting response from teacher</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 p-2 rounded-lg bg-blue-50/50 border border-blue-100/80">
                          <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                            <Play className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-xs text-slate-800">In Progress</p>
                            <p className="text-[11px] text-slate-500 truncate">Being resolved</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 p-2 rounded-lg bg-emerald-50/50 border border-emerald-100/80">
                          <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-xs text-slate-800">Resolved</p>
                            <p className="text-[11px] text-slate-500 truncate">Completed</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 2. Students Requiring Attention */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            Students Requiring Attention
                          </h2>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Students')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-1 cursor-pointer"
                        >
                          <span>View All</span>
                          <span>→</span>
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex items-center space-x-3 p-2.5 rounded-lg bg-rose-50/60 border border-rose-100">
                          <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-xs text-slate-900">Repeated Absence</p>
                            <p className="text-[11px] text-slate-500 truncate">Students missing classes regularly</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 p-2.5 rounded-lg bg-amber-50/60 border border-amber-100">
                          <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                            <BarChart2 className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-xs text-slate-900">Low Learning Progress</p>
                            <p className="text-[11px] text-slate-500 truncate">Needs additional support</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3. Reports & Exports */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs">
                      <div className="flex items-center space-x-2 pb-3 mb-3 border-b border-slate-100">
                        <FileText className="w-4 h-4 text-[#13884D]" />
                        <h2 className="font-bold text-sm text-slate-900">
                          Reports &amp; Exports
                        </h2>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {[
                          'Daily Attendance',
                          'Daily Learning Progress',
                          'Weekly Progress',
                          'Monthly Performance',
                          'Batch Performance',
                          'Topic-wise Understanding',
                          'Teacher-wise Report',
                          'Help Requests Report',
                          'Repeated Absence Report',
                        ].map((rep, idx) => (
                          <button
                            key={idx}
                            onClick={() => showToast(`${rep} (PDF) ready to download`)}
                            className="flex items-start space-x-2 p-2 rounded-lg border border-slate-200/80 bg-white hover:border-emerald-500 hover:shadow-2xs transition text-left cursor-pointer group"
                          >
                            <FileText className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5 group-hover:scale-110 transition" />
                            <div className="min-w-0">
                              <p className="text-[11px] font-bold text-slate-800 leading-tight truncate">
                                {rep}
                              </p>
                              <p className="text-[9px] text-slate-400 font-medium">
                                (PDF / Excel)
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
'''

final_content = "".join(lines[:start_idx]) + new_section + "".join(lines[end_idx:])

# Also add floating viewmode switcher at bottom right if viewMode is desktop/mobile
toggle_pill = '''
      {/* Floating View Mode Switcher Pill */}
      <div className="fixed bottom-4 right-4 z-50 bg-slate-900/90 text-white px-3 py-1.5 rounded-full shadow-lg border border-slate-700/80 flex items-center space-x-2 text-xs">
        <span className="text-slate-400 text-[11px]">View:</span>
        <button
          onClick={() => setViewMode(viewMode === 'desktop' ? 'mobile' : 'desktop')}
          className="font-bold text-emerald-400 hover:text-emerald-300 transition flex items-center space-x-1 cursor-pointer"
        >
          {viewMode === 'desktop' ? <Smartphone className="w-3.5 h-3.5" /> : <Monitor className="w-3.5 h-3.5" />}
          <span>{viewMode === 'desktop' ? 'Switch to Mobile' : 'Switch to Desktop'}</span>
        </button>
      </div>
'''

if 'Floating View Mode Switcher Pill' not in final_content:
    final_content = final_content.replace('      {/* Phone Bottom Home Bar', toggle_pill + '\n      {/* Phone Bottom Home Bar')

with open('apps/web/src/app/admin/dashboard/page.tsx', 'w', encoding='utf-8') as f:
    f.write(final_content)

print("Replacement successfully applied!")
