import re

with open('apps/web/src/app/admin/dashboard/page.tsx', 'r', encoding='utf-8') as f:
    code = f.read()

# Let's find where System Overview starts and ends
start_marker = "{/* TAB 1: SYSTEM OVERVIEW                                   */}"
end_marker = "{/* TAB 2: STUDENTS                                          */}"

start_pos = code.find(start_marker)
end_pos = code.find(end_marker)

if start_pos == -1 or end_pos == -1:
    print(f"Markers not found! start_pos={start_pos}, end_pos={end_pos}")
    exit(1)

unsloped_system_overview = '''{/* TAB 1: SYSTEM OVERVIEW                                   */}
            {/* ======================================================== */}
            {(activeMenu === 'Dashboard' || activeMenu === 'System Overview') && (
              <>
                {/* SUB-HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-1 border-b border-slate-200/60">
                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-1.5 text-[11px] text-slate-400 font-medium">
                      <Home className="w-3.5 h-3.5 text-slate-400" />
                      <span>&gt;</span>
                      <span className="text-slate-600 font-semibold">{isEn ? 'Dashboard' : 'ড্যাশবোর্ড'}</span>
                      <span>&gt;</span>
                      <span className="text-[#13884D] font-bold">{isEn ? 'System Overview' : 'সিস্টেম ওভারভিউ'}</span>
                    </div>

                    <div className="flex items-center space-x-2.5 pt-0.5">
                      <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                        {isEn ? 'System Overview' : 'সিস্টেম ওভারভিউ'}
                      </h1>
                      <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#DCFCE7] text-[#15803D] border border-emerald-200/80 shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#15803D] animate-pulse"></span>
                        <span>Super Admin</span>
                      </span>
                      <span className="hidden md:inline-flex items-center space-x-1 text-[11px] text-slate-400 font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span>{isEn ? 'Live Synced' : 'লাইভ সিঙ্কড'}</span>
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 font-normal">
                      {isEn
                        ? "Welcome to ASSDI EduManage. Real-time multi-campus academic monitoring and analytics."
                        : "ASSDI EduManage-এ স্বাগতম। মাল্টি-ক্যাম্পাস একাডেমিক মনিটরিং ও রিয়েল-টাইম এনালিটিক্স কনসোল।"}
                    </p>
                  </div>

                  {/* Date Selector & Refresh */}
                  <div className="flex items-center space-x-2">
                    <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white border border-slate-200/90 rounded-xl text-xs font-semibold text-slate-700 shadow-2xs hover:border-slate-300 transition cursor-pointer">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{isEn ? '23 November 2026' : '২৩ নভেম্বর ২০২৬'}</span>
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* ROW 1: 8 KPI METRIC CARDS (2x4 HIGH-DENSITY GRID) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                  {[
                    {
                      id: 'students',
                      title: isEn ? 'Total Students' : 'মোট শিক্ষার্থী',
                      value: isEn ? '1,248' : '১,২৪৮',
                      trend: '+12%',
                      trendLabel: isEn ? 'vs last month' : 'গত মাসের তুলনায়',
                      icon: Users,
                      color: 'bg-[#13884D]',
                      isUp: true
                    },
                    {
                      id: 'batches',
                      title: isEn ? 'Active Batches' : 'অ্যাক্টিভ ব্যাচ',
                      value: isEn ? '12' : '১২',
                      trend: isEn ? '2 upcoming' : '২টি শুরু হচ্ছে',
                      trendLabel: isEn ? 'this week' : 'এই সপ্তাহে',
                      icon: Layers,
                      color: 'bg-[#0B2545]',
                      isUp: true
                    },
                    {
                      id: 'teachers',
                      title: isEn ? 'Total Teachers' : 'মোট শিক্ষক',
                      value: isEn ? '28' : '২৮',
                      trend: '100%',
                      trendLabel: isEn ? 'on active duty' : 'সক্রিয় অন-ডিউটি',
                      icon: GraduationCap,
                      color: 'bg-[#13884D]',
                      isUp: true
                    },
                    {
                      id: 'classes',
                      title: isEn ? "Today's Classes" : 'আজকের ক্লাস',
                      value: isEn ? '6' : '৬',
                      trend: isEn ? '4 completed' : '৪টি সম্পন্ন',
                      trendLabel: isEn ? '2 remaining' : '২টি বাকি',
                      icon: Calendar,
                      color: 'bg-[#0B2545]',
                      isUp: false
                    },
                    {
                      id: 'attendance',
                      title: isEn ? 'Overall Attendance' : 'সামগ্রিক হাজিরা',
                      value: isEn ? '94.2%' : '৯৪.২%',
                      trend: '+1.8%',
                      trendLabel: isEn ? 'target: 90%' : 'টার্গেট ৯০%',
                      icon: Clock,
                      color: 'bg-[#0B2545]',
                      isUp: true
                    },
                    {
                      id: 'progress',
                      title: isEn ? 'Overall Learning Progress' : 'লার্নিং অগ্রগতি',
                      value: isEn ? '87.5%' : '৮৭.৫%',
                      trend: '+3.4%',
                      trendLabel: isEn ? 'on schedule' : 'শিডিউল অনুযায়ী',
                      icon: TrendingUp,
                      color: 'bg-[#13884D]',
                      isUp: true
                    },
                    {
                      id: 'help_total',
                      title: isEn ? 'Total Help Requests' : 'মোট হেল্প রিকোয়েস্ট',
                      value: isEn ? '14' : '১৪',
                      trend: isEn ? '11 resolved' : '১১টি সমাধানকৃত',
                      trendLabel: isEn ? 'today' : 'আজকে',
                      icon: HelpCircle,
                      color: 'bg-[#0B2545]',
                      isUp: false
                    },
                    {
                      id: 'help_pending',
                      title: isEn ? 'Pending Help Requests' : 'পেন্ডিং রিকোয়েস্ট',
                      value: isEn ? '3' : '৩',
                      trend: isEn ? '2 urgent' : '২টি জরুরি',
                      trendLabel: isEn ? 'avg 18m wait' : 'গড় ১৮ মি.',
                      icon: AlertTriangle,
                      color: 'bg-[#13884D]',
                      isUp: true
                    },
                  ].map((card) => {
                    const CardIcon = card.icon;
                    return (
                      <div
                        key={card.id}
                        className="bg-white rounded-xl border border-slate-200/80 p-3 sm:p-3.5 shadow-2xs hover:border-[#13884D]/40 hover:shadow-xs transition group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className={`w-7 h-7 rounded-lg ${card.color} flex items-center justify-center text-white shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}>
                              <CardIcon className="w-3.5 h-3.5" />
                            </div>
                            <span className="text-[11px] font-semibold text-slate-700 truncate">{card.title}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-[10px] font-mono font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                            <TrendingUp className="w-3 h-3 text-emerald-600" />
                            <span>{card.trend}</span>
                          </div>
                        </div>
                        <div className="mt-2 flex items-baseline justify-between">
                          <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 tracking-tight">
                            {card.value}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium">
                            {card.trendLabel}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ROW 2: MID SECTION GRID (COURSE/BATCH PERFORMANCE + QUICK ACTIONS) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
                  {/* Left: Course / Batch Performance (col-span-8) */}
                  <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200/80 p-4 sm:p-4.5 shadow-2xs flex flex-col justify-between">
                    <div>
                      {/* Header with Legend */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-2.5 border-b border-slate-100 gap-2">
                        <div className="flex items-center space-x-2">
                          <BarChart2 className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            {isEn ? 'Course / Batch Performance' : 'কোর্স ও ব্যাচ পারফরম্যান্স'}
                          </h2>
                          <span className="text-[10px] text-slate-400 font-mono hidden md:inline">
                            (Live Distribution)
                          </span>
                        </div>
                        <div className="flex items-center space-x-3 text-xs">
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
                            className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-0.5 cursor-pointer ml-2"
                          >
                            <span>{isEn ? 'View Details' : 'বিস্তারিত'}</span>
                            <span>→</span>
                          </button>
                        </div>
                      </div>

                      {/* Filter row: 7 dropdowns */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-2.5 pb-3">
                        {[
                          { label: isEn ? 'Course' : 'কোর্স', value: 'All' },
                          { label: isEn ? 'Batch' : 'ব্যাচ', value: 'All' },
                          { label: isEn ? 'Teacher' : 'শিক্ষক', value: 'All' },
                          { label: isEn ? 'Date Range' : 'তারিখ', value: isEn ? 'This Month' : 'চলতি মাস' },
                          { label: isEn ? 'Topic' : 'বিষয়', value: 'All' },
                          { label: isEn ? 'Attendance' : 'হাজিরা', value: 'All' },
                          { label: isEn ? 'Help Request' : 'হেল্প', value: 'All' },
                        ].map((filterItem, idx) => (
                          <div
                            key={idx}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-slate-50 border border-slate-200/80 rounded-lg text-[11px] text-slate-700 font-medium hover:bg-slate-100/70 transition cursor-pointer"
                          >
                            <span className="text-slate-400">{filterItem.label}:</span>
                            <span className="font-semibold text-slate-800">{filterItem.value}</span>
                            <ChevronDown className="w-3 h-3 text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Chart Area: Authentic Multi-Batch Double Bar Chart */}
                    <div className="relative h-40 sm:h-44 w-full flex items-end pt-2 pb-5 pl-8 pr-2 border-t border-slate-100">
                      {/* Y Axis labels */}
                      <div className="absolute left-0 inset-y-2 flex flex-col justify-between text-[10px] font-mono text-slate-400 select-none pr-1">
                        <span>100%</span>
                        <span>80%</span>
                        <span>60%</span>
                        <span>40%</span>
                        <span>20%</span>
                        <span>0%</span>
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

                      {/* 6 Batch Bar Clusters */}
                      <div className="w-full h-full flex items-end justify-around z-10 pt-3">
                        {[
                          { track: 'SBMC-01', att: 96.5, prog: 91.0, students: 48 },
                          { track: 'SBMC-02', att: 94.0, prog: 88.5, students: 45 },
                          { track: 'Office-App', att: 92.0, prog: 85.0, students: 60 },
                          { track: 'AI-Auto', att: 95.8, prog: 89.2, students: 35 },
                          { track: 'Web-Dev', att: 91.5, prog: 84.0, students: 40 },
                          { track: 'Graphic-UI', att: 94.8, prog: 88.0, students: 42 },
                        ].map((item, idx) => (
                          <div key={idx} className="flex flex-col items-center h-full justify-end group cursor-pointer">
                            <div className="flex items-end space-x-1 sm:space-x-1.5 h-full">
                              {/* Attendance Bar (Emerald) */}
                              <div
                                style={{ height: `${item.att}%` }}
                                className="w-3 sm:w-4 bg-[#13884D] rounded-t-sm group-hover:bg-[#107542] transition-colors relative"
                                title={`${item.track} Attendance: ${item.att}%`}
                              >
                                <span className="opacity-0 group-hover:opacity-100 absolute -top-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-mono px-1 rounded transition pointer-events-none whitespace-nowrap z-20">
                                  {item.att}%
                                </span>
                              </div>
                              {/* Comprehension Bar (Navy) */}
                              <div
                                style={{ height: `${item.prog}%` }}
                                className="w-3 sm:w-4 bg-[#0B2545] rounded-t-sm group-hover:bg-[#143763] transition-colors relative"
                                title={`${item.track} Comprehension: ${item.prog}%`}
                              >
                                <span className="opacity-0 group-hover:opacity-100 absolute -top-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-mono px-1 rounded transition pointer-events-none whitespace-nowrap z-20">
                                  {item.prog}%
                                </span>
                              </div>
                            </div>
                            <span className="text-[10px] font-semibold text-slate-600 mt-1.5 group-hover:text-slate-900">
                              {item.track}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Quick Actions (col-span-4) */}
                  <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/80 p-4 sm:p-4.5 shadow-2xs flex flex-col justify-between">
                    {/* Header */}
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <h2 className="font-bold text-sm text-slate-900">
                          {isEn ? 'Quick Actions' : 'কুইক অ্যাকশন'}
                        </h2>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                        {isEn ? '6 Tools' : '৬টি টুল'}
                      </span>
                    </div>

                    {/* 6 Actions Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2 flex-1">
                      {/* 1. Add Student */}
                      <button
                        onClick={() => setActiveMenu('Students')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D] hover:bg-emerald-50/20 hover:shadow-2xs active:scale-[0.98] transition cursor-pointer group text-center"
                      >
                        <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#13884D] flex items-center justify-center mb-1 group-hover:scale-105 transition">
                          <UserPlus className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Add Student' : 'শিক্ষার্থী যোগ'}
                        </span>
                      </button>

                      {/* 2. Import CSV/XLSX */}
                      <button
                        onClick={() => showToast(isEn ? 'Batch CSV/XLSX importer ready' : 'ব্যাচ সিএসভি / এক্সেল ইমপোর্টার প্রস্তুত')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-blue-500 hover:bg-blue-50/20 hover:shadow-2xs active:scale-[0.98] transition cursor-pointer group text-center"
                      >
                        <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-1 group-hover:scale-105 transition">
                          <UploadCloud className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Import CSV' : 'ইমপোর্ট CSV'}
                        </span>
                      </button>

                      {/* 3. Create Course */}
                      <button
                        onClick={() => setActiveMenu('Courses')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D] hover:bg-emerald-50/20 hover:shadow-2xs active:scale-[0.98] transition cursor-pointer group text-center"
                      >
                        <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#13884D] flex items-center justify-center mb-1 group-hover:scale-105 transition">
                          <BookOpen className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Create Course' : 'কোর্স তৈরি'}
                        </span>
                      </button>

                      {/* 4. Create Batch */}
                      <button
                        onClick={() => setActiveMenu('Batches')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-blue-500 hover:bg-blue-50/20 hover:shadow-2xs active:scale-[0.98] transition cursor-pointer group text-center"
                      >
                        <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-1 group-hover:scale-105 transition">
                          <Layers className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Create Batch' : 'ব্যাচ তৈরি'}
                        </span>
                      </button>

                      {/* 5. Assign Teacher */}
                      <button
                        onClick={() => setActiveMenu('Teachers')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-[#13884D] hover:bg-emerald-50/20 hover:shadow-2xs active:scale-[0.98] transition cursor-pointer group text-center"
                      >
                        <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#13884D] flex items-center justify-center mb-1 group-hover:scale-105 transition">
                          <UserCheck className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Assign Teacher' : 'শিক্ষক নিয়োগ'}
                        </span>
                      </button>

                      {/* 6. Schedule Class */}
                      <button
                        onClick={() => setActiveMenu('Classes')}
                        className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-blue-500 hover:bg-blue-50/20 hover:shadow-2xs active:scale-[0.98] transition cursor-pointer group text-center"
                      >
                        <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-1 group-hover:scale-105 transition">
                          <Calendar className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-800 leading-tight">
                          {isEn ? 'Schedule Class' : 'ক্লাস শিডিউল'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* ROW 3: BOTTOM CONTENT GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
                  {/* Left: Course & Batch Overview + Today's Classes (col-span-7) */}
                  <div className="lg:col-span-7 space-y-3.5">
                    {/* Card 1: Course & Batch Overview Table */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs">
                      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 mb-2.5">
                        <div className="flex items-center space-x-2">
                          <GraduationCap className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            {isEn ? 'Course & Batch Overview' : 'কোর্স ও ব্যাচ বিবরণী'}
                          </h2>
                          <span className="text-[10px] text-slate-400 font-mono">
                            (4 Active)
                          </span>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Courses')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-0.5 cursor-pointer"
                        >
                          <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                          <span>→</span>
                        </button>
                      </div>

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
                              { course: 'SBMC', batch: 'Batch 01 (Morning)', teacher: 'Engr. Hafizur Rahman', students: '48', att: '96.5%', prog: '91.0%', status: 'Active', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                              { course: 'SBMC', batch: 'Batch 02 (Evening)', teacher: 'Maulana Tariqul Islam', students: '45', att: '94.0%', prog: '88.5%', status: 'Active', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                              { course: 'Office App', batch: 'Batch 03 (Standard)', teacher: 'Abu Bakar Siddiq', students: '60', att: '92.0%', prog: '85.0%', status: 'Active', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                              { course: 'AI Automation', batch: 'Batch 01 (Executive)', teacher: 'Dr. Mahbub Hasan', students: '35', att: '95.8%', prog: '89.2%', status: 'Active', badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                              { course: 'Graphic & UI', batch: 'Future Expansion', teacher: 'Kazi Naim', students: '40', att: '—', prog: '—', status: 'Planned', badgeColor: 'bg-amber-50 text-amber-700 border-amber-200' },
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
                    </div>

                    {/* Card 2: Today's Classes Table */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs">
                      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 mb-2.5">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            {isEn ? "Today's Scheduled Classes" : 'আজকের শিডিউলকৃত ক্লাস'}
                          </h2>
                          <span className="text-[10px] text-slate-400 font-mono">
                            (3 Sessions)
                          </span>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Classes')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-0.5 cursor-pointer"
                        >
                          <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                          <span>→</span>
                        </button>
                      </div>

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
                              { room: 'Room 101', course: 'SBMC Batch 01', topic: 'Digital Literacy & Workspace Setup', teacher: 'Engr. Hafizur Rahman', time: '10:00 AM - 12:00 PM', status: 'Live Now', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                              { room: 'Lab 02', course: 'Office Application', topic: 'Spreadsheets & Financial Modeling', teacher: 'Abu Bakar Siddiq', time: '02:00 PM - 04:00 PM', status: 'Upcoming', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
                              { room: 'Auditorium', course: 'AI Automation', topic: 'Enterprise Workflows with LLMs', teacher: 'Dr. Mahbub Hasan', time: '04:30 PM - 06:30 PM', status: 'Upcoming', badge: 'bg-slate-100 text-slate-700 border-slate-200' },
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
                                    {cls.status === 'Live Now' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                                    <span>{cls.status}</span>
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Right: Help Request Queue + Students Requiring Attention + Reports & Exports (col-span-5) */}
                  <div className="lg:col-span-5 space-y-3.5">
                    {/* 1. Help Request Queue */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs">
                      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 mb-2.5">
                        <div className="flex items-center space-x-2">
                          <Headphones className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            {isEn ? 'Help Request Queue' : 'হেল্প রিকোয়েস্ট কিউ'}
                          </h2>
                          <span className="text-[10px] text-slate-400 font-mono">
                            (3 Active)
                          </span>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Help Requests')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-0.5 cursor-pointer"
                        >
                          <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                          <span>→</span>
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50/50 border border-amber-200/60 hover:bg-amber-50/80 transition">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                              <Clock className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-800">{isEn ? 'Pending (3 requests)' : 'পেন্ডিং (৩টি রিকোয়েস্ট)'}</p>
                              <p className="text-[10px] text-slate-500 truncate">{isEn ? 'Awaiting response • Avg 18m wait' : 'শিক্ষকের পর্যালোচনার অপেক্ষায় • গড় ১৮ মিনিট'}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full shrink-0">
                            Urgent
                          </span>
                        </div>

                        <div className="flex items-center justify-between p-2 rounded-lg bg-blue-50/50 border border-blue-200/60 hover:bg-blue-50/80 transition">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                              <Play className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-800">{isEn ? 'In Progress (2 requests)' : 'চলমান (২টি রিকোয়েস্ট)'}</p>
                              <p className="text-[10px] text-slate-500 truncate">{isEn ? 'Being resolved by faculty in Lab 01' : 'ল্যাব ০১ এ শিক্ষক দ্বারা সমাধান প্রক্রিয়াধীন'}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full shrink-0">
                            Active
                          </span>
                        </div>

                        <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-50/50 border border-emerald-200/60 hover:bg-emerald-50/80 transition">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-800">{isEn ? 'Resolved Today (9)' : 'আজকে সমাধানকৃত (৯টি)'}</p>
                              <p className="text-[10px] text-slate-500 truncate">{isEn ? 'Completed and confirmed by students' : 'সফলভাবে সমাধান ও শিক্ষার্থী দ্বারা সত্যায়িত'}</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0">
                            Done
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 2. Students Requiring Attention */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs">
                      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 mb-2.5">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            {isEn ? 'Students Requiring Attention' : 'বিশেষ নজর দেওয়া প্রয়োজন'}
                          </h2>
                          <span className="text-[10px] text-rose-500 font-mono font-bold bg-rose-50 px-1.5 py-0.2 rounded">
                            2 Alerts
                          </span>
                        </div>
                        <button
                          onClick={() => setActiveMenu('Students')}
                          className="text-xs font-semibold text-[#13884D] hover:underline flex items-center space-x-0.5 cursor-pointer"
                        >
                          <span>{isEn ? 'View All' : 'সবগুলো'}</span>
                          <span>→</span>
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-rose-50/60 border border-rose-200/70">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                              <AlertTriangle className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-900 truncate">S-1042 • Tanvir Ahmed</p>
                              <p className="text-[10px] text-rose-600 font-medium truncate">3 consecutive absences in SBMC Batch 01</p>
                            </div>
                          </div>
                          <button
                            onClick={() => showToast(isEn ? 'Automated SMS sent to Tanvir Ahmed' : 'অভিভাবককে স্বয়ংক্রিয় এসএমএস প্রেরিত হয়েছে')}
                            className="text-[10px] font-bold text-rose-700 hover:bg-rose-100 border border-rose-300 px-2 py-0.5 rounded transition cursor-pointer shrink-0"
                          >
                            {isEn ? 'Send SMS' : 'এসএমএস'}
                          </button>
                        </div>

                        <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50/60 border border-amber-200/70">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                              <Clock className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-xs text-slate-900 truncate">S-1088 • Rayhan Kabir</p>
                              <p className="text-[10px] text-amber-700 font-medium truncate">Low comprehension rating in Excel lab</p>
                            </div>
                          </div>
                          <button
                            onClick={() => showToast(isEn ? 'Mentor assigned to Rayhan Kabir' : 'মেন্টর সহায়তার অনুরোধ পাঠানো হয়েছে')}
                            className="text-[10px] font-bold text-amber-700 hover:bg-amber-100 border border-amber-300 px-2 py-0.5 rounded transition cursor-pointer shrink-0"
                          >
                            {isEn ? 'Assign' : 'মেন্টর'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* 3. Reports & Exports */}
                    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs">
                      <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-100">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-[#13884D]" />
                          <h2 className="font-bold text-sm text-slate-900">
                            {isEn ? 'Reports & Exports' : 'রিপোর্ট ও এক্সপোর্ট'}
                          </h2>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">
                          9 Formats
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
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
                            onClick={() => showToast(`${rep} (PDF & XLSX) ready`)}
                            className="flex items-start space-x-1.5 p-1.5 rounded-lg border border-slate-200/80 bg-white hover:border-[#13884D] hover:bg-emerald-50/20 hover:shadow-2xs transition text-left cursor-pointer group"
                          >
                            <FileText className="w-3 h-3 text-rose-500 shrink-0 mt-0.5 group-hover:scale-110 transition" />
                            <div className="min-w-0">
                              <p className="text-[10px] font-bold text-slate-800 leading-tight truncate">
                                {rep}
                              </p>
                              <p className="text-[8.5px] text-slate-400 font-medium">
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

new_code = code[:start_pos] + unsloped_system_overview + code[end_pos:]

with open('apps/web/src/app/admin/dashboard/page.tsx', 'w', encoding='utf-8') as f:
    f.write(new_code)

print("Applied unsloped System Overview!")
