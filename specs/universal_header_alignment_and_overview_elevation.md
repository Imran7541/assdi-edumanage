# Universal Header Baseline Alignment & Overview Hero Banner Elevation Across All 5 Dashboards

## 1. Specification & Context
- **Feature**: 5-Dashboard Header Alignment & Zero-Clutter Overview Elevation.
- **Scope**:
  - `Observer Dashboard` (`/observer/dashboard`)
  - `Coordinator Dashboard` (`/coordinator/dashboard`)
  - `Admin Dashboard` (`/admin/dashboard`)
  - `Teacher Dashboard` (`/teacher/dashboard`)
  - `Student Dashboard` (`/student/dashboard`)
- **Execution Engine**: Hermes Agent (SpecDevCore SDD).

## 2. Problem Statement
1. **Header Baseline Breakage**:
   - The top header (`h-14 sm:h-16`, `bg-white`, `border-b border-slate-200/80`) in the main workspace was not visually connected to the left sidebar's branding block. The sidebar previously housed a ~160px tall vertical logo stack, which caused the horizontal dividing baseline to end abruptly at the sidebar border, creating a visually disconnected, unpolished appearance.
2. **Redundant Title & Descriptive Blocks**:
   - Below the top header, several dashboards displayed redundant breadcrumbs, massive H1 titles (`কোর্স ওভারভিউ`, `সিস্টেম ওভারভিউ ও প্রশাসন`), and bulky multi-line paragraph descriptions (`আপনার নির্ধারিত কোর্সের ব্যাচ...`). These consumed valuable vertical space and pushed the personalized lush green Hero Welcome Banner and key metrics further down the viewport.

## 3. Technical Implementation
1. **Seamless Horizontal Header Baseline**:
   - Aligned the sidebar top branding block across all 5 dashboards to match the main workspace header with mathematical precision:
     - Height: `h-14 sm:h-16`
     - Background: Pure white `bg-white`
     - Border: `border-b border-slate-200/80`
     - Padding & Layout: `px-4 flex items-center space-x-3 shrink-0`
     - Branding: As-Sunnah official logo (`/assdi-logo.png`, `w-9 h-9 sm:w-10 sm:h-10 object-contain`) + `AS-SUNNAH SKILL DEVELOPMENT INSTITUTE` typography + `ASSDI EduManage`.
   - Result: An unbroken, continuous horizontal bar spanning 100% of the viewport width from `x=0` to `x=100%`.
2. **Hero Banner Elevation & Clutter Removal**:
   - Removed redundant breadcrumb trails, duplicate H1 headings, and bulky paragraph descriptions from the main Overview tab in `Observer`, `Coordinator`, and `Admin` dashboards (`Student` and `Teacher` were already streamlined).
   - In sub-tabs (e.g. `Batches`, `Teacher Monitoring`, `Attendance`), contextual breadcrumbs and titles dynamically reappear so navigation clarity is preserved.
   - The personalized Hero Welcome Banner (`স্বাগতম, ...!`) now sits immediately at the top of the Overview tab, providing maximum vertical screen space for KPI metric cards, performance charts, and live operational tables.

## 4. Verification & Testing
- **TypeScript**: `pnpm --filter web exec tsc --noEmit` passed with 0 errors.
- **Production Build**: `pnpm --filter web run build` compiled 16/16 routes statically with 0 errors.
- **Live Server**: Served via Next.js daemon on port 3002.
- **Visual Parity**: Verified across all 5 dashboards via browser subagent.
