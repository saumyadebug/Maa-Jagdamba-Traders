# Phase 0 — Asset Register and Account Onboarding Tracker

**Project:** Maa Jagdamba Traders — Mobile Application  
**Status:** Phase 0 complete 26 December 2026; remaining owner details and final assets tracked as follow-ups  
**Last updated:** 27 December 2026

## 1. Business content and assets

| Asset / information | Status | What we have / notes | Owner | Needed by |
|---|---|---|---|---|
| Business name | CONFIRMED | Maa Jagdamba Traders | Owner | Done |
| Business entity | CONFIRMED | Business entity (owner confirmed 26 December 2026); use for store/organisation accounts where eligible. | Owner | Done; verification details later |
| Business description | PLACEHOLDER APPROVED | Owner will update basics later. Developer drafts a short placeholder description for demo; owner replaces/approves before launch. | Owner / developer | Demo (placeholder); Phase 6 (final) |
| Phone numbers | CONFIRMED | 9798246752 and 9905401595; both numbers to be shown in app. | Owner | Done |
| WhatsApp number | CONFIRMED | Primary WhatsApp: **9798246752** (`https://wa.me/919798246752`). | Owner | Done |
| Staff names, role assignments and permissions | DUMMY APPROVED / REAL PENDING | Keep dummy staff names and roles for now; Owner updates real details and any permission changes later. Permission rules recorded in D-17/D-18/D-32. | Owner | Dummy for build/demo; Owner updates later |
| Email address | OPEN | Blank in info sheet. Needed for contact page, inquiry/quotation emails, password reset, privacy/grievance contact and store support/privacy URLs. Placeholder/test sender allowed for demo; owner will add details later. | Owner | Before Phase 6 email / Phase 8 stores |
| Business address and map pin | PENDING | “Later I will add the Google map location.” Required for contact page and store listing before launch. | Owner | Before Phase 6 sign-off / Phase 8 |
| Business hours | CONFIRMED | 6:00 am–9:00 pm, open all 7 days (revised from 8:00 pm, D-37). | Owner | Done |
| Logo and brand assets | PLACEHOLDER APPROVED | Temporary wordmark/placeholder approved for demo; real logo files required before launch. | Owner / developer | Demo (placeholder); Phase 6 (final) |
| Product catalogue (names, descriptions, brands, specs, prices, GST, stock) | DUMMY APPROVED / REAL PENDING | Dummy product data and stock approved for demo; owner supplies real catalogue, selling prices and GST rates later. | Developer (dummy); Owner (real) | Demo (dummy); Phase 6 (real) |
| Product photographs | DUMMY APPROVED / REAL PENDING | Dummy images approved for demo; owner supplies real product photos later. | Developer (placeholder); Owner (real) | Demo (placeholder); Phase 6 (real) |
| Business photographs | DUMMY APPROVED / REAL PENDING | Dummy images approved for demo; owner supplies real shop/warehouse/loading/delivery photos later. Staff consent needed if faces visible. | Developer (placeholder); Owner (real) | Demo (placeholder); Phase 6 (real) |
| Product brands | DUMMY APPROVED / REAL PENDING | Dummy brand names approved for demo; real brand names/logos and dealership evidence required before publishing claims. | Developer (dummy); Owner (real) | Demo; Phase 6 |
| Product units | CONFIRMED (defaults) | “Tailor” = **trolley**. Cement = bag; sand/crushed stone = trolley; steel/coils = kg or tonne; liquids = litre; bricks/blocks = piece; other products default unit as appropriate. | Owner / developer | Done for MVP; admin can set unit per product |
| Delivery information | DEFAULT ACCEPTED (general wording) | MVP states delivery charges and timeline depend on location; contact to confirm. Detailed areas/charges/pincodes later. | Owner | Demo; refine later |
| Payment methods information | NEEDS CLARIFICATION (D-24) | Owner says all types of payment methods should be available on app. Clarify informational listing of accepted offline methods vs in-app online payment collection/gateway. Current MVP build baseline has no payment gateway/checkout. | Owner | Clarify before Phase 4/5 payment design |
| Testimonials | NOT PROVIDED | Hidden until real, consented testimonials exist. No fabricated or placeholder testimonials. | Owner | Before launch if used |
| Gallery | DUMMY APPROVED / REAL PENDING | Dummy/placeholder images approved for demo; real photos later. | Developer (placeholder); Owner (real) | Demo; Phase 6 |
| FAQ / About Us / Delivery page content | PLACEHOLDER APPROVED FOR DEMO | Draft basic placeholder copy for demo; owner supplies/approves final copy before launch. | Developer / owner | Demo; Phase 6 |
| Privacy Policy, Terms and consent notice | DRAFTS REQUIRED | Drafts prepared for owner approval before launch; must match actual data collection (accounts, phone, optional email, inquiries, quotations, diagnostics). Legal adviser availability pending. | Developer / owner / legal adviser | Before launch / Phase 8 |
| Account deletion and privacy process | DEFAULT ACCEPTED | In-app account deletion; backend anonymisation/soft deletion; 24-month retention; no ad trackers; privacy/grievance contact = owner via business phone/email. | Owner + developer | Live before launch / documented Phase 4 |
| Quotation template and terms | PROVISIONAL ACCEPTED | Provisional rules for build/demo: `QTN-YYYY-NNNN` (+ `-R1` revisions), GST shown separately and added (prices tax-exclusive by default), 7-day default validity, half-up rounding, standard terms placeholder. Owner/CA confirms actual GST rates and terms before real quotations. | Owner / CA | Before real quotations (Phase 4/5) |
| Calculator assumptions | DEFERRED V1.1 | Calculators are out of MVP; retain assumptions/questions for V1.1 planning. | Owner / developer | V1.1 |
| Store listing assets | PENDING | App icon, screenshots, descriptions, privacy/support URLs and feature graphic; prepare in Phase 8. | Developer + owner approval | Phase 8 |

