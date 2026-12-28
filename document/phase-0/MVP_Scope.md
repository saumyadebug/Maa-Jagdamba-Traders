# Phase 0 — MVP Scope (Accepted; Phase 0 Gate Complete)

**Project:** Maa Jagdamba Traders — Mobile Application  
**Source:** `document/phases/phase 0 info.docx` + owner's accepted defaults and follow-up answers (26 December 2026)  
**Status:** Scope freeze and Phase 0 gate approved by Owner on 26 December 2026; remaining owner details tracked as non-blocking follow-ups  
**Last updated:** 27 December 2026

## 1. In-scope items for MVP

| # | Feature | MVP? | Notes / accepted position |
|---|---|---|---|
| 1 | Home screen | Yes | Business intro, search, quick actions (Explore Products, Request Quote, WhatsApp), categories, featured products, brands, availability highlights, trust/photos, contact and hours. |
| 2 | Product categories | Yes | Blueprint categories: cement, TMT bars, waterproofing, sand/aggregate, bricks/blocks, chemicals, other. |
| 3 | Product catalog | Yes | Search, filter and browse — **only after customer login** (D-03). |
| 4 | Product details | Yes | Images, description, specs, unit, one selling price per unit visible to logged-in customers, GST note, availability, Request Quote and WhatsApp actions. |
| 5 | Product availability | Yes | Available / Limited Stock / Out of Stock / Coming Soon + separate Bulk Available flag; last-updated timestamp; no live quantity promise (D-10). |
| 6 | Request quotation (inquiry) | Yes | Logged-in customer submits one or more products with quantity/unit and delivery location; staff manage inquiry status. |
| 7 | Quotation builder / PDF | Yes (Option B) | Staff create/issue/revise quotation PDFs with provisional numbering, GST, validity and terms (D-13/D-14); issued quotes preserved immutably; logged-in customer can view status/details and access issued PDF from My Inquiries. Sales Staff prepare drafts only; Owner and permissioned staff approve/issue/send (Owner/Admin by default). |
| 8 | WhatsApp contact | Yes | Click-to-chat link to primary WhatsApp number **9798246752**; both phone numbers 9798246752 and 9905401595 shown in Contact. |
| 9 | Management area (staff/owner screens) | Yes | Owner/Admin/Inventory Staff/Sales Staff management screens **inside the same Android + iOS app** after a staff/owner role login (D-35); no separate admin dashboard and no browser-based admin. |
| 10 | Product, price and stock management | Yes | Owner/Admin create/edit/archive products, images, specs and prices; Inventory Staff can edit existing product details, images and specifications beyond stock (price edits remain Owner/Admin); Owner/Admin/Inventory Staff update availability by default with Owner-permissioned delegation; Sales Staff view-only stock by default (D-09/D-10/D-18). |
| 11 | Customer login, registration and profile | Yes | Self-registration; phone/email + password; profile = name, phone, optional email; password reset via email when registered or owner-assisted (D-05/D-06). |
| 12 | My Inquiries tracking | Yes | Logged-in customer sees own inquiries, status timeline, quotation details and issued quotation PDF; customer can never see another customer's data (D-04/D-13). |
| 13 | Account deletion | Yes | In-app “Delete my account” with confirmation; backend anonymisation/soft deletion and audit log (D-28). |
| 14 | Content pages | Yes | About Us, Gallery, Delivery Information, FAQ, Contact, Privacy Policy, Terms. Dummy/placeholder copy and images approved for demo; owner-approved real content required before launch (D-11/D-20/D-22). |
| 15 | Privacy, Terms and consent | Yes | Drafts prepared for owner approval before launch; 24-month retention; no ad trackers; privacy/grievance contact = owner via business phone/email (D-28/D-34). |
| 16 | Staff, roles and permission management | Yes | Dummy staff names/roles for now (Owner updates later); Owner full access; Admin can add/remove staff and change permissions; Inventory Staff product edits beyond stock; Sales Staff quotation drafts only; Owner and staff granted permission handle inquiries, approve quotations and update stock (D-17/D-18/D-32). |

## 2. Pricing, stock, permission and workflow rules (confirmed)

- **Price visibility:** product prices are visible only to logged-in customers; no products, prices or availability are shown to logged-out visitors.
- **Price display:** one selling price per unit in ₹ with Indian digit grouping; GST shown separately and added extra unless the owner later confirms tax-inclusive prices; no MRP/discount module in MVP.
- **Price editing:** Owner and Admin can edit prices; Inventory Staff product editing excludes prices.
- **Stock update rights:** Owner, Admin and Inventory Staff can update availability by default; Owner may grant stock-update permission to other staff based on need; Sales Staff view-only by default.
- **Stock values:** status is one of Available, Limited Stock, Out of Stock, Coming Soon; Bulk Available is a separate flag. Quantities remain optional and internal; no live warehouse count is promised; staleness warning after 7 days recommended.
- **Quotation rules (provisional for build/demo):** `QTN-YYYY-NNNN` numbering (transactional/concurrency-safe), revisions `-R1`, `-R2`; default validity 7 calendar days (editable); prices tax-exclusive with GST shown separately and added; rounding to nearest rupee half-up; delivery charges optional line or “to be confirmed”; standard terms placeholder. Actual GST rates and terms require Owner/CA confirmation before real quotations.
- **Quotation permissions:** Sales Staff can prepare drafts only; they cannot finalise/issue/send PDFs. Owner and staff granted permission approve/issue/send (Owner/Admin by default).
- **Inquiry/stock workflow:** Owner and staff to whom the Owner grants permission handle inquiries, approve quotations and update stock. Stock is updated “often based on need” (no fixed daily SLA recorded). Staff names/roles remain dummy for now and can be updated by the Owner later.

