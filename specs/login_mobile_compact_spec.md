---
title: "Login Page Mobile Zero-Scroll Optimization Specification"
feature: "login-mobile-compact"
version: "1.0.0"
status: "completed"
author: "Hermes Agent (SpecDevCore)"
date: "2026-11-24"
---

# Feature Specification: Login Page Mobile Zero-Scroll & Logo Consolidation

## 1. Overview & Objective
Optimize the mobile presentation of the ASSDI EduManage Login Page (`apps/web/src/app/login/page.tsx`):
1. **Consolidate Brand Header**:
   - Remove redundant emblem (`/images/edumanage-emblem.png`).
   - Move As-Sunnah logo (`/assdi-logo.png`) inline to the same horizontal row alongside `ASSDI EduManage`.
2. **Zero-Scroll Fit for Mobile Viewports**:
   - Streamline vertical margins, paddings, and hero image aspect ratio.
   - Ensure the complete login flow (Brand Header, Campus Hero, Motivational Quote, Login Form, Quick Login Role Selectors, Security Badge) fits seamlessly into modern mobile screen heights (390x844, 375x667, 412x915) without requiring vertical scrolling.
3. **Preserve Complete Functionality**:
   - Keep 100% of credentials autofill, demo role buttons (Student `S-1001`, Teacher `T-101`, Admin `admin`), Remember Me, Password toggle, and bilingual toggle `[BN | EN]`.
   - Preserve desktop view (`>= 1024px`) intact.

---

## 2. Gherkin BDD Scenarios

```gherkin
Feature: Mobile Login Page Zero-Scroll Optimization

  Scenario: Viewing login page on mobile device
    Given the user navigates to "/login" on a mobile viewport (390x844 or similar)
    When the login page renders
    Then the As-Sunnah logo and "ASSDI EduManage" text appear in a single compact row
    And the redundant secondary emblem is not visible
    And the entire mobile card containing hero, form, and quick login fits within the viewport height
    And no vertical scrollbar is required to view the quick login role buttons
    And clicking on Student, Teacher, or Admin quick login buttons autofills credentials properly
```