## 2. Account onboarding tracker

**Accepted stack/defaults (D-33):** Vercel, Neon or Supabase PostgreSQL in India region, Cloudinary, Resend or Amazon SES, Sentry + uptime monitor, Expo/EAS, GitHub remote. Free tiers first; no paid plan without owner approval.

**Ownership/billing structure (D-29, 26 December 2026):** Owner has a GitHub account; business is a business entity; billing owners will mainly be **3 people** (names/emails to be added later), and they may give permission to others based on need with full security (2FA, least privilege and audit).

| Service / account | Why needed | Owner / billing | Status | Notes |
|---|---|---|---|---|
| Apple Developer Program | iOS builds, TestFlight and App Store submission | Owner / 3 billing owners | OWNER DETAILS LATER — confirm existing account and start/create as business organisation | US$99/year. Business entity confirmed; organisation enrolment may need D-U-N-S number. Owner will add account/payment details later. |
| Google Play Console | Android distribution and closed testing | Owner / 3 billing owners | OWNER DETAILS LATER — confirm existing account and start/create as business organisation | US$25 one-time. Business entity confirmed; organisation account where eligible. New personal account 12-tester/14-day rule applies only if a personal account ends up used. |
| Expo / EAS | React Native builds, preview/dev builds, store submit, OTA updates | Owner / 3 billing owners / developer access | NOT STARTED — create in Phase 1 once owner details supplied | Free tier available; no paid plan without approval. |
| GitHub remote / organisation | Source control and CI | Owner (account exists) / developer access | ACCOUNT EXISTS — owner to add remote/org access | Owner confirmed GitHub account exists 26 December 2026. Local repo exists. |
| Vercel | Shared API hosting (the one app is not hosted on Vercel) | Owner / 3 billing owners / developer | NOT STARTED — create in Phase 1 | Staging first; production plan confirmed at Phase 8; no paid plan without approval. |
| PostgreSQL (Neon/Supabase) | New independent app database in India region | Owner / 3 billing owners / developer | NOT STARTED — create in Phase 1 | No existing database; create fresh dev/staging/prod after ownership/billing details recorded. |
| Cloudinary | Product/business images and quotation PDF storage | Owner / 3 billing owners / developer | NOT STARTED — create in Phase 1/4 | Free tier initially; verify pricing. |
| Transactional email (Resend / Amazon SES) | Inquiry acknowledgement, staff alerts, quotation emails, password reset | Owner / 3 billing owners / developer | NOT STARTED — create in Phase 4/6 | Needs business email/domain + SPF/DKIM/DMARC (D-30); safe test sender for demo. |
| Sentry + uptime monitor | Error tracking, performance and uptime alerts | Developer / owner billing | NOT STARTED — set up in Phase 1/4 | Free tiers first. |
| Domain / DNS | API URL, email sending domain, store links | Owner | OWNER DETAILS LATER (D-30) | No business email/domain provided yet; website/PWA domain not required in MVP. |

## 3. Owner to add later (tracked; non-blocking after Phase 0 gate)

1. **Payment-method scope (D-24):** confirm whether “all types of payment method” means accepted offline payment methods information or in-app online collection/gateway. No payment gateway in current MVP build baseline; clarify before Phase 4/5.
2. **Staff details (D-17/D-18):** real staff names, role assignments and any final permission updates. Dummy staff names/roles approved for build/demo.
3. **Accounts and billing (D-29/D-30):** names/emails/payment method for the 3 billing owners; existing Apple/Google/EAS/hosting accounts and organisation verification details (D-U-N-S if needed); business email address, domain and DNS access. Store/service account creation has not started; perform as first administrative Phase 1 onboarding once details arrive.
4. **Demo logistics (D-23):** format for the end-Phase 3 demo, reviewers, date and test devices; whether a second pilot after live integration is wanted.
5. **Legal/CA and final assets (D-14/D-34):** legal adviser availability for Privacy Policy/Terms/consent; CA/owner confirmation of GST rates/quotation terms; delivery timeline for final logo, real catalogue/prices, real photos and address/map pin before Phase 6 freeze.

**Phase 0 gate approved by Owner on 26 December 2026.** No Phase 1 code, environments or accounts have been created yet.
