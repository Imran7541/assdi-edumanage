# SPECIFICATION: ASSDI EduManage Login Page Redesign

## 1. Feature Overview
Transform the `/login` authentication screen into a modern institutional interface that matches the As-Sunnah Skill Development Institute design reference (`media_1795422284579_1be51209.jpg`).

## 2. Architecture & Design Tokens
- **Brand Colors**:
  - Primary Emerald: `#13884D`
  - Deep Forest Accent: `#0B5831`
  - Mint / Quick-Login Tint: `#F0FDF4` / `#DCFCE7`
  - Sky Atmospheric Gradient: `#E0F2FE` -> `#F0F9FF` -> `#FFFFFF`
  - Text Navy / Slate: `#0F172A`, `#334155`, `#64748B`
- **Typography**:
  - Headings: Modern Sans-Serif (`Noto Sans Bengali` / `Inter`)
  - Accent Quote: Modern clean italic serif / sans
- **Dual-Mode Responsive Layout**:
  - **Desktop (>= 1024px)**: 2-column unified card:
    - Left Column (48% width): Continuous brand hero artwork (`login-hero-artwork.jpg`) spanning sky, logos, campus photo, and sweeping emerald quote wave.
    - Right Column (52% width): Crisp white login card with top-right emerald vector corner accent (`login-card-corner.png`), input fields, and 4-role Quick Login developer pad.
  - **Mobile (< 1024px)**: Native mobile app layout:
    - Dedicated mobile brand header with official As-Sunnah logo, ASSDI EduManage emblem, and campus photo card.
    - Full-width touch-friendly login card with high-contrast inputs and 2x2 Quick Login grid (Student, Teacher, Coordinator, Admin).
    - Super Admin and Observer removed per user specification.
    - Zero horizontal overflow (`overflow-x-hidden`).

## 3. Component Hierarchy
1. `LoginPage` (`apps/web/src/app/login/page.tsx`):
   - `LanguageToggle` (`BN | EN` pill in header / top-right)
   - Left Hero Banner (Desktop):
     - Unbroken artwork (`/images/login-hero-artwork.jpg`)
   - Mobile Hero Section:
     - As-Sunnah logo + ASSDI EduManage emblem & title
     - Campus building photo thumbnail
     - Quote pill
   - Right / Main Login Card:
     - "Welcome Back!" & subtitle
     - Input 1: Student ID / Employee ID / Phone (`User` icon)
     - Input 2: Password (`Lock` icon + `Eye/EyeOff` toggle)
     - Options row: "Remember Me" checkbox + "Forgot Password?" link
     - Submit button: Emerald `#13884D` with `LogIn` icon
     - Divider: "or"
     - Quick Login (Development Mode):
       - 4-role streamlined 2x2 grid:
         1. Student (`S-1001`)
         2. Teacher (`T-101`)
         3. Coordinator (`C-501`)
         4. Admin (`admin`)
       - Super Admin and Observer removed.
     - Security Badge: "Secure & Trusted by As-Sunnah" with `ShieldCheck`
   - Bottom Footer:
     - `© 2025 ASSDI EduManage | As-Sunnah Skill Development Institute`

## 4. Behavioral Scenarios (Gherkin BDD)

```gherkin
Feature: ASSDI EduManage Institutional Login

  Scenario: Quick Role Selection
    Given a user is on the "/login" page
    When the user clicks the "Teacher" quick login tile
    Then the login ID input fills with "T-101"
    And the password input fills with "Teacher@1234"
    And the Teacher tile highlights with active emerald styling

  Scenario: Authenticated Submission
    Given valid credentials are entered
    When the user clicks the "Login" button
    Then the user is authenticated and redirected to the appropriate portal (Student/Teacher/Coordinator/Admin)
```
