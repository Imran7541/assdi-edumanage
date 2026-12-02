# Typography Overhaul, Official As-Sunnah Fonts & Universal Bilingual (BN/EN) Toggle Specification

```yaml
version: "1.0.0"
feature: "Official Typography & Universal Bilingual Toggle"
status: "APPROVED"
target_portals:
  - "/student/dashboard"
  - "/student/feedback"
  - "/student/progress"
  - "/student/scan"
  - "/teacher/dashboard"
  - "/teacher/qr"
  - "/teacher/help-requests"
  - "/coordinator/dashboard"
  - "/admin/dashboard"
  - "/login"
  - "/offline"
official_fonts:
  bengali_display: "Tiro Bangla"
  english_display: "Fraunces"
  bengali_body: "Noto Sans Bengali"
  english_body: "Inter"
base_font_size: "15px"
toggle_format: "BN | EN"
```

## BDD Scenarios

### Scenario 1: Exact Font Matching with Official As-Sunnah Website
Given the application is loaded in a browser
When inspecting the computed typography
Then headings in Bengali MUST render with `Tiro Bangla` or fallback
And headings in English MUST render with `Fraunces` or fallback
And all UI body text MUST render with `Noto Sans Bengali` and `Inter`
And the base font size MUST be at least 15px with optimal line-height (1.6) so no text appears blurry or excessively small.

### Scenario 2: Universal BN | EN Language Switcher
Given any user on any portal (Student, Teacher, Coordinator, Admin, Login, Offline)
When viewing the header or navigation bar
Then an accessible, styled toggle pill displaying `BN` and `EN` MUST be present
And clicking `EN` MUST switch active language to English across all cards, titles, buttons, and navigation
And clicking `BN` MUST switch active language to Bengali
And the choice MUST persist in `localStorage` (`assdi_lang`) and trigger `assdi_lang_changed` event across all open tabs/views.

### Scenario 3: Button Visual Modernization & High Contrast
Given any actionable button (QR Scan, Submit Feedback, Help Request, Filters, Export, Logout)
When rendered on screen
Then buttons MUST feature crisp typography, prominent rounded styling (`rounded-xl` or `rounded-full`), balanced padding, and high-contrast As-Sunnah green (`#0B4D3C`, `#74D239`) or secondary accents
And buttons MUST NEVER render truncated or unreadable text.