## 3. Deferred, excluded or pending clarification

| Item | Handling |
|---|---|
| Web/PWA customer app (Windows/macOS/Linux/ChromeOS) | Deferred to V1.1. There is no separate admin dashboard either — staff/owner management lives inside the one app (D-35). |
| Existing/future website integration and `apps/web` | Website excluded; no website integration or website migration. A future website, if built, will be a separate integration via API. |
| Construction calculators (8 tools) | Deferred to V1.1 (D-12); no calculator screens or assumptions in MVP. |
| Push notifications | Deferred to V1.1 (native only, Expo Push Service; no web push) (D-07). |
| Payment methods / online payments | Owner stated “all types of payment method should be available on that app.” **Scope clarification required (D-24):** informational listing of accepted offline payment methods vs in-app online payment collection/gateway. Current MVP build baseline has no payment gateway/checkout; any in-app collection is a scope change with impact/security/compliance estimate before Phase 4/5. |
| Weekly payment reminders | Out of MVP; V1.1 backlog. |
| Product tracking by customer/owner | Out of MVP; V1.1 backlog; clarify meaning later (D-25). |
| Staff details and checks | V1.1 backlog; clarify meaning later (D-26). |
| Testimonials | Section/screen hidden until real, consented testimonials exist; no fabricated or placeholder testimonials. |
| MRP/discounts, online ordering/checkout, customer-specific pricing, multi-warehouse, GST invoice/accounting integration, advanced analytics/reporting, Hindi | V1.1 / later. |
| Native desktop binaries, wearables, smart TV, automotive apps | Out of scope. |

## 4. Demo-first milestone (Phase 3 checkpoint)

Accepted approach:
1. Complete Phases 0–2 (decisions, foundation, design system).
2. Build the Android + iOS mobile demo with dummy catalogue, dummy photos and placeholder content in Phase 3, using mock services and no live database.
3. Hold the **first Demo Review & Improvement checkpoint at the end of Phase 3**, before Phase 4 creates the PostgreSQL database, backend/API or admin live data. Show login/registration, catalogue with prices, product details, availability, inquiry/quote request, My Inquiries mock, profile/account deletion and content pages.
4. Record feedback; fix bugs/usability/content issues; move major new feature requests to the V1.1 backlog; re-baseline the plan if the demo changes scope.
5. Proceed to Phase 4–5 (backend and the in-app management area), Phase 6 (live data/content), Phase 7 (QA), Phase 8 (store submission). A second pilot/review after live integration is optional and still to be confirmed.

Demo logistics remain Owner-to-add-later (D-23): format (Android dev/APK build, TestFlight, physical device), reviewers, date and whether a second pilot after live integration is wanted. These do not block the completed Phase 0 gate but must be confirmed before the end-Phase 3 demo.

## 5. Website, database and platform scope (confirmed)

- No existing or running website; website is excluded from MVP (D-16).
- No existing database; create a new standalone PostgreSQL database (India region provider selected in D-33; final provider confirmed at setup).
- No website integration, no `apps/web`, no website migration and no shared website database.
- One app: Android + iOS only in MVP; staff/owner management screens live inside the same app (browser admin dashboard removed per D-35, 27 December 2026).
- Because customer browsing requires login, all catalogue/product/price/availability/content endpoints require a valid customer session; only authentication/health endpoints are unauthenticated.

## 6. Phase 0 gate and post-gate follow-ups

**Phase 0 gate: Approved — 26 December 2026 — Owner, Maa Jagdamba Traders.** Scope freeze above is recorded (single-app update per D-35, 27 December 2026); Phase 1 started after Owner authorisation on 26 December 2026.

Owner to add later (tracked; non-blocking for the Phase 0 gate but needed before the relevant phase):
- Real staff names/roles and final permission updates (dummy data approved for now) — D-17/D-18.
- Payment-method scope clarification — D-24 (clarify before Phase 4/5 payment design; no payment gateway in current build baseline).
- Names/emails/payment details for the 3 billing owners, existing Apple/Google/EAS/hosting accounts, business email/domain/DNS — D-29/D-30.
- Legal/CA adviser availability and actual GST rates/quotation terms — D-14/D-34 before real quotations/launch.
- Demo format/reviewers/date and optional second pilot — D-23 before end Phase 3.
- Real content/assets (catalogue, prices, photos, address/map, logo) — before Phase 6 sign-off.
