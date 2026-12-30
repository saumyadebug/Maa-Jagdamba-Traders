# Phase 3 — Customer Area Screens with Dummy Data (Tracker)

**Project:** Maa Jagdamba Traders — Mobile Application
**Started:** 30 December 2026
**Last updated:** 30 December 2026
**Status:** In progress — authorised by the Owner after the Phase 2 gate closed ("initiate phase 3", 30 December 2026).
**Source:** Plan v1.2 §Phase 3; `document/phase-0/MVP_Scope.md` §1 (customer items), §4 (demo-first milestone); Decision Register (D-03, D-04, D-05, D-06, D-10, D-11, D-15, D-22, D-28, D-31).

> **Goal:** build the **real customer-facing screens** of the one Android + iOS app using **mock services and dummy data** (no database, no backend), so the Owner can hold the **first demo** at the end of this phase (D-23) before Phase 4 creates the API.
>
> **What the demo must show (MVP_Scope §4.3):** login/registration · catalogue with prices · product details · availability · inquiry/quote request · My Inquiries (mock) · profile/account deletion · content pages.
>
> **Constraints:** Heritage Trust visual language only (D-36, approved 30 Dec 2026) · prices visible only after login (D-03) · one selling price per unit in ₹ with Indian digit grouping + separate GST note, no MRP/discount (D-31) · availability = Available / Limited Stock / Out of Stock / Coming Soon + separate Bulk flag, no live quantity promise (D-10) · all dummy data clearly marked (D-22) · no payment/checkout (D-24) · no backend/API/database (Phase 4 after the demo gate) · WhatsApp click-to-chat to 9798246752 (D-08 flow) · testimonials hidden (D-11) · general delivery wording only (D-15).

## Working papers

| File | Purpose |
|---|---|
| `README.md` | This tracker: subphase status, exit gate, evidence. |
| `Demo_Walkthrough.md` | Step-by-step script for the Owner's first demo (all eight flows + accessibility spot-checks + talking points). |
| `Demo_Feedback.md` | Owner's demo review record — the Phase 3 gate sign-off (template pre-created in subphase 3.10; filled in at demo time). |

## Subphase status

