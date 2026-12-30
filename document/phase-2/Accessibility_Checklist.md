# Phase 2 — Accessibility Baseline Checklist (WCAG 2.2 AA)

**Project:** Maa Jagdamba Traders — Mobile Application
**Created:** 29 December 2026
**Last updated:** 30 December 2026 — re-verified against the **"Heritage Trust" palette (D-36)**; the 29 Dec navy/orange ratios are superseded.
**Scope:** MVP UI kit in `apps/mobile/components/ui/` (41 components), design tokens in `apps/mobile/theme/`.
**Standard:** WCAG 2.2 level AA (Plan v1.2 Phase 2 acceptance criteria).

> Status legend: `[x]` verified · `[~]` verified with conditions · `[ ]` pending evidence.

## 1. Colour contrast (WCAG 1.4.3 — 4.5:1 text, 3:1 large text & UI)

Verified pairs — all ratios **computed** (WCAG relative-luminance formula) from the exact token hex values after the D-36 palette swap:

| # | Foreground | Background | Ratio | Use | Status |
|---|---|---|---|---|---|
| 1 | `text #2E1B12` | `background #FAF3E7` | 14.85:1 | Body text on ivory | [x] |
| 2 | `text #2E1B12` | `surface #FFFDF8` | 16.12:1 | Text on cards | [x] |
| 3 | `text #2E1B12` | `light #F5ECDE` | 13.99:1 | Text on tinted sections | [x] |
| 4 | `white #FFFFFF` | `primary #5B1F1A` | 12.68:1 | Headers, primary buttons | [x] |
| 5 | `textInverse #FFF8EA` | `primary #5B1F1A` | 12.00:1 | Text on dark/maroon surfaces | [x] |
| 6 | `primary #5B1F1A` | `secondary #F0C67D` | 7.90:1 | Secondary button label (maroon-on-gold) | [x] |
| 7 | `textMuted #75614F` | `background #FAF3E7` | 5.32:1 | Captions/muted text | [x] |
| 8 | `textMuted #75614F` | `surface #FFFDF8` | 5.77:1 | Muted text on cards | [x] |
| 9 | `textMuted #75614F` | `light #F5ECDE` | 5.01:1 | Muted text on tinted sections | [x] |
| 10 | `accent #9A562B` | `background #FAF3E7` | 5.09:1 | Link/action text (SectionHeader, DocumentActions, HeroBanner) | [x] |
| 11 | `accent #9A562B` | `light #F5ECDE` | 4.80:1 | Accent text on tinted sections | [x] |
| 12 | `secondary #F0C67D` | `primary #5B1F1A` | 7.90:1 | Gold eyebrow/badge text on maroon | [x] |
| 13 | `info #456285` | `infoSurface #E9EDF4` | 5.36:1 | Info badge label | [x] |
| 14 | `warning #885A1B` | `warningSurface #FBEAD0` | 5.04:1 | Warning badge label | [x] |
| 15 | `success #37653C` / `successText` | `successSurface #E6F1DF` | 5.83:1 | Success badge label (F-1) | [x] |
| 16 | `successText #37653C` | `background #FAF3E7` | 6.16:1 | StatCard trend ▲ (F-5) | [x] |
| 17 | `error #964234` / `errorText` | `errorSurface #F5DDD8` | 5.19:1 | Error badge label (F-2) | [x] |
| 18 | `errorText #964234` | `background #FAF3E7` | 6.09:1 | FormField/ErrorState small text (F-2) | [x] |
| 19 | `white #FFFFFF` | `successText #37653C` | 6.80:1 | Toast success background (F-3) | [x] |
| 20 | `white #FFFFFF` | `errorText #964234` | 6.72:1 | Toast error + destructive button (F-4) | [x] |
| 21 | `white #FFFFFF` | `danger #A83A2D` | 6.35:1 | Destructive confirm fill | [x] |
| 22 | `disabledText #6E5B4A` | `disabled #E6D9C6` | 4.64:1 | Disabled controls (WCAG exempts inactive; passes anyway) | [x] |
| 23 | `borderStrong #948371` | `surface #FFFDF8` | 3.60:1 | Input/select/search outlines (WCAG 1.4.11 UI, 3:1) | [x] |
| 24 | `borderStrong #948371` | `background #FAF3E7` | 3.31:1 | Control outlines on page background | [x] |

**Notes**

- The heritage semantic tones are dark enough that the base fills (`success`, `warning`, `error`) already pass as text; the dedicated `successText`/`errorText` tokens introduced for F-1…F-5 now share the same values, so every fix from 29 Dec remains valid under D-36.
- Decorative `border #E6D9C6` dividers are non-essential decoration (WCAG 1.4.11 does not apply); interactive control outlines use `borderStrong`.
- Muted text on `surface`/`light` now passes (rows 8–9) — the old 4.34:1 "Note C" condition no longer exists.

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
| F-1 | Add `successText` token; Badge success text uses it | dev | **done 29 Dec 2026** (value updated to `#37653C` by D-36) |
| F-2 | Add `errorText` token; Badge/FormField/ErrorState small error text uses it | dev | **done 29 Dec 2026** (value updated to `#964234` by D-36) |
| F-3 | Toast success background → `successText` | dev | **done 29 Dec 2026** (6.80:1 under D-36) |
| F-4 | Toast error background + ConfirmDialog destructive → `errorText`/`danger` | dev | **done 29 Dec 2026** (6.72:1 under D-36) |
| F-5 | StatCard trend glyphs → `successText`/`errorText` | dev | **done 29 Dec 2026** |
| F-6 | 200% font-size + TalkBack pass on physical Android | owner + dev | **open — deferred to Phase 3 device pass** (not reported in the 30 Dec 2026 approval session; non-blocking, implementation-side checks in §4 all pass) |

## Evidence trail

- Component implementations: `apps/mobile/components/ui/` (41 files, merged PR #4, CI `verify` green).
- Tokens: `apps/mobile/theme/tokens.ts` (heritage palette per D-36).
- Showcase route (for on-device checks): `apps/mobile/app/_dev/ui-kit.tsx`.
