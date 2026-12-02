# Actionable Implementation Tasks: Universal Mobile PWA & Offline Engine

## Overview
This task checklist details the exact step-by-step implementation for transforming the ASSDI web platform into a production-grade, installable Progressive Web App (PWA) with offline resilience, branded install banners, service worker caching, and haptic feedback.

---

## Phase 1: PWA Assets, Icons & Web Manifest
- [x] **Task 1.1: Web App Manifest Configuration**
  - **File**: `apps/web/public/manifest.json`
  - Name: "আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট (ASSDI)" / "ASSDI LMS"
  - Theme color `#0B4D3C`, background color `#F3F7F5`
  - Display: "standalone", orientation: "portrait-primary", start_url: "/student/dashboard"
  - Icon mappings for 192x192, 512x512, and apple-touch-icon.
  
- [x] **Task 1.2: High-Resolution App Icon Generation**
  - **Files**: 
    - `apps/web/public/icon-192.png` (192x192 PNG)
    - `apps/web/public/icon-512.png` (512x512 PNG)
    - `apps/web/public/apple-touch-icon.png` (180x180 PNG)
    - `apps/web/public/favicon.ico` (48x48 ICO)
  - Generated crisp, pixel-perfect PNG icons derived from the official As-Sunnah logo with `#0B4D3C` rounded container styling.

- [x] **Task 1.3: HTML Head & Apple Web App Meta Tags**
  - **File**: `apps/web/src/app/layout.tsx`
  - Added `<meta name="apple-mobile-web-app-capable" content="yes" />`
  - Added `<meta name="apple-mobile-web-app-status-bar-style" content="default" />`
  - Added `<meta name="apple-mobile-web-app-title" content="ASSDI LMS" />`
  - Added `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`
  - Added `<link rel="manifest" href="/manifest.json" />`
  - Configured `viewport` with `themeColor: '#0B4D3C'`.

---

## Phase 2: Service Worker & Advanced Caching Engine
- [x] **Task 2.1: Production Service Worker Implementation**
  - **File**: `apps/web/public/sw.js`
  - Cache versioning: `assdi-pwa-cache-v1.1.0`.
  - Precaches offline fallback `/offline`, `/manifest.json`, and brand assets.
  - Multi-tier runtime caching:
    - **Cache-First**: Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) and static assets.
    - **Network-First with Offline Fallback**: HTML navigations gracefully fall back to cached `/offline` when disconnected.
    - **Network-Only**: Authenticated POST/PUT endpoints.
  - Immediate takeover with `skipWaiting()` and `clients.claim()`.

- [x] **Task 2.2: PWA Service Worker Client Registrar**
  - **File**: `apps/web/src/components/pwa-register.tsx`
  - Client component registered in `layout.tsx`.
  - Automatically registers `/sw.js` upon window load and logs update lifecycle.

---

## Phase 3: Mobile User Experience & Install Prompting
- [x] **Task 3.1: Branded PWA Mobile Install Banner**
  - **File**: `apps/web/src/components/pwa-install-banner.tsx`
  - Intercepts `beforeinstallprompt` event.
  - Displays elegant As-Sunnah floating install card with logo, title, PWA chip, and "Install / ইনস্টল" button.
  - Auto-suppressed in standalone mode or when dismissed within 3 days.

- [x] **Task 3.2: Offline Fallback Page**
  - **File**: `apps/web/src/app/offline/page.tsx`
  - Branded As-Sunnah offline screen with `WifiOff` icon, retry connection button, offline troubleshooting instructions, and bilingual toggle.

---

## Phase 4: Offline Resilience, Queue & Haptic Feedback
- [x] **Task 4.1: Offline Feedback Queue Manager**
  - **File**: `apps/web/src/lib/offline-queue.ts`
  - Local queue management in `localStorage` under `assdi_offline_feedback_queue`.
  - Auto-sync via `window.addEventListener('online')`.
  - Native haptic feedback utility (`navigator.vibrate([40, 30, 40])`).

- [x] **Task 4.2: Integration into Student Feedback & Dashboard**
  - **Files**:
    - `apps/web/src/app/student/dashboard/page.tsx`
    - `apps/web/src/app/student/feedback/page.tsx`
  - Integrated `OfflineQueue.triggerHaptic` on QR scan and feedback submission.
  - Connected offline feedback submission with auto-enqueue and offline sync badge.

---

## Phase 5: Verification & Quality Gate
- [x] **Task 5.1: Build & Type-Check**
  - Run `pnpm exec tsc --noEmit` and `pnpm exec next build` (All 15 routes compiled).
  - Verified endpoints `http://localhost:3002/sw.js`, `manifest.json`, `icon-192.png`, `/offline`.

- [ ] **Task 5.2: Browser Subagent Verification**
  - Validate Service Worker registration status in browser.
  - Capture visual evidence and save to `browser_evidence/`.
