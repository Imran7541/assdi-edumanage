# Feature Specification: Management / Observer Dashboard Redesign

```yaml
feature: observer_dashboard_redesign
status: in_progress
version: 2.0.0
owner: Hermes Agent (SpecDevCore SDD)
reference_source:
  image: media_1795527305187_f0610458.jpg
  requisition_doc: ASSDI 19-Page Software Development Project Requisition (Section 4.5 & Governance)
design_tokens:
  primary_green: "#13884D"
  sidebar_green: "#08331E"
  chart_attendance: "#13884D"
  chart_progress: "#1E293B"
  neutral_bg: "#F4F8F5"
  card_border: "rgba(226, 232, 240, 0.9)"
```

## 1. Background & Objectives
Redesign the Management / Observer Console (`/observer/dashboard`) to strictly match the client-provided reference image (`media_1795527305187_f0610458.jpg`) while honoring Section 4.5 of the 19-Page PDF (Strictly Read-Only Governance & High-Level Institutional Auditing):
1. **Header & Navigation**:
   - Clean top header with hamburger menu, role indicator (`👥 Management / Observer` with read-only badge), scoped course selector (`SBMC - Small Business Management Course ⌄`), `[BN | EN]` language toggle, notification bell with badge `3`, and profile pill (*Rafiqul Islam / Management Observer*).
   - Deep emerald sidebar (`#08331E`) with official ASSDI branding, active green pill nav states, mosque watermark footer (*Learn • Progress • Excel*), and read-only enforcement notice.
2. **Page Header & 7-Item Filter Strip**:
   - Breadcrumb: `Dashboard > Course Overview`.
   - Title: `Course Overview` with subtitle `Monitor your assigned course batches, students, attendance and learning progress`.
   - Right badge: `🎓 Assigned Course: SBMC`.
   - 7-Item Filter strip (`Course`, `Batch`, `Teacher`, `Date Range`, `Class Topic`, `Attendance Status`, `Help Request Status`) + `Reset Filters` button.
3. **8 KPI Metric Cards (2x4 Grid)**:
   - Row 1: Total Students (`480 | ↑ +12`), Total Active Batches (`8 | ↑ +1`), Total Teachers (`16 | ↑ +1`), Today's Classes (`4 | → On Schedule`).
   - Row 2: Overall Attendance (`92.5% | ↑ +1.2%`), Overall Learning Progress (`84.7% | ↑ +2.1%`), Total Help Requests (`18 | ↑ +3`), Pending Help Requests (`6 | Action Needed`).
4. **Middle Section (2 Columns)**:
   - Left (50%): `Batch-wise Performance` grouped bar chart (Attendance in `#13884D`, Progress in `#1E293B`) for SBMC-01 (96%/90%), SBMC-02 (94%/88%), SBMC-03 (92%/84%), SBMC-04 (95%/87%) with percentage labels above each bar.
   - Right (50%): `Teacher-wise Performance` table listing instructors (*Md. Rahman Hossain*, *Tanvir Ahmed*, *Nurul Islam*), assigned cohorts, attendance, progress, and `View` action pill.
5. **Bottom Section (4 Cards in a Row)**:
   - `Help Request Queue` (Python topic, assignment query, attendance issue with Pending/In Progress/Resolved badges).
   - `Repeated Absence` (Student absence counts: Farhan Ahmed 5x, Mehedi Hasan 4x, Sumaiya Akter 3x).
   - `Students Requiring Attention` (Rafiq Hasan 42%, Ayesha Rahman 3 missed, Md. Al Amin with progress bars).
   - `Teacher Follow-up Required` (Notification badge 3, items with right chevrons).
6. **Strict Read-Only Enforcement**:
   - All management views are strictly observer/auditing mode; no direct mutation of student/teacher records allowed without elevation.

---

## 2. Gherkin BDD Scenarios

```gherkin
Feature: Management Observer Dashboard Visual Realignment and Governance

  Background:
    Given the Management Observer "Rafiqul Islam" is logged in
    And navigates to "/observer/dashboard"

  Scenario: Desktop View Conforms to Reference Mockup
    Given the viewport is desktop width
    Then the deep emerald sidebar is rendered on the left
    And the top navigation displays the role badge, course dropdown, and notification badge "3"
    And the multi-dimensional filter strip displays all 7 criteria and Reset button
    And exactly 8 KPI cards are rendered with values "480", "8", "16", "4", "92.5%", "84.7%", "18", "6"
    And the middle section renders the dual-bar chart and teacher-wise table side by side
    And the bottom section renders all 4 cards: Help Request Queue, Repeated Absence, Students Requiring Attention, Teacher Follow-up Required

  Scenario: Read-Only Governance Protection
    When the observer interacts with dashboard components
    Then all actions open read-only modals or views without mutation capabilities
    And an explicit Read-Only badge is visible in the chrome

  Scenario: Bilingual Support
    When the language toggle is switched between BN and EN
    Then all metric numbers, labels, tables, and statuses translate fluently
```
