# Unslop Sidebar & Universal Mobile Responsiveness Overhaul Across All 5 Dashboards

## 1. Specification & Context
- **Feature**: Elimination of AI-slop decorative wave arches, sidebar cleanup, and elimination of mobile card squishing across all dashboards.
- **Scope**:
  - `Observer Dashboard` (`/observer/dashboard`)
  - `Coordinator Dashboard` (`/coordinator/dashboard`)
  - `Admin Dashboard` (`/admin/dashboard`)
  - `Teacher Dashboard` (`/teacher/dashboard`)
  - `Student Dashboard` (`/student/dashboard`)
- **Execution Engine**: Hermes Agent (SpecDevCore SDD) adhering strictly to `/unslop` guidelines.

## 2. Issues Addressed
1. **Sidebar Wave Arch AI-Slop**:
   - The decorative green wave graphic (`/images/sidebar_waves_2x.png`) previously placed at the bottom of the left sidebar and mobile drawers rose up in the center like an arch / turn ("মাঝ বরাবর একটা টার্নের মতো উঠছে, আখের মতো উঠছে"), creating an unbranded, childish/AI-generated appearance.
2. **Mobile View Card Slivers & Text Clipping (Observer Dashboard)**:
   - When viewing `/observer/dashboard` in mobile mode, the 4 executive monitoring cards (`Help Request Queue`, `Repeated Absence`, `Students Requiring Attention`, `Teacher Follow-up`) were bound to an unconditional `lg:grid-cols-4` class. Inside a 420px mobile viewport, each card was compressed into an unreadable ~30px vertical sliver with overlapping and truncated text.
   - The 5-column teacher performance table caused container overflow and horizontal scrollbar intrusion on mobile screens.

## 3. Systematic Architecture & Implementation
1. **Sidebar Unslopping & Decorative Wave Eradication**:
   - Completely removed `sidebar_waves_2x.png` and placeholder text dashes (`- - -`) from both desktop sidebars and mobile drawers across all 5 dashboards.
   - Replaced with a quiet, dignified institutional footer containing the user profile card, crisp white logout button with clear red text/icon, and calm uppercase `As-Sunnah Foundation` / `আস-সুন্নাহ ফাউন্ডেশন` typography.
2. **Responsive Grid & Adaptive Content Stream (Observer Dashboard)**:
   - Updated the 4 monitoring cards grid to conditionally render as `grid-cols-1` when `viewMode === 'mobile'`:
     `${viewMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`
   - Replaced the wide 5-column HTML table with a responsive **Mobile Touch Card Stream** (`viewMode === 'mobile'`) displaying instructor name, ID, assigned batches, attendance badge, progress badge, and audit view action.
   - Updated all sub-tab grids (`Assigned Batches`, `Teacher Monitoring`, `Attendance Analytics`, `Reports`, `At-Risk Students`, `Preferences`) to dynamically evaluate `viewMode === 'mobile'`.
3. **Cross-Portal Mobile Parity**:
   - Verified that `Coordinator`, `Admin`, `Teacher`, and `Student` dashboards all enforce full responsive stacking without horizontal clipping or multi-column crushing on mobile devices.

## 4. Verification & Quality Gates
- **Typecheck**: `pnpm --filter web exec tsc --noEmit` passed with 0 errors.
- **Production Build**: `pnpm --filter web run build` compiled 16/16 routes cleanly.
- **Server**: Serving live on port 3002.
- **Visuals**: Verified live via browser subagent across desktop and mobile simulator modes.
