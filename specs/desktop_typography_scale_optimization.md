# Feature Specification & Tasks: Desktop Typography Scale Optimization

```yaml
feature: desktop_typography_scale_optimization
status: completed
version: 1.0.0
owner: Hermes Agent (SpecDevCore SDD)
reference_source:
  user_request: "ফন্ট সাইজগুলো আমার ডেস্কটপে আরেকটু বড় করো। আর মোবাইল অ্যাপে যেরকম হলে ঠিক থাকে সেরকম রাখো। রেখে ফুল সাইটে এভাবে টেক্সটটা করে দাও।"
  reference_image: media_1795531905717_951faeb3.png
  fonts:
    bengali: Bornomala
    english: UbuntuSans & PublicSans
```

## 1. User Need & Objectives
- **Desktop Legibility Enhancement**: Increase typography sizing on desktop viewports (≥1024px and ≥1440px) so that Bengali and English text, numbers, and labels are clear, comfortable, and executive-grade.
- **Mobile Preservation**: Keep mobile viewports (<640px) compact and zero-scroll compliant, ensuring mobile app views remain perfectly sized.
- **Site-Wide Scope**: Apply responsive root scaling and component-level desktop typographic classes across the entire application.

---

## 2. Tasks Breakdown (Checklist Format)

### Phase 1: Global Responsive Root Scale
- [x] [TASK-SCALE-01] Update `apps/web/src/app/globals.css` with responsive `html` root font scaling:
  - Mobile (<640px): `15px` (maintaining existing compact mobile experience)
  - Tablet (≥640px): `15.5px`
  - Desktop (≥1024px): `16.5px`
  - Large Desktop (≥1440px): `17px`
- [x] [TASK-SCALE-02] Refine typography line-heights, letter-spacing, and utility classes in `apps/web/src/app/globals.css` for optimal readability in both Bornomala and UbuntuSans, including responsive overrides for `.text-[8px]`, `.text-[9px]`, `.text-[10px]`, `.text-[11px]`.

### Phase 2: Observer & Core Dashboard Desktop Scale Polish
- [x] [TASK-SCALE-03] Enhance `apps/web/src/app/observer/dashboard/page.tsx` typography classes with responsive desktop overrides (`lg:text-...`):
  - Sidebar nav links: `text-xs lg:text-[14px]`
  - Header scope selector: `text-xs lg:text-sm`
  - Page title & subtitle: `text-2xl lg:text-[28px]`, `text-xs lg:text-sm`
  - Filter labels & select controls: `text-[10px] lg:text-xs`, `h-9 lg:h-10 text-xs lg:text-[13px]`
  - KPI numbers & trends: `text-2xl lg:text-3xl`, `text-[10px] lg:text-xs`
  - Middle charts & tables: `text-xs lg:text-sm`, headers `text-[10px] lg:text-xs`
  - Bottom 4 cards: `text-xs lg:text-sm`, badges `text-[10px] lg:text-xs`

### Phase 3: Compilation & Visual Verification
- [x] [TASK-SCALE-04] Run `pnpm --filter web exec tsc --noEmit` to verify typecheck (passed with 0 errors).
- [x] [TASK-SCALE-05] Run `pnpm --filter web run build` to compile production build (16/16 static pages generated).
- [x] [TASK-SCALE-06] Capture desktop and mobile screenshots with browser subagent to verify desktop legibility increase while keeping mobile compact (both desktop scale and mobile 0px horizontal overflow verified).

---

## 3. Visual Verification Artifacts
- **Desktop Typography Scale Verified**: [observer_desktop_typography_scale_verified.png](file:///home/emran/Documents/ASSDI/browser_evidence/observer_desktop_typography_scale_verified.png)
- **Mobile Zero-Scroll Compact Verified**: [observer_mobile_zero_scroll_verified.png](file:///home/emran/Documents/ASSDI/browser_evidence/observer_mobile_zero_scroll_verified.png)
