# Feature Specification: Unified Sidebar, As-Sunnah Logo Branding & Universal Logout Standardization

```yaml
feature: unified_sidebar_branding_logout_standardization
status: in_progress
version: 1.0.0
owner: Hermes Agent (SpecDevCore SDD)
scope: All 5 Dashboards (Admin, Coordinator, Teacher, Student, Observer)
goals:
  - Unify sidebar background to institutional deep emerald (#08331E) across all 5 dashboards.
  - Standardize As-Sunnah official logo (/assdi-logo.png) with true vibrant colors (no brightness-0 invert) in frosted glass container.
  - Standardize ASSDI EduManage emblem (/images/edumanage-emblem-transparent.png) with role-specific console subtitle.
  - Standardize bottom user profile card and prominent [Logout / লগআউট] button in every sidebar and top header.
  - Standardize mosque silhouette watermark with 'Learn • Progress • Excel' footer across all sidebars.
```

## 1. Problem Statement & Audit Findings
- **Coordinator Dashboard (`/coordinator/dashboard`)**: Missing `/assdi-logo.png` and EduManage emblem; had a generic `BookOpen` icon.
- **Teacher Dashboard (`/teacher/dashboard`)**: Sidebar was white (`bg-white`), breaking visual cohesion with the other dashboards; missing official As-Sunnah logo header in sidebar; inverted white logo in header; missing Logout button in desktop sidebar.
- **Student Dashboard (`/student/dashboard`)**: As-Sunnah logo had `brightness-0 invert`, rendering it flat monochrome white instead of authentic green; EduManage box showed student avatar instead of the official emblem; missing prominent Logout button in desktop sidebar.
- **Admin Dashboard (`/admin/dashboard`)**: Had good top branding, but lacked bottom profile and prominent Logout button in desktop sidebar.
- **Observer Dashboard (`/observer/dashboard`)**: Had good top branding and header logout, but lacked bottom sidebar user profile and logout button.

## 2. Universal Design Standard (Master Specification)

### 2.1 Sidebar Brand Header
```tsx
<div className="flex flex-col items-center text-center px-4 pt-5 pb-3 shrink-0">
  <div className="w-11 h-11 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center p-1.5 bg-white/10 backdrop-blur-xs mb-2 border border-emerald-600/30 shadow-xs">
    <img src="/assdi-logo.png" alt="As-Sunnah" className="w-full h-full object-contain filter brightness-110" />
  </div>
  <div className="text-[11px] lg:text-xs font-black tracking-wider text-emerald-300 uppercase leading-none">
    AS-SUNNAH
  </div>
  <div className="text-[8px] lg:text-[10px] font-bold tracking-widest text-emerald-400/80 uppercase mt-1 leading-none">
    SKILL DEVELOPMENT INSTITUTE
  </div>

  {/* Sub-Brand Box: ASSDI EduManage / Role Console */}
  <div className="mt-3.5 w-full flex items-center justify-center space-x-2 pt-2.5 border-t border-emerald-800/60">
    <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-md bg-emerald-700/40 flex items-center justify-center p-0.5 border border-emerald-500/30 shrink-0">
      <img src="/images/edumanage-emblem-transparent.png" alt="Emblem" className="w-full h-full object-contain" />
    </div>
    <div className="text-left min-w-0">
      <h2 className="font-extrabold text-[12px] lg:text-sm text-white leading-tight tracking-tight">
        ASSDI EduManage
      </h2>
      <p className="text-[8.5px] lg:text-xs text-emerald-300/70 font-medium truncate">
        {/* Role Console Name */}
      </p>
    </div>
  </div>
</div>
```

### 2.2 Sidebar Bottom Profile & Logout Button
```tsx
<div className="p-3.5 border-t border-emerald-900/60 space-y-2 bg-gradient-to-t from-emerald-950/90 to-transparent shrink-0">
  {/* User Profile Pill */}
  <div className="bg-emerald-950/60 border border-emerald-800/40 rounded-xl p-2.5 flex items-center justify-between">
    <div className="flex items-center space-x-2.5 min-w-0">
      <div className="w-8 h-8 rounded-full bg-[#13884D] border border-emerald-500/50 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-2xs">
        {/* User initials or avatar */}
      </div>
      <div className="min-w-0">
        <div className="text-xs lg:text-[13px] font-bold text-white truncate">{userName}</div>
        <div className="text-[10px] lg:text-[11px] text-emerald-300/80 truncate">{userRole}</div>
      </div>
    </div>
  </div>

  {/* Prominent Red-Accent Logout Button */}
  <button
    onClick={handleLogout}
    className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-xl text-xs lg:text-sm font-semibold text-rose-200 hover:text-white hover:bg-rose-900/40 border border-rose-800/30 transition cursor-pointer"
  >
    <LogOut className="w-4 h-4 text-rose-400" />
    <span>{isEn ? 'Logout' : 'লগআউট'}</span>
  </button>

  {/* Mosque Watermark Silhouette Footer */}
  <div className="relative pt-2 text-center overflow-hidden">
    <div className="text-[10px] lg:text-xs font-bold text-emerald-300/90 uppercase tracking-widest">
      {isEn ? 'As-Sunnah Foundation' : 'আস-সুন্নাহ ফাউন্ডেশন'}
    </div>
    <div className="text-[9px] lg:text-[10px] text-emerald-200/60 font-serif italic mt-0.5">
      Learn • Progress • Excel
    </div>
  </div>
</div>
```

## 3. Tasks Breakdown
- [ ] [TASK-UNIFY-01] Coordinator Dashboard: Update sidebar header with As-Sunnah logo and EduManage emblem; refine bottom profile and logout.
- [ ] [TASK-UNIFY-02] Teacher Dashboard: Transform desktop sidebar from white to deep emerald `#08331E`; add unified logo and EduManage header; add bottom profile and prominent logout button; fix header logo so it's not inverted white.
- [ ] [TASK-UNIFY-03] Student Dashboard: Remove `brightness-0 invert` on logo; replace student photo in sub-brand box with official EduManage emblem; add bottom profile and logout button in desktop sidebar.
- [ ] [TASK-UNIFY-04] Admin Dashboard: Add bottom user profile card and prominent logout button in desktop sidebar.
- [ ] [TASK-UNIFY-05] Observer Dashboard: Add bottom user profile card and prominent logout button in desktop sidebar.
- [ ] [TASK-UNIFY-06] Run TypeScript typecheck (`tsc --noEmit`) and Next.js production build (`next build`).
- [ ] [TASK-UNIFY-07] Verify with browser subagent across all dashboards.
