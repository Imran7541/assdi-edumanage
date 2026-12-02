# Feature Specification: Course Coordinator Dashboard Redesign

```yaml
feature: coordinator_dashboard_redesign
status: in_progress
version: 2.0.0
owner: Hermes Agent (SpecDevCore SDD)
reference_source:
  image: media_1795525819643_d21ce102.jpg
  requisition_doc: ASSDI 19-Page Software Development Project Requisition (Section 8)
design_tokens:
  primary_green: "#13884D"
  sidebar_green: "#08331E"
  hero_green_gradient: "linear-gradient(to right, #0B4A2D, #13884D)"
  chart_attendance_bar: "#13884D"
  chart_progress_bar: "#1E293B"
  neutral_bg: "#F4F8F5"
  card_border: "rgba(226, 232, 240, 0.8)"
```

## 1. Background & Objectives
Align the Course Coordinator Console (`/coordinator/dashboard`) with the client-approved reference image (`media_1795525819643_d21ce102.jpg`) and Section 8 of the ASSDI Software Development Project Requisition PDF:
1. **Desktop / Laptop View**:
   - Institutional dark-green sidebar (`#08331E`) with ASSDI emblem, active pill indicators, user coordinator card, and logout.
   - Top utility header with search input, scoped course dropdown (`SBMC ⌄`), notification bell, and user profile.
   - Emerald hero card for *Small Business Management Course (SBMC)* with *View Course Details →* action.
   - 8 KPI metric cards in a responsive 2x4 grid with trend badges (`+12%`, `+1`, `+2`, `On Duty`, `+1.8%`, `+3.4%`, `+1`, `+1`).
   - Grouped SVG bar chart for *Course Performance* (Attendance in `#13884D`, Progress in `#1E293B`) comparing SBMC-01, SBMC-02, Office-App, AI-Auto, Web-Dev, Graphic-UI.
   - Dedicated *Students Requiring Attention* card featuring at-risk student items (`Rahim Uddin`, `Sumaiya Akter`) with quick view actions.
   - 3 bottom cards: *Batch-wise Performance*, *Teacher-wise Performance*, and *Help Requests* stream with live status tags.
2. **Mobile View**:
   - Touch-optimized smartphone layout matching the reference mockup.
   - Compact header with hamburger menu drawer, centered ASSDI brand emblem, and notification bell.
   - Emerald scoped course hero card with `SBMC ⌄` selector.
   - 2x2 grid of key metrics (`Total Students`, `Active Batches`, `Teachers`, `Today's Classes`).
   - Pill filter trigger (`Filter ⌄`).
   - Compact *Course Performance* chart.
   - Stacked navigation cards with right chevrons (`Batch-wise Performance >`, `Teacher-wise Performance >`, `Students Requiring Attention >`, `Help Requests >`).
   - Fixed bottom navigation bar with 4 tabs (`Home`, `Batches`, `Reports`, `Profile`).
3. **Universal Bilingual Engine (`[BN | EN]`)**:
   - Full translation and Bengali numeral formatting (`lib/format.ts`) across all metrics, labels, tables, and charts.

---

## 2. Gherkin BDD Scenarios

```gherkin
Feature: Course Coordinator Dashboard Desktop and Mobile Experience

  Background:
    Given the coordinator "Md. Rahman" is logged into ASSDI EduManage
    And the user navigates to "/coordinator/dashboard"

  Scenario: Desktop View Layout and Visual Fidelity
    Given the viewport is desktop width ">= 1024px" or simulator mode is "desktop"
    Then the dark emerald sidebar is visible on the left with 8 items
    And the top utility bar shows search, "SBMC" dropdown, and coordinator profile
    And the emerald hero card displays "Small Business Management Course (SBMC)"
    And exactly 8 KPI metric cards are displayed with values "1,248", "12", "28", "6", "94.2%", "87.5%", "14", "3"
    And the grouped bar chart renders dual bars for Attendance and Progress
    And the "Students Requiring Attention" card lists "Rahim Uddin" and "Sumaiya Akter"
    And the bottom section contains Batch-wise, Teacher-wise, and Help Request cards

  Scenario: Mobile View Responsive Transformation
    Given the viewport is mobile width "< 768px" or simulator mode is "mobile"
    Then the top header displays the hamburger drawer button, brand emblem, and bell
    And the green course banner displays "SBMC ⌄" and "Course Coordinator Dashboard"
    And a 2x2 metric grid renders the 4 primary stats
    And a centered "Filter ⌄" button is available
    And the compact Course Performance chart renders 3 comparison cohorts
    And 4 stacked navigation cards are rendered with right chevrons
    And a bottom navigation bar with 4 tabs ("Home", "Batches", "Reports", "Profile") is fixed at the bottom

  Scenario: Bilingual Language Switching
    When the user clicks the "[BN | EN]" language toggle
    Then all headings, metric titles, status pills, and chart legends switch seamlessly between English and Bengali
    And all numeric values convert accurately to Bengali digits in BN mode
```
