# Phase 2 — Design System, Branding and UI Kit (Tracker)

**Project:** Maa Jagdamba Traders — Mobile Application
**Started:** 29 December 2026
**Last updated:** 29 December 2026
**Status:** In progress — subphases 2.1–2.5 and 2.7 complete; 2.6 (branding polish) + 2.8 awaiting owner visual review (gate).
**Source:** Plan v1.2 §Phase 2 work items and acceptance criteria; Blueprint Section 8 (visual language).

> **Goal:** a consistent, premium visual language and reusable component library for **both areas** of the one Android + iOS app (customer and staff/owner), so the product feels like an established construction-materials supplier rather than a generic startup storefront.
>
> **Constraints carried from the Plan:** light theme only for MVP · no NativeWind (v5 RC) dependency for the MVP UI layer · no Web/PWA, calculator or push-notification components · placeholder/owner-approved temporary wordmark acceptable, final logo recorded as pending.

## Working papers

| File | Purpose |
|---|---|
| `README.md` | This tracker: subphase status, exit gate, evidence. |
| `Accessibility_Checklist.md` | WCAG 2.2 AA baseline checks with evidence per component group. |
| `Visual_Approval.md` | Screenshot log + owner written approval of the visual language (gate sign-off). |

## Subphase status

| # | Subphase | Status | Evidence / notes |
|---|---|---|---|
| 2.1 | Design tokens in one place: colours (primary `#0F172A`, secondary `#F97316`, accent `#FACC15`, background `#FFFFFF`, light `#F8FAFC`, text `#1E293B`, border `#E2E8F0`, success `#22C55E`, warning `#F59E0B`, error `#EF4444`), typography (Poppins headings, Inter body), spacing scale, radii, shadows, borders, z-index, breakpoints (360, 390, 768, 1024, 1280) | **Complete** | `apps/mobile/theme/tokens.ts` (PR #3, merged 29 Dec 2026; semantic surfaces added in PR #4). |
| 2.2 | Theme layer: typed token object, default text styles, safe-area helpers, responsive helpers (phones + tablets); light theme only; fonts loaded via `expo-font` | **Complete** | Poppins/Inter via `@expo-google-fonts/*`; `theme/textStyles.ts`; splash held until fonts load (PR #3). |
| 2.3 | Core mobile UI kit: Screen/container, AppHeader, Button (primary/secondary/outline/ghost, loading/disabled, ≥44–48pt), IconButton, Input, PasswordInput, TextArea, Select, QuantityUnitInput, FormField/ErrorText, Card, SectionHeader, Skeleton, EmptyState, ErrorState (retry), Toast/Snackbar, BottomSheet/Modal, Divider, tab Bar | **Complete** | `apps/mobile/components/ui/*` — 41 files total (PR #4, merged 29 Dec 2026, CI `verify` green). |
| 2.4 | Catalogue/business components: ProductCard, PriceDisplay (INR with Indian digit grouping, per-unit, GST note), CategoryTile, BrandTile, StockStatusBadge (Available/Limited/Out of Stock/Coming Soon + bulk flag), FilterChip, SearchBar, Accordion/FAQItem, GalleryGrid/ImageTile, TestimonialCard, HeroBanner, LoadMoreFooter, InquiryCard, QuotationStatusBadge, AccountActionRow, document/download actions | **Complete** | All shipped in PR #4; PriceDisplay uses shared `formatInr` (en-IN grouping) + GST note, no MRP/discount. |
| 2.5 | Management-area kit: PageHeader, StatCard, list components (sort/filter/pagination), form controls (no discount fields), ConfirmDialog, Toast, tab/drawer navigation, empty/loading/error states | **Complete** | `PageHeader`, `StatCard`, `DataList` (+ shared ConfirmDialog/Toast/TabBar) — PR #4. |
| 2.6 | Branding: placeholder app icon, adaptive icon, splash screen, brand imagery in the brand palette (owner-approved temporary wordmark acceptable; final logo = pending). No PWA icons. | **In progress** | Phase 1 branded placeholder assets exist; refine alongside showcase review. |
| 2.7 | Accessibility baseline: contrast checks (WCAG 2.2 AA), visible focus states, accessible labels/roles, system font scaling, no fixed-height text containers, reduced-motion-friendly transitions | **Complete (device pass pending)** | `Accessibility_Checklist.md` — computed contrast table; fixes F-1…F-5 applied 29 Dec 2026 (`successText`/`errorText` tokens); F-6 on-device pass folded into owner review. |
| 2.8 | Development-only UI Kit showcase routes (`app/_dev/ui-kit.tsx` + management area) previewing every component and state; excluded from production navigation; screenshots at 360/390/768 widths; owner visual approval | **Built — awaiting owner review** | Both routes render all 40 components across Foundations/Actions/Inputs/Feedback/Catalogue/States + management kit; hidden 5-tap entry on home MJT mark; test suite 7/7 green; evidence → `Visual_Approval.md`. |

## Exit gate checklist (Plan §Phase 2 acceptance criteria)

- [ ] Components render consistently on Android and iOS (phone and tablet widths) for both role areas.
- [ ] Loading, empty, error, disabled and focus states exist for interactive components.
- [ ] Colour contrast meets WCAG 2.2 AA targets; touch targets meet 44pt/48dp minimum; text scales with system font settings.
- [ ] Owner approves the visual language from screenshots/demo (premium, trustworthy, construction-supplier feel) — recorded in `Visual_Approval.md`.
- [ ] No release-candidate dependency (such as NativeWind v5 while still RC) is required for the MVP UI layer.
- [ ] No Web/PWA, calculator or push-notification components are added to the MVP UI kit.

## How to verify (Plan §Phase 2)

1. Open the UI Kit showcase on a physical Android device (iPhone once the Apple Developer account exists) and review components, price/status/auth states and empty/error states.
2. Run accessibility checks (contrast tooling, TalkBack) from `Accessibility_Checklist.md`.
3. Send key screenshots to the owner for written approval before Phase 3 starts.
4. Record the Phase 2 gate approval in this tracker (date + approver).

## Guardrails carried from Phase 0/1

- Light theme only; no dark-theme work in MVP.
- No payment/checkout components (D-24 open); no calculators; no push notifications; no Web/PWA.
- Free tiers only; no paid plan without Owner approval (D-33).
- Every change goes through a PR with the enforced `verify` CI check (branch protection ruleset `30803430`).
