# Phase 2 — Accessibility Baseline Checklist (WCAG 2.2 AA)

**Project:** Maa Jagdamba Traders — Mobile Application
**Created:** 29 December 2026
**Last updated:** 29 December 2026
**Scope:** MVP UI kit in `apps/mobile/components/ui/` (41 components), design tokens in `apps/mobile/theme/`.
**Standard:** WCAG 2.2 level AA (Plan v1.2 Phase 2 acceptance criteria).

> Status legend: `[x]` verified · `[~]` verified with conditions · `[ ]` pending evidence.

## 1. Colour contrast (WCAG 1.4.3 — 4.5:1 text, 3:1 large text & UI)

Verified pairs — all ratios **computed** (WCAG relative-luminance formula) from the exact token hex values:

| # | Foreground | Background | Ratio | Use | Status |
|---|---|---|---|---|---|
| 1 | `text #1E293B` | `background #FFFFFF` | 14.63:1 | Body text on white | [x] |
| 2 | `text #1E293B` | `light #F8FAFC` | 13.98:1 | Text on tinted cards | [x] |
| 3 | `white #FFFFFF` | `primary #0F172A` | 17.85:1 | Headers, primary buttons | [x] |
| 4 | `primary #0F172A` | `secondary #F97316` | 6.37:1 | Secondary button label (navy-on-orange — white-on-orange would be 2.80:1 and is deliberately **not** used) | [x] |
| 5 | `textMuted #64748B` | `background #FFFFFF` | 4.76:1 | Captions/muted text on white | [x] |
| 6 | `textMuted #64748B` | `light #F8FAFC` | 4.55:1 | Captions on tinted cards | [x] |
| 7 | `info #2563EB` | `infoSurface #F1F5F9` | 4.72:1 | Info badge label | [x] |
| 8 | `#B45309` (warning text) | `warningSurface #FFFBEB` | 4.84:1 | Warning badge label | [x] |
| 9 | `accent #FACC15` | `primary #0F172A` | 11.66:1 | Accent text on navy (HeroBanner eyebrow) | [x] |
| 10 | `textMuted #64748B` | `surface #F1F5F9` | 4.34:1 | Muted text on `surface` — *below 4.5:1* | [~] note C |
| 11 | `success #22C55E` | `successSurface #F0FDF4` | **2.18:1** → **FIXED** | `Badge` success label now `successText #15803D` = **4.79:1** | [x] F-1 |
| 12 | `error #EF4444` | `errorSurface #FEF2F2` | **3.44:1** → **FIXED** | `Badge` error label now `errorText #B91C1C` = **5.91:1** | [x] F-2 |
| 13 | `error #EF4444` | `background #FFFFFF` | **3.76:1** → **FIXED** | `FormField`/`ErrorState` small text now `errorText` = **6.47:1** | [x] F-2 |
| 14 | `white #FFFFFF` | `success #22C55E` | **2.28:1** → **FIXED** | `Toast` success bg now `successText` = **5.02:1** | [x] F-3 |
| 15 | `white #FFFFFF` | `error #EF4444` | **3.76:1** → **FIXED** | `Toast` error + destructive button bg now `errorText` = **6.47:1** | [x] F-4 |
| 16 | `success #22C55E` | `background #FFFFFF` | **2.28:1** → **FIXED** | `StatCard` trend ▲ now `successText` = **5.02:1** | [x] F-5 |
| 17 | `error #EF4444` | `background #FFFFFF` | **3.76:1** → **FIXED** | `StatCard` trend ▼ now `errorText` = **6.47:1** | [x] F-5 |
| 18 | `disabledText #94A3B8` | `disabled #E2E8F0` | 2.08:1 | Disabled controls — WCAG 1.4.3 exempts inactive controls | [x] (exempt) |

**Note C:** `textMuted` on `colors.surface` is 4.34:1. The kit currently puts no muted *text* on `surface` (only skeleton blocks), so no live failure — but any future use must switch to `text` or darken.

### Planned fixes (computed safe replacements)

| Fix | Change | Resulting ratio |
|---|---|---|
| F-1 | Badge success text → `#15803D` (new token `successText`) | 4.79:1 on `successSurface` |
| F-2 | All small error text (Badge, FormField, ErrorState) → `#B91C1C` (new token `errorText`) | 5.91:1 on `errorSurface`, 6.47:1 on white |
| F-3 | Toast success background → `#15803D` | white text 5.02:1 |
| F-4 | Toast error background + destructive button → `#B91C1C` | white text 6.47:1 |
| F-5 | StatCard trend ▲/▼ → `successText`/`errorText` | 5.02:1 / 6.47:1 on white |

