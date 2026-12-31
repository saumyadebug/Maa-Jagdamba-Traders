# Phase 0 — Discovery, Decisions and Readiness (Complete)

**Project:** Maa Jagdamba Traders — Mobile Application  
**Started:** 26 December 2026  
**Last updated:** 27 December 2026  
**Status:** Complete — Owner approved the Phase 0 gate on 26 December 2026; remaining owner-to-add details are tracked as non-blocking follow-ups  
**Source reviewed:** `document/phases/phase 0 info.docx` (owner's Phase 0 information sheet), owner's 26 December 2026 acceptance of the recommended defaults and owner's follow-up answers of 26 December 2026

**Synced planning baseline:** Blueprint v1.2 and Phase-Wise Development Plan v1.2 now reflect the completed Phase 0 decisions and gate record. Phase 1 (foundation) started on 26 December 2026 after the Owner's authorisation; its tracker lives in `document/phase-1/`.

## Working papers

| File | Purpose |
|---|---|
| `Decision_Register.md` | All decisions (D-01–D-35) with status: confirmed, default accepted, partially confirmed, open or deferred, plus owner-to-add later follow-ups. |
| `MVP_Scope.md` | Accepted MVP scope, exclusions, V1.1 backlog and demo-first checkpoint. |
| `Asset_Register.md` | Content/assets required and account/service onboarding tracker. |
| `Website_and_Data_Findings.md` | Confirmed finding: no existing website or database; new standalone database; website excluded from MVP. |
| `Privacy_and_Permissions.md` | Confirmed permission matrix, auth model, privacy/data-flow summary and account-deletion rules. |
| `How_It_Works_Guide.md` | Easy-language guide to how the project works — stack, folders, commands and workflow — for the Owner and non-developers. |

## Confirmed Phase 0 position (26 December 2026)

- **Platforms:** MVP app is **Android + iOS only**; the Web/PWA customer app is deferred to V1.1. No native desktop apps. (Update 27 Dec 2026 — **D-35:** there is **no browser admin dashboard**; one app serves customers, staff and the owner.)
- **Website and database:** no existing or running website; website is excluded from MVP; no website integration and no `apps/web`; a new standalone PostgreSQL database will be created.
- **Login and browsing:** customers must log in before viewing categories, products, prices or availability. Customers self-register with phone/email + password; profile is name, phone and optional email. No SMS OTP in MVP.
- **Customer account features:** login/registration, profile, **My Inquiries** tracking (status and quotation details) and in-app account deletion are in MVP.
- **Pricing:** product prices are visible to logged-in customers. One selling price per unit in ₹, Indian digit grouping; GST shown separately and added extra unless the owner later confirms tax-inclusive prices; no MRP/discount module in MVP; Owner and Admin can edit prices.
- **Stock/availability:** Owner, Admin and Inventory Staff can update availability by default; Owner may grant stock-update permission to other staff based on need. Sales Staff are view-only by default. Statuses are Available, Limited Stock, Out of Stock and Coming Soon, plus a separate Bulk Available flag. Quantities are optional and internal; no live warehouse count is promised. Stock will be updated often based on need (no fixed daily SLA recorded).
- **Staff and permissions:** staff names and role assignments stay as **dummy data for now**; the Owner will update real details later as needed. Admin can **add/remove staff and change permissions**. Inventory Staff can **edit products beyond stock** (existing product details, images and specifications; price edits remain Owner/Admin). Sales Staff can **only prepare quotation drafts** and cannot finalise/issue/send PDFs. **Owner and staff to whom the Owner gives permission** can handle inquiries, approve quotations and update stock. All permission changes remain configurable later by the Owner.
- **Quotations and calculators:** Quotation Option B is accepted — inquiry + staff quotation builder/PDF with provisional numbering (`QTN-YYYY-NNNN`, revisions `-R1`, `-R2`), GST shown separately, default 7-day validity, half-up rounding and standard terms. Sales Staff prepare drafts only; Owner and permissioned staff approve/issue/send (Owner/Admin by default). Actual GST rates and terms remain for Owner/CA confirmation before real quotations. Construction calculators are deferred to V1.1.
- **Content pages in MVP:** About Us, Gallery, Delivery Information, FAQ, Contact, Privacy Policy and Terms. Dummy/placeholder content and photos are approved for the Phase 3 demo; real content and legal drafts approved by the owner are required before launch. Testimonials stay hidden until real consented testimonials exist.
- **Push notifications:** deferred to V1.1 (native only; no web push).
- **Units and delivery:** “tailor” means **“trolley”**. Default units: cement = bag; sand/crushed stone = trolley; steel/coils = kg or tonne; liquids = litre; bricks/blocks = piece; other products use the appropriate default unit. Delivery content in MVP states that charges and timeline depend on location; contact the business to confirm.
- **Business details:** Maa Jagdamba Traders; both phone numbers 9798246752 and 9905401595 are shown; primary WhatsApp number is 9798246752; open all 7 days, 6:00 am–9:00 pm (revised from 8:00 pm by D-37); address/Google Maps pin/email later; placeholder logo, description and photos approved; dummy catalogue/photos approved for demo.
- **Accounts and ownership:** Owner has a GitHub account; the business is a **business entity**. Store accounts should be registered as business/organisation accounts where eligible. **Billing owners will mainly be 3 people**, who may give permission to others based on need with full security (2FA, least privilege and audit). Specific names/emails, account details, payment methods and business email/domain will be added by the Owner later.
- **Payments (scope clarification tracked — D-24):** Owner stated “all types of payment method should be available on that app.” This is recorded verbatim. It must be clarified whether this means **informational listing of accepted offline payment methods** (on content/invoice) or **in-app online payment collection** (payment gateway/UPI/cards/netbanking/wallets). The current MVP build baseline remains **no payment gateway/checkout**; any in-app collection is a scope change requiring an impact and security/compliance estimate before Phase 4/5. It is not implemented in Phase 1–3.
- **Language and money conventions:** English-only MVP with i18n-ready strings; Hindi later. INR (₹) with Indian digit grouping, Asia/Kolkata dates/times, Decimal money stored and serialised as strings.
- **Demo-first:** the first demo is scheduled at the end of **Phase 3** with dummy data, before **Phase 4** creates the database and backend. Demo format, reviewers/logistics and whether a second pilot after live integration is wanted remain owner-to-add-later details (D-23).
- **Privacy defaults:** in-app account deletion; Privacy Policy, Terms and consent notice before launch (drafts prepared for owner approval); 24-month retention; no ad trackers; privacy/grievance contact is the owner via the business phone/email.
- **Stack and budget:** Vercel, Neon/Supabase PostgreSQL in India region, Cloudinary, Resend/Amazon SES, Sentry + uptime monitor, Expo/EAS and GitHub; free tiers first; no paid plan without owner approval.

## Phase 0 gate record

| Field | Record |
|---|---|
| Gate status | **Approved — Phase 0 Complete** |
| Date | 26 December 2026 |
| Approver | Owner, Maa Jagdamba Traders |
| Basis | Owner supplied follow-up answers on staff/permissions, accounts/ownership and payments, and instructed: “do these things and then complete phase 0”. |
| Frozen for Phase 1 build baseline | Android + iOS app (single app for all roles per D-35); login-required catalogue with visible prices; customer self-registration/login/profile, My Inquiries and in-app account deletion; quotation builder/PDF with Sales drafts-only rule; role-based management screens inside the one app; content pages; privacy essentials; end-Phase 3 demo before Phase 4; Web/PWA, website integration, calculators and push deferred; no payment gateway pending D-24 clarification. |
| Carried forward (non-blocking) | Real staff names/roles and permission updates (dummy data approved now); identities/emails/payment details for the 3 billing owners and existing Apple/Google/EAS/hosting accounts; business email/domain/DNS; payment-method scope clarification (D-24); legal/CA availability and actual GST rates/quotation terms (D-14/D-34); demo format/reviewers/date and optional second pilot (D-23); real content/assets before Phase 6. |

**Phase 0 gate checklist**

- [x] Owner's Phase 0 information sheet reviewed and findings recorded.
- [x] Owner accepted recommended defaults (26 December 2026); recorded in the Decision Register and working papers.
- [x] Owner supplied follow-up answers on staff/permissions, accounts/ownership and payment methods; recorded verbatim or faithfully summarised with status.
- [x] Blueprint and Plan updated and synced to v1.2 (Android + iOS MVP, login-required catalogue, customer accounts/My Inquiries, visible prices, quotation builder/PDF, website excluded, standalone DB, calculators/push deferred, demo-first checkpoint, confirmed permission rules and Phase 0 completion).
- [x] No blocking non-defaultable input remains for the Phase 0 gate; remaining owner details are explicitly listed as owner-to-add-later follow-ups and tracked.
- [x] Owner approves MVP scope freeze and Phase 0 gate (26 December 2026 — Owner; recorded from owner instruction).
- [ ] Store and service accounts created or in verification, with billing owner and renewal dates recorded. Not started: Owner will add account/billing details later; this is the first administrative onboarding step in Phase 1 setup, not part of the Phase 0 documentation gate.

## Next step

Phase 0 is complete. Phase 1 (foundation and project setup) was authorised by the Owner and started on 26 December 2026 — local foundation is built and verified (see `document/phase-1/README.md` and `document/phase-1/Verification_Report.md`); owner-pending items (accounts, physical devices, EAS/Vercel previews, hosted DB, CI run on GitHub) remain open in the Phase 1 exit gate. Remaining Phase 1 guidance: record the Owner's later account/billing details, complete store/service account onboarding, clarify the payment-method scope (D-24) before any payment design, and keep the monorepo limited to apps/mobile and apps/api (no apps/web; `apps/admin` removed 27 Dec 2026 per D-35). Do not start Phase 4 or build the business database/backend until after the end-Phase 3 demo review and Phase 3 gate approval.
