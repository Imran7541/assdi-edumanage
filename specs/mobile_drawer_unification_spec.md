---
title: "Universal Mobile Drawer Navigation Specification"
feature: "mobile-drawer-unification"
version: "1.0.0"
status: "completed"
author: "Hermes Agent (SpecDevCore)"
date: "2026-11-24"
theme:
  drawer_bg: "#08331e"
  active_pill_bg: "#13884D"
  inactive_text: "text-emerald-100/75"
  role_card_bg: "bg-emerald-950/70"
  role_card_border: "border-emerald-800/50"
---

# Feature Specification: Universal Mobile Drawer Navigation Unification

## 1. Overview & Objective
Standardize the mobile slide-over navigation drawer across all three core dashboards:
- Admin Dashboard (`apps/web/src/app/admin/dashboard/page.tsx`)
- Teacher Dashboard (`apps/web/src/app/teacher/dashboard/page.tsx`)
- Student Dashboard (`apps/web/src/app/student/dashboard/page.tsx`)

Ensure 100% design parity matching the official As-Sunnah Skill Development Institute institutional aesthetic:
1. Unified Dark Institutional Emerald background (`#08331e`).
2. Uniform Header: As-Sunnah Logo, `AS-SUNNAH`, `SKILL DEVELOPMENT INSTITUTE`, and clean close button (`X`).
3. Uniform Role Card: Sub-brand `ASSDI EduManage` with user avatar/role badge and localized subtitle (`Executive Console` / `Teacher Console` / `Student Portal`).
4. Uniform Navigation Items: Active state in solid As-Sunnah emerald `#13884D` pill, smooth hover transition, and notification badge pills.
5. Uniform Footer: Mosque silhouette watermark graphic and institutional motto `Learn • Progress • Excel`.
6. Full bilingual `[BN | EN]` responsiveness and functional state retention.

---

## 2. Gherkin BDD Scenarios

```gherkin
Feature: Unified Mobile Drawer Across Dashboards

  Scenario Outline: Opening mobile drawer on any dashboard
    Given the user is on the "<Dashboard>" page in mobile mode
    When the user clicks the hamburger menu button
    Then the mobile drawer slides in with background "#08331e"
    And the header displays the official As-Sunnah logo and institute branding
    And the role card displays the user's role and "ASSDI EduManage"
    And the active tab is highlighted with background "#13884D" and white bold text
    And the footer renders the mosque silhouette graphic with "Learn • Progress • Excel"

    Examples:
      | Dashboard | Role Title (BN / EN)                |
      | admin     | ইনস্টিটিউট প্রশাসন / Executive Console  |
      | teacher   | শিক্ষক প্যানেল / Teacher Console     |
      | student   | শিক্ষার্থী পোর্টাল / Student Portal    |
```
