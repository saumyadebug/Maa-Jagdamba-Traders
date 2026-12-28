# Phase 1 — Owner Setup Runbook (Windows PowerShell)

**Project:** Maa Jagdamba Traders — Mobile Application
**Last updated:** 27 December 2026
**Who this is for:** The Owner (or a developer on a fresh Windows PC) who wants to run, test and later connect the Phase 1 foundation.

Everything below is run from **PowerShell** in the repository folder. Copy one small block at a time. If a step says “expected”, compare your output before moving on.

> **Current status:** The local foundation has been built and tested on the developer's Windows PC. The cloud account steps in Part C, the physical-phone checks in Part B and the Vercel/EAS previews are **owner-pending** — they need your accounts/devices. Do not buy any paid plan without your own written approval; free tiers are enough to start.
>
> **Payment scope (D-24) reminder:** The app does **not** include a payment gateway/checkout in the MVP baseline. “All types of payment method” still needs clarification before any payment design. Nothing in Phase 1 handles payments.

---

## Part A — Open the folder and run the foundation locally

### A1. Open PowerShell in the project folder

In File Explorer, open `Maa-Jagdamba-Traders`, click the address bar, type `powershell`, and press Enter. Or use:

```powershell
cd $HOME\OneDrive\Desktop\Maa-Jagdamba-Traders
```

Check you are in the right place:

```powershell
Get-ChildItem
```

Expected: you see `apps`, `packages`, `document`, `package.json`, `pnpm-workspace.yaml`, `compose.yaml`.

### A2. Check Node.js and pnpm

```powershell
node --version
pnpm --version
git --version
docker --version
```

Expected:
- Node is **v24.x** (the repo pins `24.13.1` in `.nvmrc`; minimum supported is 24.3.0).
- pnpm is **12.31.0** (pinned in `package.json` as `packageManager`).
- Git and Docker Desktop are installed.

**If `pnpm` is not recognised** (fresh PC), install the pinned version once:

```powershell
npm install -g pnpm@12.31.0
pnpm --version
```

If `node` is missing, install Node.js 24 LTS from <https://nodejs.org/> and reopen PowerShell.

### A3. Create your local environment file

`.env` is private and ignored by Git. `.env.example` is the safe template.

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Do not commit `.env`. The local values are for development only; real credentials go into Vercel/hosting settings later.

### A4. Start the local PostgreSQL database (Docker)

Open Docker Desktop once if it iis not running. Then:

```powershell
docker compose up -d db
docker compose ps
```

Expected: `mjt-postgres-dev` is running and healthy on `127.0.0.1:5432`.
To stop it later: `docker compose down` (data stays in the `mjt_postgres_data` volume).

### A5. Install packages and prepare the database

```powershell
pnpm install
pnpm db:generate
pnpm db:deploy
pnpm db:seed
pnpm db:verify
```

What these do:
- `pnpm install` — downloads all workspace packages (one shared `pnpm-lock.yaml`).
- `pnpm db:generate` — generates the Prisma 7 typed client from `packages/db/prisma/schema.prisma`.
- `pnpm db:deploy` — applies the committed baseline migration to PostgreSQL.
- `pnpm db:seed` — inserts the safe placeholder `setup.baseline` row (refuses to run in production).
- `pnpm db:verify` — checks the table and seeded row exist.

Expected last line looks like:

```text
DB verify OK: setup.baseline=phase-1-ready; public base tables=2
```

