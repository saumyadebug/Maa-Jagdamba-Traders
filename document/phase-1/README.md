# Phase 1 — Foundation and Project Setup (Tracker)

**Project:** Maa Jagdamba Traders — Mobile Application
**Started:** 26 December 2026
**Last updated:** 29 December 2026
**Status:** Phase 1 exit gate **closed** (29 December 2026) — local foundation verified, GitHub CI passing (runs #1–#7), Vercel API preview live, hosted Neon database (Singapore) provisioned, first EAS Android preview APK built and verified on the Owner's physical Android phone, Sentry account + both projects created, branch protection ruleset active on `main` (PR required). Deferred/owner-pending paperwork: billing details in the onboarding tracker (non-blocking), iPhone check (Apple account, Phase 8)
**Source:** Plan v1.2 §Phase 1 work items and acceptance criteria; Phase 0 gate approved 26 December 2026.

> **Scope change (owner decision, 27 December 2026):** one Android + iOS app serves customers, staff and the owner — each role sees only its own screens after login. The separate `apps/admin` dashboard was removed; management screens now live inside `apps/mobile` (`app/customer/`, `app/staff/`). `apps/api` stays as the shared backend. This supersedes the "responsive admin dashboard" wording in the Blueprint/Plan/Phase 0 papers (recorded as D-35 in `document/phase-0/Decision_Register.md`).

> The Phase 1 exit gate is **closed as of 29 December 2026**. Subphases 1.1–1.6 are verified locally with evidence in `Verification_Report.md`; subphase 1.7 owner items are cleared (CI runs #1–#7 green, Vercel preview live, Neon DB provisioned, EAS APK built + tested on the Owner's Android phone, Sentry projects created, branch protection ruleset `Protect main branch` active with PR required). Two items deliberately stay open: **billing details** in `Account_Onboarding_Tracker.md` (paperwork, non-blocking, no paid plan purchased) and the **iPhone check** (paid Apple Developer account, owner decision at Phase 8).

## Working papers

| File | Purpose |
|---|---|
| `Owner_Setup_Runbook.md` | Windows PowerShell quick start for the Owner, phone tests, GitHub/Vercel/EAS/Neon onboarding, troubleshooting and the exit-gate checklist. |
| `Account_Onboarding_Tracker.md` | Services, owners, billing and paid-plan approval log; every account status is `OWNER-PENDING`. |
| `Release_and_EAS_Policy.md` | EAS profiles, runtime version policy, OTA rules and environments. |
| `Verification_Report.md` | Actual local verification evidence (commands run and results) for subphases 1.1–1.6. |

## Subphase status

| # | Subphase | Status | Evidence / notes |
|---|---|---|---|
| 1.1 | Monorepo and tooling foundation (pnpm 12 workspace, Node 24.13.1 via `.nvmrc`, strict TS, ESLint 10, Prettier, Husky + lint-staged, commitlint, PR/issue templates, `.editorconfig`, `.gitattributes`) | **Local complete — verified** | `pnpm install --frozen-lockfile`, `pnpm format:check`, Husky hooks resolve (`.husky/_`), commitlint accepts valid / rejects invalid messages. |
| 1.2 | Shared packages: `packages/shared` (constants, roles, statuses, units, INR/IST formatting, API envelopes), `packages/validation` (Zod), `packages/config` (TS/ESLint/Prettier presets), `packages/db` (Prisma 7 baseline, `prisma.config.ts`, `@prisma/adapter-pg` client, seed + verify scripts) | **Local complete — verified** | Typecheck/lint/test green in all four packages; Prisma client generated at `packages/db/src/generated/prisma` (git-ignored). |
| 1.3 | `apps/mobile` — Expo SDK 58 (React Native 0.88, React 19) blank TS converted to Expo Router structure; `app.json` (name/slug/scheme/icon/splash/tablet/bundle IDs/adaptive icon/typed routes/runtime version), `eas.json` (development/preview/production), `metro.config.js`, branded placeholder assets; **no Web/PWA** | **Local complete — verified** | `expo config --type public` OK; `expo-doctor` **20/20 checks passed**; `pnpm bundle:mobile` exported Android + iOS JS bundles; Jest + RNTL baseline test passes. |
| 1.4 | `apps/mobile` role areas: single-app structure with `lib/roles.ts` (customer/staff/owner), role chooser home screen, `app/customer/` and `app/staff/` placeholder areas; `apps/api` — Next.js 16 Route Handlers with `GET /` and `GET /api/v1/health` (versioned, `force-dynamic`, no-store). **`apps/admin` removed 27 Dec 2026** per the single-app owner decision | **Local complete — verified** | `pnpm build` green for the API; role areas covered by Jest tests (roles helper + screen tests); health endpoint answers `HTTP 200` with the JSON envelope. |
| 1.5 | Environments and database baseline: `.env.example`, `compose.yaml` (PostgreSQL 17, hosted Neon DB Singapore), baseline Prisma migration, placeholder seed, `db:verify` | **Complete — local Docker + hosted Neon verified** | Migration `20261226112033_init_baseline` applied; `db:seed` → `setup.baseline = phase-1-ready`; `db:verify` → `public base tables=2`. Hosted Neon Singapore DB provisioned and verified 28 Dec 2026 (Neon has no Mumbai region — owner-approved D-33 fallback). |
| 1.6 | CI and documentation: `.github/workflows/ci.yml` (install → generate → typecheck → lint → test → Postgres baseline deploy/seed/verify → API build → Android + iOS bundles; **no web export**), PR/issue templates, root `README.md`, Phase 1 docs, EAS/OTA policy | **Local complete — verified (commands only)** | All CI steps reproduced locally and green. The workflow itself runs on GitHub only after the Owner pushes a branch/PR — **owner-pending**. |
| 1.7 | Owner-pending exit-gate items: GitHub remote/CI run + branch protection, Vercel API preview, EAS account link + preview build, hosted PostgreSQL, physical Android + iPhone verification, account/billing details in the onboarding tracker, Sentry project placeholders, paid-plan approvals | **Cleared — 29 Dec 2026: CI green (runs #1–#7), Vercel API preview live, Neon DB provisioned, EAS preview APK built and verified on the Owner's Android phone, Sentry projects created, branch protection ruleset active; only billing paperwork + iPhone (Phase 8) remain** | Done: GitHub push + CI, Vercel `https://maa-jagdamba-traders.vercel.app/api/v1/health` healthy, Neon Singapore DB migrated + seeded + verified, EAS project `@saumyaxpos-team/maa-jagdamba-traders` linked, preview APK built (build `89b0ba8d`) and **tested on a physical Android phone — role chooser → Customer / Staff & owner areas confirmed working (D-35 proven on hardware)**, Sentry account + `mjt-mobile`/`mjt-api` projects, **branch protection ruleset `Protect main branch` (id `30803430`) active — PR required, 0 approvals** (CI status check still to be selected in the ruleset). Remaining: billing details (paperwork), iPhone check (Apple Developer, Phase 8). Commands are documented in `Owner_Setup_Runbook.md` (Parts B–C) and `Account_Onboarding_Tracker.md` §4. |

## Exit gate checklist (Plan §Phase 1 acceptance criteria)

- [x] Clean clone installs and runs with documented commands on Windows (PowerShell) — reproduced locally: frozen install, checks, DB deploy/seed/verify, API health, role-based app areas.
- [x] Blank app opens on a **physical Android device** with working navigation — **verified 29 Dec 2026**: EAS preview APK `89b0ba8d` installed on the Owner's Android phone; role chooser → Customer / Staff & owner areas confirmed working.
- [ ] Blank app opens on an **iPhone** — needs an Apple Developer account (owner decision, Phase 8); iOS build runs in the EAS cloud once the account exists.
- [x] API **preview URL** loads and `/api/v1/health` returns healthy JSON — local URL verified; **Vercel production preview verified 28 Dec 2026**: `https://maa-jagdamba-traders.vercel.app/api/v1/health` → `HTTP 200` healthy JSON (Hobby/free plan, root directory `apps/api`, single project per D-35).
- [x] **CI passes** on GitHub; no secrets or `.env` files committed — Actions runs #1–#7 on `main` all completed with conclusion **success** (latest `7f18c94`, 29 Dec 2026), every step green; branch protection ruleset requires a PR before merging.
- [x] **EAS preview build starts successfully** — Expo account `saumyaxpo` created, project `@saumyaxpos-team/maa-jagdamba-traders` linked (`extra.eas.projectId` in `apps/mobile/app.json`), and the first Android preview APK built successfully on EAS on 29 Dec 2026 (build `89b0ba8d`, ~86 MB). iOS build still needs an Apple Developer account (owner decision).
- [x] No `apps/web`, no separate admin dashboard, no Web/PWA export or website integration exists in the monorepo (one app for all roles).
- [x] README test steps are clear enough for the owner/developer to repeat on a fresh machine (root `README.md` + runbook).
- [ ] Account onboarding tracker records Owner-supplied account/billing details (billing owners, plan/tier, renewal dates) — tracker created and service rows updated (GitHub/Neon/Vercel/Expo-EAS/Sentry active); billing-owner names and Apple/Google rows still `OWNER-PENDING` (**non-blocking paperwork — no paid plan purchased**).

## Guardrails carried from Phase 0

- D-24 (payment methods, “all types of payment method should be available on that app”) remains **open** — no payment gateway/checkout or payment design in Phase 1.
- No Phase 4 business database/backend feature work before the end-Phase 3 demo review and Phase 3 gate approval.
- Free tiers first; **no paid plan without Owner approval** (approval log in `Account_Onboarding_Tracker.md`).
- All changes for this phase are left **uncommitted** until the Owner asks to commit.
