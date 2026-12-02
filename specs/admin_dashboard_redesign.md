---
title: "Admin Dashboard Pixel-Perfect Redesign Spec"
feature: "admin-dashboard-redesign"
version: "1.0.0"
status: "in-progress"
author: "Project Agent + Hermes Agent"
date: "2026-11-23"
theme:
  sidebar_bg: "#08331e"
  sidebar_active_pill: "#13884D"
  main_bg: "#f8fafc"
  kpi_card_bg: "#ffffff"
  primary_green: "#13884D"
  navy_accent: "#0D2A4A"
---

# Feature Specification: ASSDI EduManage Admin Dashboard

## 1. Overview & Objective
Transform the ASSDI EduManage Admin Dashboard (`apps/web/src/app/admin/dashboard/page.tsx`) to match the user-provided reference design (`media_1795441497982_0fd2bf59.jpg`) with pixel-level fidelity, maintaining existing functional state, API connectivity, bilingual capabilities (`[BN | EN]`), and responsive behaviors.

## 2. Layout & Architectural Blueprint

### 2.1 Left Sidebar (Dark Institutional Emerald `#08331e`)
- **Branding Header**:
  - Official As-Sunnah leaf/arrow logo centered with white subtext: `AS-SUNNAH SKILL DEVELOPMENT INSTITUTE`.
  - Graduation cap on open book emblem.
  - Title: `ASSDI EduManage`.
  - Subtitle: `Learning & Course Management System`.
  - Subtle divider line.
- **14 Navigation Menu Items**:
  1. `System Overview` (Active state: solid `#13884D` rounded pill background, white icon & bold text)
  2. `Users & Roles` (with chevron right `>`)
  3. `Students` (user icon)
  4. `Teachers` (graduation cap icon)
  5. `Courses & Modules` (book/folder icon)
  6. `Batches & Enrollments` (layers icon)
  7. `Classes & Sessions` (calendar/clock icon)
  8. `Attendance` (check circle icon)
  9. `Learning Feedback` (message/speech icon)
  10. `Help Requests` (headset/lifebuoy icon)
  11. `Reports & Analytics` (bar chart icon)
  12. `Announcements` (megaphone icon)
  13. `Audit Logs` (shield check icon)
  14. `Settings` (sliders/gear icon)
- **Sidebar Footer**:
  - Islamic mosque silhouette watermark graphic.
  - Tagline: `— Learn • Progress • Excel —`.

### 2.2 Top Header Bar
- Hamburger drawer trigger (`☰`).
- Rounded search bar: `Search students, courses, batches...` with search icon.
- Global tools:
  - Language toggle pill: `[ BN | EN ]`
  - Notification bell with counter badge `3`
  - User avatar with `Admin` title and `Super Admin` subtitle

### 2.3 System Overview Header & Controls
- Breadcrumbs: `🏠 > Dashboard`
- Title: `System Overview` with `Super Admin` green pill badge (`#dcfce7`, `#166534`).
- Subtitle: `Welcome to ASSDI EduManage. Here's what's happening at your institute today.`
- Date selector: `23 November 2026` with calendar icon and dropdown chevron.

### 2.4 Eight Metric Cards (2x4 Grid)
1. **Total Students**: Emerald icon, value, green trend sparkline.
2. **Active Batches**: Navy icon, value, green trend sparkline.
3. **Total Teachers**: Emerald icon, value, green trend sparkline.
4. **Today's Classes**: Navy icon, value, trend sparkline.
5. **Overall Attendance**: Navy icon, percentage value.
6. **Overall Learning Progress**: Emerald icon, percentage value.
7. **Total Help Requests**: Navy icon, count.
8. **Pending Help Requests**: Emerald icon, count with green trend indicator.

### 2.5 Mid-Section Grid (2/3 vs 1/3)
- **Left (2/3)**: `Course / Batch Performance` with multi-dropdown filter bar (`Course: All`, `Batch: All`, `Teacher: All`, `Date Range: This Month`, `Topic: All`, `Attendance: All`, `Help Request: All`), `View Details →` link, and styled empty-state or live chart.
- **Right (1/3)**: `⚡ Quick Actions` card with 6 distinct tactile buttons:
  - `Add Student` (User icon, green)
  - `Import CSV/XLSX` (Cloud upload icon, blue)
  - `Create Course` (Book icon, green)
  - `Create Batch` (Layers icon, blue)
  - `Assign Teacher` (User check icon, green)
  - `Schedule Class` (Calendar icon, blue)

### 2.6 Bottom Content Grid
- **Course & Batch Overview**: Structured table with columns `Course | Batch | Assigned Teacher | Students | Attendance | Learning Progress | Status`.
- **Today's Classes**: Scheduled classes table with `Class | Topic | Teacher | Time`.
- **Help Request Queue**: 3 status items (`Pending`, `In Progress`, `Resolved`) with status counters and descriptions.
- **Students Requiring Attention**: `Repeated Absence` and `Low Learning Progress` alert cards.
- **Reports & Exports**: 9 actionable download buttons with red PDF / Excel badges.

---

## 3. Gherkin BDD Scenarios

```gherkin
Feature: ASSDI EduManage Admin Dashboard Visual & Functional Parity

  Scenario: Admin views System Overview on desktop
    Given the admin user navigates to "/admin/dashboard"
    When the page loads on a viewport >= 1024px
    Then the left sidebar displays the deep emerald theme "#08331e" with As-Sunnah branding
    And the active navigation menu is "System Overview" with a solid green pill "#13884D"
    And 8 KPI cards are displayed in a 2x4 grid with icons and sparkline indicators
    And the Course & Batch Performance chart section includes all 7 filter dropdowns
    And the Quick Actions section displays all 6 actionable buttons
    And the Course Overview, Help Queue, and Reports & Exports cards are fully rendered

  Scenario: Admin toggles language between Bengali and English
    Given the admin is on "/admin/dashboard"
    When the admin clicks the language toggle "BN" or "EN"
    Then all headers, metrics, card labels, and menu items switch smoothly to the chosen language
    And no layout shifts or horizontal scrollbars occur

  Scenario: Admin switches tabs in the sidebar
    Given the admin is on "/admin/dashboard"
    When the admin clicks on any sidebar menu item such as "Students" or "Teachers"
    Then the active menu updates and renders the corresponding module view seamlessly
```