| # | Subphase | Status | Evidence / notes |
|---|---|---|---|
| 3.1 | Mock data layer: typed dummy catalogue (7 blueprint categories, brands, ~20 products with placeholder image tiles), dummy inquiries/quotations, dummy content copy; mock services with artificial latency (so skeletons/loading states are real); everything tagged `DUMMY` (D-22) | **Complete** | PR #8 — `apps/mobile/services/mock/*`, `lib/catalogue.ts`, `lib/inquiries.ts`; 15 tests pin the Phase 4 contract. |
| 3.2 | Auth flow: login wall before browsing (D-03), self-registration (name/phone/email + password), mock session persisted on device, logout, forgot-password = owner-assisted note (D-06) | **Complete** | PR #8 — `app/customer/login.tsx`, `register.tsx`, gate in `app/customer/_layout.tsx`, `lib/session.tsx` (AsyncStorage). |
| 3.3 | Home screen: business intro, search entry, quick actions (Explore Products, Request Quote, WhatsApp), categories, featured products, brands, availability highlights, trust/photos, contact + hours (MVP_Scope #1) | **Complete** | PR #9 — tab shell (`(tabs)/`: Home · Catalogue · Inquiries · Profile) + home with skeletons, error retry, `lib/contact.ts` (wa.me/tel helpers + tests). Notes: Request Quote action points at My Inquiries until 3.6; product tiles become pressable in 3.5. |
| 3.4 | Catalogue: browse by category/brand, search + filters, product grid with price + availability (MVP_Scope #3) | **Complete** | PR #10 — `(tabs)/catalogue.tsx`: URL-param filters (links from Home pre-apply), category/brand chips, sort (name/price), 2-col grid via DataList, GST footnote (D-31), empty/error/loading states. |
| 3.5 | Product detail: gallery, description, specs, unit, one price per unit + GST note, availability + Bulk flag + last-updated, Request Quote + WhatsApp actions (MVP_Scope #4/#5) | **Complete** | PR #11 — `app/customer/product/[id].tsx`; tiles now pressable from Home + catalogue; `PriceDisplay showGstNote` (D-31), locale-independent date, wa.me message prefilled with the product. |
| 3.6 | Request Quote (inquiry): multi-product quantity/unit + delivery location submit → confirmation; My Inquiries list with status timeline + quotation details + issued-PDF access stub (MVP_Scope #6/#12, mock) | **Complete** | PR #12 — `request-quote.tsx` (picker bottom sheet, validation, confirmation with reference), `(tabs)/inquiries.tsx` list, `inquiries/[id].tsx` timeline + quotation + PDF stub; submissions persist into the mock list (1 new test); home/product actions rewired to the form. |
| 3.7 | Profile & account: view/edit name·phone·email, change-password note, Delete my account with confirmation (mock anonymisation) (MVP_Scope #11/#13, D-28) | **Complete** | PR #13 — `(tabs)/profile.tsx`: account card, inline edit form with validation via `session.updateProfile`, owner-assisted password note (D-06), sign-out + destructive delete with `ConfirmDialog` (D-28). |
| 3.8 | Content pages: About Us, Gallery, Delivery Information (general wording, D-15), FAQ, Contact (both numbers + WhatsApp), Privacy Policy, Terms — dummy copy marked as placeholder (MVP_Scope #14, D-11/D-20) | **Complete** | PR #14 — `lib/content.ts` (7 typed pages, `CONTENT_NAV`, block union) + `content/[slug].tsx` renderer (paragraph/list/FAQ/contact/gallery blocks, placeholder badge, not-found state); Home gains an Information section linking all 7 pages; `content` registered in the customer Stack. |
| 3.9 | Accessibility + polish pass: F-6 TalkBack/200% font device pass (carried from Phase 2), empty/error/loading states on every screen, cross-screen consistency review | **Complete** | Code-level audit: WCAG AA contrast verified across the full token palette (all text ≥4.5:1, control outlines ≥3:1); all pressables ≥44dp; roles/labels/hints on every interactive component; empty/error/loading states consistent via `DataList` + per-screen fallbacks; font scaling enabled everywhere; hardcoded hex removed from all screens/components (two maroon shades added as `primaryDark`/`primaryBorder` tokens). F-6 TalkBack/200% *device* verification runs with the Owner during the demo session. |
| 3.10 | Demo prep: APK build, `Demo_Walkthrough.md` script, D-23 logistics confirmation with Owner, hold first demo, record feedback in `Demo_Feedback.md`, close Phase 3 gate | **In progress** | `Demo_Walkthrough.md` + `Demo_Feedback.md` template ready. **EAS preview APK FINISHED** — build `f5d45b87` from `bc111fe` (all merged app code), v1.0.0 (1), supersedes the earlier `dc49c985`. D-23 logistics: in person, phone in hand, Owner + one reviewer confirmed; **date Owner-to-confirm**. Pre-gate automated sweep recorded above. Remaining: hold demo → fill `Demo_Feedback.md` → gate sign-off. |

## Exit gate checklist (Plan §Phase 3 + MVP_Scope §4)

- [ ] Demo shows all eight required flows on a physical Android device: login/registration, catalogue with prices, product details, availability, inquiry/quote request, My Inquiries mock, profile/account deletion, content pages.
- [ ] All screens use only the approved UI kit + Heritage Trust tokens (D-36); no new visual language drift.
- [ ] Price/availability rules hold everywhere: login wall, single ₹ price with Indian grouping + GST note, no MRP/discount, no live quantities (D-03/D-10/D-31).
- [ ] All dummy data visibly marked as demo content (D-22); no fabricated testimonials (D-11).
- [ ] No backend, database, API or payment code introduced (Phase 4 starts only after this gate).
- [ ] F-6 accessibility device pass (TalkBack + 200% font) completed and recorded.
- [ ] Owner's demo feedback recorded in `Demo_Feedback.md` and gate approved → Phase 4 authorised.

> **Pre-gate automated sweep (30 Dec 2026, subphase 3.10):** no network/backend calls anywhere in `apps/mobile` (Phase 4 boundary intact); no MRP/discount *display* (only the "one price per unit" policy note); **no rendered decision IDs or phase references in user-facing copy** — 9 instances found and rewritten (login/register/profile password notes, staff "Coming soon", landing footer, setup check, UI-kit subtitle); phone numbers only via `@mjt/shared` constants; no live-quantity phrasing; demo badges now on home, catalogue, product detail, My Inquiries, inquiry detail, profile, login, register and request-quote (D-22 coverage complete); WCAG AA + touch-target audit passed in subphase 3.9.

## Guardrails carried from Phase 0–2

- Every change goes through a PR with the enforced `verify` check (ruleset `30803430`); assistant runs branch → PR → CI → merge → pull.
- Light theme only; no NativeWind; no Web/PWA, calculators or push components.
- No payment/checkout (D-24 open); no Phase 4 backend before this gate; iPhone testing deferred to Phase 8.
- Free tiers only (D-33); WhatsApp/phone links use the real numbers from MVP_Scope §1.8.
