# Phase 1 — Local Verification Report

**Date:** 26 December 2026 (initial foundation); re-verified 27 December 2026 after the single-app scope change; cloud checks added 28 December 2026; EAS build verification added 29 December 2026
**Environment:** Windows 11 (PowerShell), Node v24.13.1 (`.nvmrc`), pnpm 12.31.0, Docker Desktop 29.9.2 (PostgreSQL 17-alpine), Git 2.52.0
**Scope:** Subphases 1.1–1.6 (local foundation). Owner-pending items (1.7) are **not** verified here and remain open.
**Note:** Sections 1–6 are actual local command output from this session. Section 7 records the cloud checks completed on 28 December 2026 after the Owner created the accounts. EAS, the hosted database and physical-device checks remain unverified.
**Scope change (27 December 2026):** owner chose **one Android + iOS app for customers, staff and the owner**; `apps/admin` was removed and role areas (`app/customer/`, `app/staff/`, `lib/roles.ts`) were added to `apps/mobile`. All checks below were re-run after that change.

## 1. Quality checks (root scripts)

| Command | Result | Evidence |
|---|---|---|
| `pnpm install --frozen-lockfile` | **PASS** | “Lockfile is up to date, resolution step is skipped”; lockfile passes supply-chain policies (regenerated after removing `apps/admin`). |
| `pnpm typecheck` | **PASS** | 6 projects typecheck: config, shared, validation, db, mobile, api — all `Done`. |
| `pnpm lint` | **PASS** | ESLint 10.17.0 across config/shared/validation/db/api + `expo lint` for mobile — all `Done`. |
| `pnpm test` | **PASS** | 20 tests green: shared 8, validation 4, api 2, mobile 6 (Jest + React Native Testing Library: SetupChecklist 2, roles helper 4). |
| `pnpm format:check` | **PASS** | “All matched files use Prettier code style!”. |
| `pnpm peers check` | **PASS** | “No peer dependency issues found” (after widening eslint peer ranges for `eslint-config-next` 16 plugins via `pnpm-workspace.yaml` overrides). |

## 2. Builds and bundles

| Command | Result | Evidence |
|---|---|---|
| `pnpm build` (api) | **PASS** | Next.js 16.5.3 (Turbopack): API compiled successfully, TypeScript passed. API routes: `/`ƒ, `/api/v1/health`ƒ. (The admin build was removed with `apps/admin` on 27 Dec 2026.) |
| `pnpm bundle:mobile` | **PASS** | `expo export` produced `dist/android` and `dist/ios`; iOS Hermes bundle `entry-d00c4ea349d36d241c2cefb675b365d8.hbc` (2.5 MB) with the new role-area screens; Android bundle exported with assets. |

## 3. Mobile (Expo SDK 58) validation

| Command | Result | Evidence |
|---|---|---|
| `expo config --type public` | **PASS** | Valid config: slug `maa-jagdamba-traders`, scheme `maajagdamba`, platforms `ios`+`android` (no web), SDK 58.0.0, `runtimeVersion.policy: appVersion`, iOS `com.maajagdambatraders.app`, Android `com.maajagdambatraders.app`, plugins expo-router/splash/font/status-bar. |
| `npx expo-doctor@latest` | **PASS** | “Running 20 checks on your project… **20/20 checks passed. No issues detected!**” |
| `pnpm --filter @mjt/mobile test` | **PASS** | Jest + jest-expo + RNTL: `Test Suites: 2 passed, Tests: 6 passed` (SetupChecklist 2, `lib/roles.ts` 4). |

## 4. Database baseline (local Docker)

| Step | Result | Evidence |
|---|---|---|
| `docker compose up -d db` | **PASS** | Container `mjt-postgres-dev` (postgres:17-alpine) status `Up (healthy)` on `127.0.0.1:5432`. |
| `pnpm db:migrate --name init_baseline` | **PASS** | Created and applied `prisma/migrations/20261226112033_init_baseline/`; “Your database is now in sync with your schema.” |
| `pnpm db:seed` | **PASS** | `Seed OK: setup.baseline = phase-1-ready`. |
| `pnpm db:verify` | **PASS** | `DB verify OK: setup.baseline=phase-1-ready; public base tables=2` — tables: `_prisma_migrations`, `system_settings` (confirmed with `psql \dt`). Matches the runbook's expected output. |

## 5. Runtime smoke tests (local dev servers)

| Check | Result | Evidence |
|---|---|---|
| `pnpm dev:api` → `GET http://127.0.0.1:3001/api/v1/health` | **PASS** | `HTTP 200` → `{"data":{"status":"ok","service":"api","version":"v1","environment":"development","timestamp":"2026-12-26T11:22:53.586Z"}}` (shared envelope from `@mjt/shared`). |
| Single-app role areas (27 Dec) | **PASS** | `apps/mobile` renders the role chooser home (`Customer` / `Staff & owner` cards) plus `app/customer/` and `app/staff/` placeholder screens; navigation registered in `app/_layout.tsx`; covered by `lib/roles.test.ts` (4 tests) and the bundle export below. |

## 6. Repository hygiene and tooling