Base tokens `success #22C55E` / `error #EF4444` stay unchanged for **non-text** use (borders, icons, fills) where the 3:1 UI-component rule applies: `#22C55E` on white = 2.28:1 is used only as a badge *border* (paired with the dark text) and `#EF4444` on white = 3.76:1 passes the 3:1 rule for borders/controls.

## 2. Touch targets (WCAG 2.5.8 — 24px minimum; Plan gate: 44pt/48dp)

| Component | Minimum size | Status |
|---|---|---|
| `Button` | `minHeight: 48` (`touchTargets.min`) | [x] |
| `IconButton` | 44×44 (`touchTargets.compact`) + `hitSlop={8}` | [x] |
| `FilterChip` | `minHeight: 44` | [x] |
| `Input` / `PasswordInput` / `TextArea` | `minHeight: 48` | [x] |
| `Select` option rows | 48 | [x] |
| `SectionHeader` action | 44 + hitSlop | [x] |
| `TabBar` tabs | `minHeight: 48` | [x] |
| `FaqItem` rows | ≥52 | [x] |
| `AccountActionRow` rows | ≥52 | [x] |
| `DocumentActions` download action | ≥44 | [x] |
| Hidden UI-kit entry (MJT mark, 5 taps) | mark is 64×64 | [x] |

## 3. Semantics & screen readers (WCAG 4.1.2, 1.3.1)

- [x] Every `Pressable` exposes `accessibilityRole` (`button`/`tab`/`header`/`text`/`alert`).
- [x] Interactive elements have `accessibilityLabel` (icon-only buttons label their glyph).
- [x] State exposed via `accessibilityState`: `disabled`, `busy` (loading buttons), `selected` (chips/tabs), `expanded` (FaqItem), `invalid` hint (Input error hint).
- [x] Validation errors announce via `accessibilityLiveRegion="polite"` + `accessibilityRole="alert"` (`FormField`).
- [x] `Toast` bar uses `accessibilityLiveRegion="polite"`.
- [x] Decorative `Skeleton` blocks are hidden from a11y trees (`importantForAccessibility="no-hide-descendants"`).
- [x] Headings use `accessibilityRole="header"` (`SectionHeader`, `AppHeader` title).

## 4. Text scaling & layout (WCAG 1.4.4 — 200% resize)

- [x] No fixed-height text containers — all text styles pair `fontSize` with `lineHeight`; containers use `minHeight`, not `height`.
- [x] Fonts are absolute sp values, so system font scaling applies (no `allowFontScaling={false}` anywhere in the kit).
- [x] Buttons/rows grow with text (`minHeight` + padding).
- [ ] **Device check pending:** run showcase at 200% font size on Android (TalkBack + Settings → Font size) during owner review — evidence to be added in `Visual_Approval.md`.

## 5. Motion (WCAG 2.3.3 — reduce motion)

- [x] `Skeleton` pulse automatically stops when `AccessibilityInfo.isReduceMotionEnabled()` is true.
- [x] All other kit components are static (no parallax/auto-animations); press feedback is opacity-only.
- [x] Navigation transitions use native stack defaults (system-respected).

## 6. Follow-ups before Phase 2 gate sign-off

| # | Item | Owner | Status |
|---|---|---|---|
| F-1 | Add `successText #15803D` token; Badge success text uses it | dev | **done 29 Dec 2026** |
| F-2 | Add `errorText #B91C1C` token; Badge/FormField/ErrorState small error text uses it | dev | **done 29 Dec 2026** |
| F-3 | Toast success background → `#15803D` | dev | **done 29 Dec 2026** |
| F-4 | Toast error background + ConfirmDialog destructive → `#B91C1C` | dev | **done 29 Dec 2026** |
| F-5 | StatCard trend glyphs → `successText`/`errorText` | dev | **done 29 Dec 2026** |
| F-6 | 200% font-size + TalkBack pass on physical Android during showcase review | owner + dev | open (with Phase 2 review) |

## Evidence trail

- Component implementations: `apps/mobile/components/ui/` (41 files, merged PR #4, CI `verify` green).
- Tokens: `apps/mobile/theme/tokens.ts`.
- Showcase route (for on-device checks): `apps/mobile/app/_dev/ui-kit.tsx`.
