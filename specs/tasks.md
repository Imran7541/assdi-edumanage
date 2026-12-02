# Implementation Tasks (2-4 Hour Super Agent Plan)

- [x] **Task 0: Project Initiation & Proposal Formulation**
  - [x] Analyze 19-page client requisition PDF.
  - [x] Synthesize 29-page technical blueprint.
  - [x] Formulate updated 2-4 hour Super Agent Proposal in `docs/PROPOSAL.md`.
  - [x] Initialize SDD project directory structure.

- [x] **Task 1: Monorepo Foundation & Data Layer (Target: 45 Mins)**
  - [x] Initialize pnpm monorepo structure (`apps/web`, `apps/api`, `packages/contracts`).
  - [x] Define PostgreSQL schema in `prisma/schema.prisma` with 16+ core entities.
  - [x] Seed database with initial roles, admin user, SBMC course, and sample batch.
  - [x] Define shared contracts in `@assdi/contracts` (Feedback, QR Attendance, Help Requests, Roles).

- [x] **Task 2: NestJS Modular Backend API & Auth (Target: 60 Mins)**
  - [x] Auth Module with JWT & RBAC guards (`SUPER_ADMIN`, `COORDINATOR`, `TEACHER`, `STUDENT`, `OBSERVER`).
  - [x] Attendance Module with time-bound signed QR token challenge & verification.
  - [x] Learning Feedback Module with 1-5 rating & automated Help Request lifecycle.
  - [x] Academic & Admin CRUD endpoints with Excel/CSV import parser.
  - [x] Coordinator-to-Teacher follow-up queue model & endpoints.

- [x] **Task 3: Next.js Universal PWA & Dashboards (Target: 75 Mins)**
  - [x] Mobile-first Student Portal (QR scanner, 10-15s feedback form, progress graph).
  - [x] Teacher Dashboard (live QR code generator, attendance table, help request triage).
  - [x] Coordinator & Admin Console (course metrics, at-risk flags, batch management).

- [x] **Task 4: Async Reporting Worker & Final Verification (Target: 60 Mins)**
  - [x] Redis + BullMQ worker for async PDF & Excel report exports.
  - [x] End-to-end integration testing and security boundary validation.
  - [x] Docker compose configuration & staging deployment readiness.

- [x] **Task 5: Production PWA Engine & Offline Experience (specs/pwa_tasks.md)**
  - [x] Task 5.1: Web App Manifest & Official High-Res Icons (192px, 512px, Apple Touch Icon).
  - [x] Task 5.2: Production Service Worker (`public/sw.js`) with Cache-First fonts & Network-First navigation.
  - [x] Task 5.3: PWA Registration & Mobile Install Banner (`pwa-install-banner.tsx`).
  - [x] Task 5.4: Branded Offline Fallback Screen (`/offline`).
  - [x] Task 5.5: Offline Queue Sync & Native Haptic Feedback (`offline-queue.ts`).
  - [x] Task 5.6: Build, Service Worker validation & Browser Evidence.

- [x] **Task 6: Typography Overhaul, Official As-Sunnah Fonts & Universal BN/EN Toggle (specs/typography_bilingual_spec.md)**
  - [x] Task 6.1: Font Engine Setup (`Tiro Bangla`, `Fraunces`, `Noto Sans Bengali`, `Inter`) in `layout.tsx`, `globals.css` and `tailwind.config.js`.
  - [x] Task 6.2: Global Readability & Base Font Size Enhancement (15px base, crisp line-height, text sharpness).
  - [x] Task 6.3: Enhanced `LanguageToggle` Component (`BN | EN` pill design with smooth active transition and accessible contrast).
  - [x] Task 6.4: Universal Bilingual Integration across All Portals (Student, Teacher, Coordinator, Admin, Login, Offline).
  - [x] Task 6.5: Button Visual Modernization across all portals (higher contrast, modern shadows, rounded-xl, clear icons).
  - [x] Task 6.6: Build, TypeScript Validation & Live Browser Preview Evidence.

- [x] **Task 7: Mobile-First Responsive Layout & Dynamic Navigation Engine**
  - [x] Task 7.1: Desktop sidebar hidden on screens < `lg` (`hidden lg:flex`), liberating 100% full width for mobile viewports.
  - [x] Task 7.2: Responsive Header: hamburger menu button (`Menu`), truncated non-overlapping title, search bar hidden on narrow screens.
  - [x] Task 7.3: Mobile Slide-Over Drawer: animated slide-in menu with As-Sunnah brand header, close (`X`) button, and full tab navigation.
  - [x] Task 7.4: Fixed Mobile Bottom Navigation Bar (`হোম`, `ক্লাস`, `হাজিরা`, `ফিডব্যাক`, `মেন্যু`) with safe padding (`pb-24 lg:pb-8`).
  - [x] Task 7.5: Unified responsive mobile architecture across Student, Teacher, and Admin dashboards.
  - [x] Task 7.6: Production build compilation & browser subagent mobile viewport (390x844) verification.


