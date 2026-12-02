---
title: "Student Dashboard Pixel-Perfect Redesign Spec"
feature: "student-dashboard-redesign"
version: "1.0.0"
status: "in-progress"
author: "Hermes Agent (SpecDevCore)"
date: "2026-11-24"
theme:
  sidebar_bg: "#08331e"
  sidebar_active_pill: "#13884D"
  main_bg: "#f8fafc"
  kpi_card_bg: "#ffffff"
  primary_emerald: "#13884D"
  dark_emerald: "#0d6b3c"
  navy_accent: "#0D2A4A"
---

# Feature Specification: ASSDI EduManage Student Dashboard Redesign

## 1. Overview & Objective
Transform the ASSDI Student Dashboard (`apps/web/src/app/student/dashboard/page.tsx`) to match the user's reference design (`media_1795487752245_5214c8dd.jpg`) with pixel-perfect precision while preserving 100% of underlying features:
- Live 30s Dynamic QR Code scanner with Geofencing Anti-Proxy verification
- Daily 5-Star Comprehension Feedback submission
- Teacher Assistance Queue (Help Requests)
- Universal bilingual engine `[BN | EN]`
- Responsive mobile vs desktop view simulator toggle
- All 8 functional tabs (`Dashboard`, `My Classes`, `Attendance`, `Learning Progress`, `Feedback`, `Help Requests`, `Notices`, `Settings`)

## 2. Layout & Architectural Blueprint

### 2.1 Left Sidebar (Dark Institutional Emerald `#08331e`)
- **Branding Header**:
  - As-Sunnah official logo (white text: `AS-SUNNAH SKILL DEVELOPMENT INSTITUTE`).
  - Sub-brand: Circular student avatar + `ASSDI EduManage` / `Student Portal`.
- **8 Navigation Menu Items**:
  1. `Dashboard` (Active state: solid `#13884D` rounded pill background, white icon & bold text)
  2. `My Classes` (BookOpen icon)
  3. `Attendance` (CalendarCheck icon)
  4. `Learning Progress` (TrendingUp icon)
  5. `Feedback` (MessageSquare icon)
  6. `Help Requests` (HelpCircle/Headphones icon with red badge `1`)
  7. `Notices` (Megaphone/Bell icon)
  8. `Settings` (Settings gear icon)
- **Sidebar Footer**:
  - Mosque silhouette illustration watermark graphic.
  - Tagline: `— Learn • Progress • Excel —`.

### 2.2 Top Header Bar
- Hamburger drawer trigger (`☰`).
- Search input pill: `Search classes, topics...` with search icon.
- Global tools:
  - Screen view mode simulator toggle (`[ 📱 মোবাইল ]` / `[ 💻 ডেস্কটপ ]`)
  - Language toggle pill: `[ BN | EN ]` with globe icon
  - Notification bell with red counter badge `2`
  - Student Profile Avatar: Circular student photo + `Imran Hossain` + `Student` badge

### 2.3 Hero Welcome Banner
- Wide container with soft watercolor campus illustration background watermark.
- Student avatar on left with status.
- Greeting: `Welcome back, Imran!` / `স্বাগতম, ইমরান!`
- Subtitle: `Keep learning, keep growing...` / `আপনার শেখার অগ্রগতির হালনাগাদ ও ক্লাসরুম পোর্টাল`
- Right Controls:
  - Date Pill: `📅 23 November 2026` / `Monday`
  - Action Button: `View My Profile →` (solid emerald button `#13884D` linking to Settings/Profile)

### 2.4 Top KPI Metric Row (6 Cards Grid)
1. **Total Classes**: `12` (Graduation cap icon in green container)
2. **Attendance**: `92%` (Check circle icon in green container + trend pill `↑ 2%`)
3. **Average Rating**: `4.7/5` (Star icon in dark navy container)
4. **Feedback**: `10` (MessageSquare icon in green container)
5. **Help Requests**: `2` (Headphones icon in green container)
6. **Resolved**: `1` (CheckSquare icon in green container)

### 2.5 Middle Section (2 Columns: ~45% / 55% split)
- **Column 1: `Today's Class`**:
  - Header: GraduationCap icon + `Today's Class` + green badge `● Live`
  - Content card: BookOpen icon in soft container, `SBMC Batch 01`, `Topic: Business Operation`, `10:00 AM - 11:30 AM • Room: 101`
  - 2 Action Buttons:
    - Primary: `[ 📷 Scan QR Attendance ]` (`#13884D`, opens QR scanner modal)
    - Secondary: `[ ⭐ Give Feedback ]` (White card with border, opens feedback modal)
- **Column 2: `My Learning Progress`**:
  - Header: TrendingUp icon + `My Learning Progress` + Dropdown filter `Last 7 Days ▾`
  - Visual:
    - Left: Donut progress ring (78% completion, `On Track`, `Great Performance!`)
    - Right: 7-day SVG area/line graph (`Sat`, `Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`) with emerald stroke and gradient fill.

### 2.6 Bottom Section (3 Columns Grid: 1/3 each)
1. **My Help Requests**:
   - Header with `View All →`
   - 3 requests with status pills: `Pending` (amber), `In Progress` (blue), `Resolved` (emerald)
2. **Upcoming Classes**:
   - Header with `View All →`
   - 3 scheduled classes (`24 Nov, 10:00 AM`, `25 Nov, 10:00 AM`, `26 Nov, 10:00 AM`)
3. **Notices & Notifications**:
   - Header with red badge `3` + `View All →`
   - 3 notice items with timestamps and contextual icons

---

## 3. Gherkin BDD Scenarios

```gherkin
Feature: Student Dashboard Pixel-Perfect Redesign Matching Reference Image

  Scenario: Viewing the redesigned Student Dashboard on Desktop
    Given the user navigates to "/student/dashboard"
    And viewMode is set to "desktop"
    Then the user sees a dark institutional emerald sidebar with the As-Sunnah logo and 8 menu items
    And the top header displays the search pill, language toggle "[BN | EN]", notifications, and student profile
    And the hero banner displays "Welcome back, Imran!" with the campus watermark, dynamic date pill, and "View My Profile ->"
    And 6 KPI metric cards are visible in a unified row ("Total Classes: 12", "Attendance: 92%", "Average Rating: 4.7/5", "Feedback: 10", "Help Requests: 2", "Resolved: 1")
    And the middle section displays "Today's Class" (with "Scan QR Attendance" and "Give Feedback") alongside "My Learning Progress" (78% donut chart and 7-day SVG graph)
    And the bottom section displays 3 columns: "My Help Requests", "Upcoming Classes", and "Notices & Notifications"

  Scenario: Clicking "Scan QR Attendance" opens the QR scanner modal
    Given the user is on the redesigned Student Dashboard
    When the user clicks "Scan QR Attendance"
    Then the dynamic QR scanner modal opens with geofence verification and anti-proxy check

  Scenario: Toggling bilingual language switcher
    Given the user is on the redesigned Student Dashboard
    When the user clicks the "[ BN | EN ]" toggle
    Then all dashboard titles, badges, and labels seamlessly switch between Bengali and English
```
