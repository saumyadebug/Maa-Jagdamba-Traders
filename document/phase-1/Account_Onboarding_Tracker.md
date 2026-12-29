# Phase 1 — Account Onboarding Tracker

**Project:** Maa Jagdamba Traders — Mobile Application  
**Started:** 26 December 2026  
**Last updated:** 28 December 2026  
**Status:** Mostly onlined — GitHub CI passing (runs #1–#7), Vercel API preview live, Neon DB (Singapore) provisioned, first EAS preview APK built **and verified on the Owner's Android phone (29 December 2026)**, Sentry account + `mjt-mobile`/`mjt-api` projects created (29 December 2026), branch protection ruleset active on `main` (29 December 2026). Apple/Google accounts and billing owners remain owner-pending; no paid plan has been purchased.

> **Cost rule (D-33):** Free tiers first. **No paid plan, subscription, domain purchase or developer fee is paid without the Owner's prior approval.** Record the approving owner, date and amount before any purchase.
>
> **Security rule:** Never commit `.env` files, API keys, passwords, payment details, recovery codes or private keys. The Owner / billing owners should enable 2FA and share access through each provider's organisation/team invitation, not by sharing passwords.

## 1. Account ownership and access baseline (D-29)

- The business is a **business entity**; create accounts as business/organisation accounts where eligible.
- The Owner has a GitHub account; the local repository already has an `origin` remote. Branch protection on `main` confirmed active via the GitHub API on 29 December 2026 (ruleset `Protect main branch`, PR required). Organisation/team access still to be confirmed.
- Billing owners will mainly be **3 people**. They may delegate access to others based on need with 2FA, least privilege and audit.
- **Owner to supply:** names, emails and permission levels for the 3 billing owners; existing account details; payment methods; billing email; business email, domain and DNS access.

### Billing owners register (names pending from Owner)

| Slot | Name | Email | Services they own / can administer | Access granted to | 2FA confirmed |
|---|---|---|---|---|---|
| Billing owner 1 | Owner to supply | Owner to supply | Primary billing + Owner admin | — | — |
| Billing owner 2 | Owner to supply | Owner to supply | Backup billing + service admin | — | — |
| Billing owner 3 | Owner to supply | Owner to supply | Backup billing + service admin | — | — |

**Delegation rule:** grant the developer the minimum role needed (for example Developer/Member, not Billing or Owner) through each service's team/organisation feature. Record every delegated member here.

## 2. Service onboarding tracker

Status values: `OWNER-PENDING` (waiting for account/billing details or signup), `CONFIRM EXISTING` (Owner may already have an account), `LOCAL ONLY` (no cloud service yet), `LINKED LATER` (repository configuration ready, account link pending).

| # | Service / account | Why needed | Region / plan target | Billing owner(s) | Plan / tier (actual) | Renewal date | Status | Next owner/developer action |
|---|---|---|---|---|---|---|---|---|
| 1 | Apple Developer Program | iOS builds, TestFlight and App Store submission | Business/organisation enrolment where eligible | One of 3 billing owners (TBD) | Not purchased yet (indicative US$99/year) | TBD after enrolment | `CONFIRM EXISTING` / `OWNER-PENDING` | Owner confirms whether an existing account exists and supplies Apple ID/team access; paid enrolment needs Owner approval. Have D-U-N-S details ready if enrolling as an organisation. |
| 2 | Google Play Console | Android distribution and closed testing | Business/organisation enrolment where eligible | One of 3 billing owners (TBD) | Not purchased yet (indicative US$25 one-time) | n/a (one-time fee) | `CONFIRM EXISTING` / `OWNER-PENDING` | Owner confirms whether an existing account exists and supplies Play Console access; paid registration needs Owner approval. If a new personal account is used, plan the 12-tester / 14-day closed-test rule. |
| 3 | Expo / EAS | Cloud builds, internal preview builds, store submission and JS-only OTA updates | Free tier first; pay-as-you-go/paid only with approval | Billing owner TBD; developer needs build access | Expo Free — account `saumyaxpo` created 28 Dec 2026 (team `saumyaxpos-team`, both Owner role) | n/a (free plan) | `ACTIVE — FIRST APK BUILT (29 Dec 2026)` | Auth via `EXPO_TOKEN` stored in local `.env` (git-ignored; browser login blocked by localhost callback on this machine). `eas init` linked `@saumyaxpos-team/maa-jagdamba-traders` (project `c5381d4e-937d-404e-9aff-e0444256c0d8`). Preview APK build #1 failed (worklets 0.15.0 vs expo-modules-core 58.2.4); fixed by pinning reanimated 4.7.1 / worklets 0.13.3 / gesture-handler ~3.3.0 per Expo SDK 58 bundled versions. Build #2 `89b0ba8d` → **FINISHED**, ~86 MB APK artifact. iOS build still needs an Apple Developer account (owner decision). |
| 4 | GitHub organisation / remote | Source control, PR review, CI and branch protection | GitHub account exists; organisation/team TBD | Owner | Existing account; plan/tier not recorded | TBD | `ACTIVE — CI PASSING + PROTECTED (29 Dec 2026)` | `main` pushed and Actions runs #1–#7 all `success` (install → typecheck → lint → 20 tests → DB baseline → API build → Android/iOS bundles). Branch protection **ruleset** `Protect main branch` (id `30803430`) active since 29 Dec 2026: PR required, 0 approvals, merge/squash/rebase allowed; the required status check list is still empty (CI check to be selected). Still to do: organisation/team, developer write access if a second person joins. CI workflow is in `.github/workflows/ci.yml`. |
| 5 | Vercel | Hosting for the `apps/api` preview/staging/production | Free/Hobby first; no paid plan without approval | Billing owner TBD; developer needs project access | Hobby (Free) — created 28 Dec 2026 | n/a (free plan) | `ACTIVE — DEPLOYED` | Project imported from GitHub with root directory `apps/api`; production URL `https://maa-jagdamba-traders.vercel.app`. `GET /api/v1/health` verified 28 Dec 2026 → `HTTP 200` healthy JSON (`environment: production`). Single project only (no admin project, per D-35). Record the billing owner when the Owner supplies it. |
| 6 | Hosted PostgreSQL — Neon | Standalone dev/staging/production database | India preferred; **Neon has no Mumbai region — Singapore (`aws-ap-southeast-1`) chosen 28 Dec 2026 as the owner-approved fallback** | Owner (free plan) | Free ($0) — Neon Free: 1 GB/project, 100 CU-hours/mo, scale-to-zero | n/a (free plan) | `ACTIVE — PROVISIONED (28 Dec 2026)` | Project created in Singapore; pooled `DATABASE_URL` + `DIRECT_URL` stored in local `.env` only (git-ignored, never committed). `pnpm db:deploy` applied `20261226112033_init_baseline`, `db:seed` and `db:verify` green against the hosted DB. Next: add the same URLs as Vercel env vars when Phase 4 starts; revisit region/plan at launch (D-33 — true India data residency would need a paid tier, owner approval required). |
| 7 | Cloudinary | Product/business images (Phase 4+) and quotation PDF storage | Free tier initially | Billing owner TBD | Not selected yet | TBD after signup | `OWNER-PENDING` | Owner creates account; developer records cloud name and API credentials in the environment variable store (not in Git). Not required for Phase 1 runtime. |
| 8 | Transactional email — Resend or Amazon SES | Inquiry acknowledgement, staff alerts, quotation emails, password reset | Free tier / low volume; needs authenticated sending domain | Billing owner TBD | Not selected yet | TBD after signup | `OWNER-PENDING` | Owner supplies business email/domain and DNS access (D-30); developer configures SPF/DKIM/DMARC in Phase 4/6. A safe test sender may be used for demo only. |
| 9 | Sentry | Error/performance monitoring for the mobile app and API | Free tier first; 2 projects (mobile/api) | Developer / billing owner TBD | Sentry Free — account created 29 Dec 2026 (data storage: US) | n/a (free plan) | `ACTIVE — PROJECTS CREATED (29 Dec 2026)` | Owner created `mjt-mobile` (React Native) and `mjt-api` (Node.js) projects. SDK wiring is scheduled for later phases; only `SENTRY_DSN_*` placeholders exist in `.env.example` now. |
| 10 | Uptime monitor | Alert when the API is unavailable | Free tier first | Billing owner TBD | Not selected yet | TBD after signup | `OWNER-PENDING` | Configure after Phase 8 preview/staging URLs exist. Record the alert recipient (developer + Owner). |
| 11 | Domain / DNS | API URL, email sending domain, store links | Existing domain if Owner has one; no purchase without approval | Owner | Not supplied | TBD | `OWNER-PENDING` | Owner supplies domain/DNS access and business email (D-30). A domain or website is **not** required for the Phase 1 local foundation. No website/PWA hosting is in scope. |
| 12 | Local Docker PostgreSQL (development verification) | Phase 1 local migration/seed verification | Local only: `postgres:17-alpine` via `compose.yaml` | Developer | Local container, no cost | n/a | `LOCAL ONLY` | Used for Phase 1 verification. Not a hosted dev/staging/production environment; see Verification Report. |

## 3. Account setup checklist (owner + developer)

- [ ] Owner supplies names/emails for the 3 billing owners and who can approve paid plans.
- [ ] Owner confirms existing Apple Developer / Google Play accounts, or creates business accounts where eligible. (Vercel done 28 Dec 2026; GitHub push + CI verified; **EAS/Expo done — account + first APK 29 Dec 2026**; Neon done 28 Dec 2026.)
- [ ] Owner supplies business email, domain/DNS access and preferred email provider (D-30).
- [ ] All accounts use 2FA; recovery codes are stored securely by the Owner/billing owners, not in the repository.
- [ ] Developer access is granted through team/organisation invitations with least privilege.
- [ ] For each service, record actual plan/tier, monthly or annual cost, renewal date and billing owner in the table above.
- [ ] No paid plan is enabled until the Owner records written approval in the table below.

### Paid-plan approval log

| Service | Requested plan / cost | Requested by | Approved by Owner? | Date | Notes |
|---|---|---|---|---|---|
| _None_ | No paid plan requested or approved in Phase 1 | — | — | — | Free tiers/local setup only |

## 4. Commands the Owner / developer should run at onboarding time

Run these from the repository root in **PowerShell** only when the relevant account exists and the Owner has approved any paid signup. They are safe status checks first; sign-in commands open the provider's normal browser flow.

```powershell
# GitHub: confirm login and remote, then push a branch / open a PR to run CI
gh auth status
git remote -v

# Expo / EAS: sign in, then link the Expo project (writes the EAS project ID to apps/mobile/app.json)
cd apps\mobile
npx eas-cli@latest whoami
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --profile preview --platform android
npx eas-cli@latest build --profile preview --platform ios
cd ..\..

# Vercel: link/deploy the API as a preview project (single-app decision: no admin project)
cd apps\api
npx vercel@latest whoami
npx vercel@latest login
npx vercel@latest link
npx vercel@latest
cd ..\..

# Hosted PostgreSQL — DONE 28 Dec 2026 (Neon Singapore; URLs live in local .env only)
pnpm db:deploy
pnpm db:seed
pnpm db:verify
```

Notes:
- On Windows, **iOS builds run in the EAS cloud**; no local Mac is required. A physical iPhone (iOS 16.4+) is still needed for device verification/TestFlight.
- Vercel project root directory must be set to `apps/api`. Do not deploy `apps/mobile` as a web app; there is no Web/PWA build and no separate admin dashboard (one app for all roles).
- Do not run real-customer seed data in production. The Phase 1 seed is a non-production placeholder guard.

## 5. Current blocking status

Nothing in this tracker blocks local Phase 1 implementation or CI. These items block only the **Phase 1 exit gate** parts that need external accounts/devices:

1. Owner account/billing details for Apple, Google and GitHub organisation access (Vercel, Neon and EAS/Expo created 28–29 Dec 2026).
2. ~~EAS project linking + preview build completion.~~ **Done 29 December 2026** — project `@saumyaxpos-team/maa-jagdamba-traders` linked; Android preview build `89b0ba8d` **FINISHED** with an ~86 MB APK artifact (after pinning Expo SDK 58 native dep versions).
3. ~~Vercel preview URL for the API with a healthy `/api/v1/health`.~~ **Done 28 December 2026** — `https://maa-jagdamba-traders.vercel.app/api/v1/health` returns healthy JSON.
4. ~~Hosted PostgreSQL~~ **Done 28 December 2026** — Neon Free, Singapore (`aws-ap-southeast-1`); `DATABASE_URL`/`DIRECT_URL` in local `.env` (never committed); `pnpm db:deploy && pnpm db:seed && pnpm db:verify` all green against the hosted DB.
5. ~~Physical Android and iPhone verification of the one app (role chooser → Customer / Staff & owner areas).~~ **Android done 29 December 2026** — preview APK `89b0ba8d` installed and tested on the Owner's phone (role chooser + both role areas working). iPhone check still pending an Apple Developer account (Phase 8 decision).

Until the Owner supplies those, the repository stays on local/free setup and these items remain `OWNER-PENDING`. D-24 (payment-method clarification) is unrelated to Phase 1 accounts and remains open for Phase 4/5 design.