| Check | Result | Evidence |
|---|---|---|
| Husky hooks | **PASS** | `git config core.hooksPath` → `.husky/_`; `.husky/pre-commit` and `.husky/commit-msg` exist. |
| commitlint | **PASS** | `chore: test message` accepted; `bad message` rejected (`type may not be empty`). |
| Secrets | **PASS** | `.env` is git-ignored (created locally from `.env.example` for verification); no credentials in tracked files. |
| Scope guardrails | **PASS** | No `apps/web`, no separate admin dashboard (removed 27 Dec per single-app decision), no Web/PWA export config, no payment/checkout code, no Phase 4 backend feature work. |
| `git status` | **COMMITTED & PUSHED 28 Dec 2026** | Commit `7c6c426` "feat: phase 1 foundation with single-app role structure" (102 files) pushed to `origin/main` with hooks green (lint-staged Prettier + commitlint). Pre-existing untracked `design-previews/` preserved; no `.env` or secrets tracked. |

## 7. Cloud checks (28 December 2026)

| Check | Result | Evidence |
|---|---|---|
| GitHub push + CI on GitHub Actions | **PASS** | Commit `7c6c426` pushed to `origin/main`; run #1 `CI` → `completed / success` (13 steps: install, Prisma generate, typecheck, lint, 20 tests, PostgreSQL baseline deploy/seed/verify, API build, Android + iOS bundles). `github.com/saumyadebug/Maa-Jagdamba-Traders/actions/runs/52303410757` |
| Vercel API preview | **PASS** | `https://maa-jagdamba-traders.vercel.app/api/v1/health` → `HTTP 200` `{"data":{"status":"ok","service":"api","version":"v1","environment":"production","timestamp":"2026-12-28T14:43:25.562Z"}}` — Hobby/free plan, root directory `apps/api`, one project only (D-35). |
| Local Docker DB re-verified (28 Dec) | **PASS** | Container `mjt-postgres-dev` `healthy`; `pnpm db:verify` → `setup.baseline=phase-1-ready; public base tables=2`; `pnpm db:seed` → `Seed OK`. |
| Hosted PostgreSQL — Neon Singapore (28 Dec) | **PASS** | `pnpm db:deploy` applied `20261226112033_init_baseline` to `ep-damp-forest-brtybbqb(-pooler).c-6.ap-southeast-1.aws.neon.tech/neondb`; `db:seed` → `Seed OK`; `db:verify` → `setup.baseline=phase-1-ready; public base tables=2`. Connection strings live in local `.env` only (verified git-ignored). Neon has no Mumbai region — Singapore is the owner-approved D-33 fallback. |
| Vercel function region pinned to `sin1` | **SET** | `apps/api/vercel.json` sets `regions: ["sin1"]` so API functions run in the same region as the Neon database (default would be Washington D.C.); applies from the next deployment. |
| Expo/EAS account + project link (29 Dec) | **PASS** | `eas whoami` → `saumyaxpo` (Owner) authenticated via `EXPO_TOKEN` from local `.env`. `eas init` created `@saumyaxpos-team/maa-jagdamba-traders` (project `c5381d4e-937d-404e-9aff-e0444256c0d8`) and wrote `extra.eas.projectId` + `owner` into `apps/mobile/app.json`. |
| EAS Android preview build (29 Dec) | **PASS (after 1 fix)** | Build #1 `53113634` → `ERRORED` (`EAS_BUILD_UNKNOWN_GRADLE_ERROR`): `StableApi.h` `#error` because pnpm auto-installed `react-native-worklets@0.15.0` (peer of expo-router) which `expo-modules-core@58.2.4` cannot compile against. Fixed by pinning Expo SDK 58 bundled versions (`reanimated 4.7.1`, `worklets 0.13.3`, `gesture-handler ~3.3.0` — read from `expo/bundledNativeModules.json`). Build #2 `89b0ba8d` (commit `7a44b2c`) → **`FINISHED`**, APK artifact `~86 MB` served `HTTP 200` from `expo.dev/artifacts/eas/…`. |
| GitHub CI runs #2–#4 (29 Dec) | **PASS** | Runs on `d890569`, `59fb21a`, `7a44b2c` all `completed / success` — 4 green runs total on `main`. |
| Physical Android device test (29 Dec) | **PASS** | Owner installed EAS preview APK `89b0ba8d` (~86 MB) on their Android phone; **role chooser loads and both role areas (Customer, Staff & owner) open and work** — D-35 single-app role structure verified on real hardware. |

## 8. Not verified here (owner-pending, see `README.md` subphase 1.7)

- iOS EAS build / TestFlight (needs a paid Apple Developer account — owner decision, not required for the Phase 1 exit gate).
- Physical iPhone verification (the Android phone test passed 29 Dec 2026; iOS needs an Apple Developer account — owner decision, Phase 8).
- Account/billing details in `Account_Onboarding_Tracker.md` (Apple/Google rows still pending; no paid plan purchased).
- CI triggered by an actual pull request (run #1 executed on a push to `main`; future PRs run the same workflow).
- Vercel function region `sin1` (`apps/api/vercel.json`) — takes effect from the next deployment; not yet re-verified live.