(The count includes Prisma's `_prisma_migrations` table plus `system_settings`.)

### A6. Run the quality checks

```powershell
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Expected: every command exits without errors. `pnpm build` builds the API for production.

Optional mobile bundle check (no Web/PWA export — Android and iOS only):

```powershell
pnpm bundle:mobile
```

### A7. Start the API and test `/api/v1/health`

In the first PowerShell window:

```powershell
pnpm dev:api
```

Open a **second** PowerShell window and run:

```powershell
Invoke-RestMethod http://localhost:3001/api/v1/health | ConvertTo-Json -Depth 5
```

Expected JSON includes `"status": "ok"`, `"service": "api"`, `"version": "v1"` under `data`. Also try opening <http://localhost:3001/api/v1/health> in a browser. Press `Ctrl+C` in the API window when finished.

### A8. Open the one app and check both role areas

There is **no separate admin website** (owner decision, 27 December 2026): customers, staff and the owner all use the same mobile app.

```powershell
pnpm dev:mobile
```

Scan the QR code with Expo Go (Part B). On the home screen you should see three cards — **Customer**, **Staff**, **Owner**:

- Tap **Customer** → the customer area placeholder opens → **← Back to home**.
- Tap **Staff** or **Owner** → the shared management area placeholder opens → **← Back to home**.

Press `Ctrl+C` when finished.

## Part B — Open the blank mobile app on real phones

Phase 1 only proves the blank Expo Router app starts and navigates between **Home (role chooser)**, the **Customer** and **Staff & owner** areas, and **Setup check**. Real business screens arrive in Phase 3 (customer) and Phase 5 (staff/owner) after the Phase 2 design system is approved.

1. Install **Expo Go** from Google Play (Android) or the App Store (iPhone). Use the same Wi-Fi network as your PC.
2. In PowerShell at the project root, start the mobile dev server:

   ```powershell
   pnpm dev:mobile
   ```

3. A QR code appears in the terminal.
   - **Android:** open Expo Go → “Scan QR code”.
   - **iPhone:** open the Camera app → scan the QR code → open in Expo Go. (If your network blocks direct connections, run `pnpm --filter @mjt/mobile start -- --tunnel` instead.)
4. Check that the Home screen shows the Maa Jagdamba Traders foundation message, the checklist and the **Customer / Staff / Owner** area cards.
5. Tap **Customer** → confirm the customer area opens → tap **← Back to home**. Tap **Staff** → confirm the management area opens → tap **← Back to home**.
6. Tap **Open setup check** → confirm the second screen opens → tap **← Back to home** → confirm you return.
7. Repeat on an iPhone (iOS 16.4+) and an Android phone (Android 10+).
8. Press `Ctrl+C` in the terminal when done.

What to report back: phone models, OS versions, whether the screens opened and whether navigation worked. If anything fails, copy the exact error text from the terminal or phone screenshot.

**EAS preview build (owner-pending, after Expo/EAS login in Part C):**

```powershell
cd apps\mobile
npx eas-cli@latest build --profile preview --platform android
npx eas-cli@latest build --profile preview --platform ios
cd ..\..
```

- EAS builds iOS in the cloud, so **Windows is fine**; you still need an Apple Developer account to install on a real iPhone via TestFlight/internal distribution.
- `preview` builds are internal-distribution builds; `production` is for store submission (Phase 8). See `document/phase-1/Release_and_EAS_Policy.md`.

## Part C — Cloud accounts, Git access, CI and previews (owner-pending)

These steps need the Owner's accounts/billing details. Record each account in `document/phase-1/Account_Onboarding_Tracker.md`. Free tiers first; **ask the Owner before any paid plan**.

### C1. GitHub access, CI and branch protection

The Owner's GitHub account exists. The local remote is `origin`. To let the developer contribute through pull requests:

- Add the developer to the repository/organisation with write access (through GitHub → Settings → Collaborators and teams / Organisation members).
- Push a test branch to trigger the Phase 1 CI workflow:

```powershell
gh auth status
git remote -v
git switch -c test/ci-check
git push -u origin test/ci-check
gh pr create --fill
```

- Open the PR on GitHub and wait for the **CI / verify** check (install, Prisma generate, typecheck, lint, unit/API tests, DB baseline apply/seed/verify, API build, Android + iOS JS bundles). Target: under 10 minutes. No Web export job runs.
- After CI is green, ask the developer or owner to configure `main` branch protection in GitHub repository settings:
  - Require a pull request before merging.
  - Require status checks to pass: select **CI / verify** (and “Require branches to be up to date”).
  - Block force pushes and deletions.
  - Do not require an approving review while there is one developer (optional; enable later when a second reviewer exists).
- Private GitHub repositories on the free plan may not offer all branch-protection rules. Do **not** upgrade to a paid plan without Owner approval.

### C2. Vercel preview (API only)

Create/log in to Vercel as the business account (Owner/billing owner), connect GitHub, and create **one project** from the repository (the single-app decision removed the separate admin dashboard):

| Project | Root directory | Framework | Notes |
|---|---|---|---|
| `mjt-api` | `apps/api` | Next.js | Add `DATABASE_URL` / `DIRECT_URL` only when Phase 4 database work starts; Phase 1 health needs no DB |

Commands for a developer who has been invited to the Vercel team (preview only, no production promotion):

```powershell
cd apps\api
npx vercel@latest whoami
npx vercel@latest login
npx vercel@latest link
npx vercel@latest
cd ..\..
```

After deployment:
- Open the **API preview URL** + `/api/v1/health` → expect healthy JSON.
- Copy the preview URL into the Phase 1 verification report/tracker.
- There is nothing else to deploy: customers, staff and the owner use the one mobile app (EAS preview build in Part B).

### C3. Hosted PostgreSQL (Neon or Supabase, India region)

Once the Owner creates dev and staging projects in an **India region** and supplies pooled/direct connection strings through a secure channel:

- Put them in local `.env` (never commit) and in Vercel environment variables under `DATABASE_URL` (pooled runtime) and `DIRECT_URL` (direct migrations).
- Run:

```powershell
pnpm db:deploy
pnpm db:seed
pnpm db:verify
```

Local Docker PostgreSQL is fine for development until then. No hosted database exists yet.

### C4. Remaining accounts (record only; no paid purchase)

- **Apple Developer Program** and **Google Play Console** — confirm existing accounts or start business enrolment only after Owner approval of fees.
- **Expo / EAS** — log in, then link the project on a branch:

  ```powershell
  cd apps\mobile
  npx eas-cli@latest login
  npx eas-cli@latest whoami
  npx eas-cli@latest init
  cd ..\..
  ```

  `eas init` writes the EAS `projectId` into `apps/mobile/app.json` (commit that ID on a branch after review). It does not purchase a plan.
- **Sentry** — create two projects (`mjt-mobile`, `mjt-api`) on the free tier; SDK wiring follows in later phases. Add DSNs only to local `.env`/Vercel env, never Git.
- **Cloudinary, Resend/SES, uptime monitor, domain/DNS** — create/record when needed (Phase 4/6/8). Business email/domain is still owner-to-add (D-30).
- Update `document/phase-1/Account_Onboarding_Tracker.md` with billing owner, plan/tier and renewal date for each service. Leave unknown fields as pending rather than guessing.

## Part D — What to do if something fails

| Symptom | Fix |
|---|---|
| `pnpm` is not recognised | Run `npm install -g pnpm@12.31.0`, close and reopen PowerShell. |
| Docker commands fail / pipe error | Start Docker Desktop, wait for the whale icon to become steady, then run `docker compose up -d db` again. |
| Port 5432 already in use | Another PostgreSQL is running. Stop it or change the host port in `compose.yaml` and update `.env`. |
| Port 3001 already in use | Stop the other process or run `pnpm --filter @mjt/api exec next dev --port 3003` (API). |
| `pnpm db:deploy` cannot connect | Run `docker compose ps`; confirm `mjt-postgres-dev` is healthy. Ensure `.env` exists (copy `.env.example`) and has the local `DATABASE_URL`/`DIRECT_URL`. |
| Expo QR does not load on phone | Phone and PC must be on the same Wi-Fi; allow Node through Windows Firewall when prompted; or use `pnpm --filter @mjt/mobile start -- --tunnel`. |
| `pnpm install` fails on a fresh PC | Confirm Node v24.x and pnpm 12.31.0; delete `node_modules` and re-run `pnpm install`. Do not delete `pnpm-lock.yaml`. |
| PowerShell blocks `pnpm.ps1` | Run `Set-ExecutionPolicy -Scope Process Bypass` in that window, or use `pnpm.cmd`. |

## Part E — Sign-off checklist for the Phase 1 exit gate

- [ ] Local quick start works on a clean clone / fresh folder (install, DB deploy, seed, verify, checks, API health, both role areas in the one app).
- [ ] CI **verify** job is green on a pull request.
- [ ] One app opens and navigates (role chooser → Customer / Staff & owner areas) on a physical Android phone.
- [ ] One app opens and navigates on a physical iPhone.
- [ ] EAS `preview` build starts/completes (owner-pending account).
- [ ] Vercel API preview `/api/v1/health` returns healthy JSON (owner-pending account).
- [ ] Hosted dev/staging PostgreSQL in India region has baseline migration + seed applied, **or** explicitly deferred with owner approval (owner-pending account; local Docker verified).
- [ ] Account onboarding tracker populated with available owner/billing details; no paid plan purchased without approval.
- [ ] No `apps/web`, no Web/PWA export and no website integration in the repository.
- [ ] README and this runbook can be followed by the Owner; Phase 1 gate approval recorded in the Plan tracker.
