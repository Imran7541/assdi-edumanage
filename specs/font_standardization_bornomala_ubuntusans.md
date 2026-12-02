# Feature Specification & Tasks: As-Sunnah Institutional Typography Alignment

```yaml
feature: font_standardization_bornomala_ubuntusans
status: in_progress
version: 1.0.0
owner: Hermes Agent (SpecDevCore SDD)
reference_source:
  images:
    - media_1795529932440_fa01dacb.png (Bengali Cards: শিক্ষা, সেবা, দাওয়াহ)
    - media_1795529951493_45eeb168.png (English Cards: Education, Service, Da'wah)
    - media_1795530054386_994b0cb7.jpg (DevTools Source Code showing MUI DOM)
  target_website: https://assunnahfoundation.org
  fonts:
    bengali: Bornomala (Regular, Bold)
    english: UbuntuSans & PublicSans (Regular, Medium, SemiBold, Bold)
```

## 1. Background & Forensic Findings
The user provided screenshots from the official As-Sunnah Foundation website (`assunnahfoundation.org`) featuring the signature cards for "শিক্ষা" (Education), "সেবা" (Service), and "দাওয়াহ" (Da'wah) along with Chrome DevTools element inspector.

By analyzing the live stylesheet (`https://assunnahfoundation.org/assets/index-BkqkQK-R.css`), we identified the exact fonts:
- **Bengali Typography**: **Bornomala** (`Bornomala-Regular`, `Bornomala-Bold`)
- **English Typography**: **Ubuntu Sans** & **Public Sans** (`UbuntuSans`, `PublicSans-Regular`, `PublicSans-Medium`, `PublicSans-SemiBold`, `PublicSans-Bold`)
- **Global CSS Fallback Chain**:
  `font-family: 'UbuntuSans', 'PublicSans', 'Bornomala', sans-serif;`

## 2. Implementation Tasks (Checklist Format)

### Phase 1: Asset Ingestion & Offline Preloading
- [x] [TASK-FNT-01] Download official font assets (`Bornomala-Regular.woff2`, `Bornomala-Bold.woff2`, `Bornomala-Regular.ttf`, `Bornomala-Bold.ttf`, `UbuntuSans.woff2`, `PublicSans-*.ttf`) into `apps/web/public/fonts/`.
- [x] [TASK-FNT-02] Update `apps/web/src/app/layout.tsx` with `<link rel="preload">` tags for `/fonts/Bornomala-Regular.woff2`, `/fonts/Bornomala-Bold.woff2`, and `/fonts/UbuntuSans.woff2` for offline-ready, lightning-fast rendering.

### Phase 2: CSS Typography System Integration
- [x] [TASK-FNT-03] Declare `@font-face` rules for `Bornomala`, `UbuntuSans`, and `PublicSans` with `font-display: swap` in `apps/web/src/app/globals.css`.
- [x] [TASK-FNT-04] Configure CSS variables and root typography in `apps/web/src/app/globals.css`:
  - `--font-bangla-ui`: `'Bornomala', 'Noto Sans Bengali', sans-serif`
  - `--font-english-ui`: `'UbuntuSans', 'PublicSans', 'Inter', sans-serif`
  - `--font-bangla-heading`: `'Bornomala', sans-serif`
  - `--font-english-heading`: `'UbuntuSans', 'PublicSans', sans-serif`
  - Configured `html[lang="bn"]` and `html[lang="en"]` font stacks in `apps/web/src/app/globals.css` and `tailwind.config.js`.

### Phase 3: Verification & Build
- [x] [TASK-FNT-05] Run `pnpm --filter web exec tsc --noEmit` to ensure zero compilation or typing regressions (Passed with 0 errors).
- [x] [TASK-FNT-06] Run `pnpm --filter web run build` to compile the production bundle (Passed 16/16 static pages).
- [x] [TASK-FNT-07] Verify in browser using browser subagent across all views (Observer, Coordinator, Student, Teacher, Admin) and capture updated screenshots (`observer_bornomala_ubuntusans_verified.png`).
