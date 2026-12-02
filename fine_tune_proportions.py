with open('apps/web/src/app/admin/dashboard/page.tsx', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Header height from h-16 to h-12 sm:h-14
text = text.replace('header className="h-16 bg-white border-b', 'header className="h-12 sm:h-14 bg-white border-b')

# 2. Body padding and spacing from p-4 sm:p-6 lg:p-7 space-y-4 sm:space-y-5 to p-3 sm:p-5 lg:p-5 space-y-3 sm:space-y-3.5
text = text.replace('main className={`p-4 sm:p-6 lg:p-7 space-y-4 sm:space-y-5', 'main className={`p-3 sm:p-4 lg:p-5 space-y-2.5 sm:space-y-3')

# 3. KPI cards: make more compact
old_kpi_1 = '''                  {/* Card 1: Total Students */}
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
                  </div>'''

# Replace all 8 KPI cards with compact pixel-perfect versions
new_kpi_block = '''                  {/* Card 1: Total Students */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 sm:p-3 shadow-2xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-md bg-[#13884D] flex items-center justify-center text-white shrink-0">
                          <Users className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">Total Students</span>
                      </div>
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight pl-8">
                      —
                    </div>
                  </div>

                  {/* Card 2: Active Batches */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 sm:p-3 shadow-2xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-md bg-[#0B2545] flex items-center justify-center text-white shrink-0">
                          <Layers className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">Active Batches</span>
                      </div>
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight pl-8">
                      —
                    </div>
                  </div>

                  {/* Card 3: Total Teachers */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 sm:p-3 shadow-2xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-md bg-[#13884D] flex items-center justify-center text-white shrink-0">
                          <GraduationCap className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">Total Teachers</span>
                      </div>
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight pl-8">
                      —
                    </div>
                  </div>

                  {/* Card 4: Today's Classes */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 sm:p-3 shadow-2xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-md bg-[#0B2545] flex items-center justify-center text-white shrink-0">
                          <Calendar className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">Today's Classes</span>
                      </div>
                      <TrendingUp className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight pl-8">
                      —
                    </div>
                  </div>

                  {/* Card 5: Overall Attendance */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 sm:p-3 shadow-2xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-md bg-[#0B2545] flex items-center justify-center text-white shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">Overall Attendance</span>
                      </div>
                      <TrendingUp className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight pl-8">
                      —
                    </div>
                  </div>

                  {/* Card 6: Overall Learning Progress */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 sm:p-3 shadow-2xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-md bg-[#13884D] flex items-center justify-center text-white shrink-0">
                          <TrendingUp className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">Overall Learning Progress</span>
                      </div>
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight pl-8">
                      —
                    </div>
                  </div>

                  {/* Card 7: Total Help Requests */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 sm:p-3 shadow-2xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-md bg-[#0B2545] flex items-center justify-center text-white shrink-0">
                          <HelpCircle className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">Total Help Requests</span>
                      </div>
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight pl-8">
                      —
                    </div>
                  </div>

                  {/* Card 8: Pending Help Requests */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-2.5 sm:p-3 shadow-2xs hover:border-emerald-500/50 transition">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-md bg-[#13884D] flex items-center justify-center text-white shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 truncate">Pending Help Requests</span>
                      </div>
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </div>
                    <div className="text-lg sm:text-xl font-black text-slate-900 tracking-tight pl-8">
                      —
                    </div>
                  </div>'''

# Replace from Card 1 Total Students down to Card 8
import re
kpi_pattern = r'\{\/\* Card 1: Total Students \*\/[\s\S]*?\{\/\* Card 8: Pending Help Requests \*\/[\s\S]*?<\/div>\s*<\/div>'
text = re.sub(kpi_pattern, new_kpi_block, text)

# 4. Chart height in Mid Section: from h-48 sm:h-56 to h-32 sm:h-36
text = text.replace('relative h-48 sm:h-56 w-full flex items-center', 'relative h-32 sm:h-36 w-full flex items-center')

# 5. Quick Actions buttons: make more compact
text = text.replace('className="w-8 h-8 rounded-full bg-emerald-50 text-[#13884D] flex items-center justify-center mb-1.5',
                    'className="w-7 h-7 rounded-full bg-emerald-50 text-[#13884D] flex items-center justify-center mb-1')
text = text.replace('className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5',
                    'className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-1')
text = text.replace('span className="text-xs font-semibold text-slate-800 leading-tight"',
                    'span className="text-[11px] font-semibold text-slate-800 leading-tight"')

# 6. Make Floating View Mode Switcher subtle (opacity-40 hover:opacity-100)
text = text.replace('className="fixed bottom-4 right-4 z-50 bg-slate-900/90 text-white px-3 py-1.5 rounded-full shadow-lg border border-slate-700/80 flex items-center space-x-2 text-xs"',
                    'className="fixed bottom-3 right-3 z-50 bg-slate-900/70 hover:bg-slate-900 text-white px-2.5 py-1 rounded-full shadow-lg border border-slate-700/80 flex items-center space-x-1.5 text-[11px] opacity-40 hover:opacity-100 transition"')

with open('apps/web/src/app/admin/dashboard/page.tsx', 'w', encoding='utf-8') as f:
    f.write(text)

print('Proportions successfully fine-tuned!')
