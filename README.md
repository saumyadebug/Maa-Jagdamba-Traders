# Maa Jagdamba Traders — Mobile App Monorepo

One Android + iOS app (Expo / React Native) for customers, staff and the owner — role-based screens after login — plus one shared API (Next.js Route Handlers) with a single PostgreSQL database.

**Current phase:** Phase 1 — Foundation and Project Setup (local foundation verified 26 December 2026; owner-pending cloud/device items open). See [`document/phase-1/README.md`](document/phase-1/README.md).

## Stack

| Layer       | Choice                                                                                                                                               |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monorepo    | pnpm 12.31.0 workspaces, Node 24.13.1 (`.nvmrc`)                                                                                                     |
| The one app | Expo SDK 58, React Native 0.88, React 19, Expo Router, TypeScript (Android + iOS only — **no Web/PWA**); customer + staff/owner areas by role        |
| API         | Next.js 16 Route Handlers, versioned `/api/v1/*`                                                                                                     |
| Database    | PostgreSQL 17 (local Docker; hosted Neon/Supabase India region later), Prisma 7 + `@prisma/adapter-pg`                                               |
| Shared code | `packages/shared` (constants/formatting), `packages/validation` (Zod), `packages/config` (TS/ESLint/Prettier presets), `packages/db` (schema/client) |
| Quality     | TypeScript strict, ESLint 10, Prettier, Vitest (+ Jest/React Native Testing Library for mobile), Husky + lint-staged, commitlint, GitHub Actions CI  |

## Repository layout

```
apps/
  mobile/    the one app: customer area + staff/owner area (Expo Router, Android + iOS)
  api/       Next.js API (shared by every role of the mobile app)
packages/
  shared/     constants, roles, statuses, units, INR/IST formatting, API envelopes
  validation/ Zod schemas
  config/     shared tsconfig / ESLint / Prettier presets
  db/         Prisma schema, migrations, seed + verify scripts
document/     Phase 0 and Phase 1 working papers (planning source of truth)
design-previews/  static design previews (untracked)
```

There is intentionally **no `apps/web`** and no separate admin dashboard: staff and the owner use the same app as customers, with each role seeing only its own screens (owner decision, 27 December 2026). No Web/PWA export and no website integration (Phase 0 decision).

## Prerequisites (Windows PowerShell)

1. **Node.js 24.13.1** — `nvm use` (nvm-windows) or install from nodejs.org (Node ≥ 24.3 required).
2. **pnpm 12.31.0** — `npm install -g pnpm@12.31.0`.
3. **Docker Desktop** — for the local PostgreSQL 17 database.
4. Git.

## Quick start

```powershell
# 1. Install dependencies (creates node_modules, generates Prisma client)
pnpm install

# 2. Environment file (local defaults already match compose.yaml)
Copy-Item .env.example .env

# 3. Start the local database
docker compose up -d db

# 4. Apply the baseline migration, seed and verify
pnpm db:deploy
pnpm db:seed
pnpm db:verify        # expected: DB verify OK: setup.baseline=phase-1-ready; public base tables=2

# 5. Quality checks
pnpm typecheck
pnpm lint
pnpm test

# 6. Run the apps (separate terminals)
pnpm dev:api          # http://localhost:3001  → http://localhost:3001/api/v1/health
pnpm dev:mobile       # Expo dev server (scan QR with Expo Go on the phone)
```

Open the app and tap **Customer** or **Staff & owner** — the single app shows each role its own area (placeholders in Phase 1; real screens in Phases 3 and 5).

## Commands

| Command                                    | What it does                                    |
| ------------------------------------------ | ----------------------------------------------- |
| `pnpm dev:api` / `dev:mobile`              | Start the API (3001) or the Expo app            |
| `pnpm build`                               | Production build of the API                     |
| `pnpm typecheck` / `lint` / `test`         | Run checks in every workspace package           |
| `pnpm bundle:mobile`                       | Export Android + iOS JS bundles (`expo export`) |
| `pnpm format` / `format:check`             | Prettier write / check                          |
| `pnpm db:generate`                         | Regenerate the Prisma client                    |
| `pnpm db:migrate --name <name>`            | Create + apply a development migration          |
| `pnpm db:deploy`                           | Apply migrations (deploy mode)                  |
| `pnpm db:seed` / `db:verify` / `db:studio` | Seed, health-check, or browse data              |

## Environment variables

All templates live in [`.env.example`](.env.example); copy it to `.env` (git-ignored). Key values:

- `DATABASE_URL` / `DIRECT_URL` — local Docker defaults point at `127.0.0.1:5432/mjt_dev`; hosted India-region URLs come later (owner-pending).
- `EXPO_PUBLIC_API_BASE_URL` — mobile → API base (the one app is the only client).
- Never commit `.env` or real secrets.

## CI

`.github/workflows/ci.yml` runs on pull requests: frozen install → Prisma generate → typecheck → lint → tests → baseline Postgres deploy/seed/verify → API build → Android + iOS bundles. There is **no web export job**. Every step has been reproduced locally (see [`document/phase-1/Verification_Report.md`](document/phase-1/Verification_Report.md)); the first real CI run happens once the repo is pushed and a PR is opened (owner-pending).

## Mobile builds (EAS)

Profiles are defined in `apps/mobile/eas.json` (`development`, `preview`, `production`) with `runtimeVersion.policy: appVersion` and OTA limited to JS/assets — policy details in [`document/phase-1/Release_and_EAS_Policy.md`](document/phase-1/Release_and_EAS_Policy.md). EAS account linking and preview builds are owner-pending; commands are in [`document/phase-1/Owner_Setup_Runbook.md`](document/phase-1/Owner_Setup_Runbook.md).

## Scope guardrails (Phase 0 decisions)

- One Android + iOS app for customers, staff and the owner (no separate admin dashboard, no `apps/web`); Web/PWA deferred to V1.1; no website integration.
- No payment gateway/checkout — D-24 (payment methods) is still awaiting Owner clarification.
- No business database/backend feature work before the end-Phase 3 demo review (first demo: end of Phase 3, dummy data).
- Free tiers first; no paid plan without Owner approval.

## Documentation

| Document                                                                             | Purpose                                                                         |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| [`document/phase-0/How_It_Works_Guide.md`](document/phase-0/How_It_Works_Guide.md)   | Easy-language guide to how the project works                                    |
| [`document/phase-0/README.md`](document/phase-0/README.md)                           | Phase 0 decisions, working papers and gate record                               |
| [`document/phase-1/README.md`](document/phase-1/README.md)                           | Phase 1 tracker and exit-gate checklist                                         |
| [`document/phase-1/Owner_Setup_Runbook.md`](document/phase-1/Owner_Setup_Runbook.md) | Owner's step-by-step setup and verification runbook                             |
| `document/*.docx`                                                                    | Project Blueprint and Phase-Wise Development Plan (authoritative planning docs) |
