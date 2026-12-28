# How the Project Works — A Simple Guide

**For:** The Owner and anyone new to the project  
**Project:** Maa Jagdamba Traders — one Android + iOS app for customers, staff and the owner  
**Based on:** Phase 0 decisions accepted on 26 December 2026; single-app decision (D-35) of 27 December 2026  
**Last updated:** 27 December 2026

This guide explains the project in everyday words. You do not need to be a programmer to read it. The technical step-by-step commands are in the main `README.md` and in `document/phase-1/Owner_Setup_Runbook.md`.

---

## 1. The whole idea in one minute

Maa Jagdamba Traders is getting **one mobile app for Android and iPhone** that **everyone** uses: customers, staff and the owner. There is no separate admin website — after logging in, each person sees only their own screens.

- **Customers** see the shopping area: products with prices, inquiries, quotations and their profile.
- **Staff and the owner** see the management area: products, stock, inquiries, quotations and (for the owner/admin) staff permissions.

Both areas are connected to **one backend (the “brain”)** and **one shared database**. That means when staff change a price or mark a product “Out of Stock”, the customer area sees the same information. We do not keep separate copies of the catalogue for different screens.

There is **no public website** and **no browser version of the app (Web/PWA)** in the MVP. A website and Web/PWA are deferred to a later version (V1.1).

```text
   Customer's phone                 Staff / owner's phone
   (Android / iPhone)               (Android / iPhone)
          |                                |
          |  HTTPS                         |  HTTPS
          v                                v
   +-------------- One app (Expo) --------------+
   |  Customer area      Staff & owner area      |
   |  (browse, inquire)  (manage, quote, audit)  |
   +---------------------------------------------+
                     \                          /
                      \                        /
                       +---->  Shared API  <---+
                        (Next.js Route Handlers)
                                |
                                v
                      One PostgreSQL database
                      (through Prisma 7)
```

---

## 2. What happens in the customer app (MVP)

1. **Customer creates an account or logs in** using phone/email and a password. There is no SMS OTP in the MVP.
2. **Only logged-in customers can browse** categories, products, prices and stock availability. Prices are shown in Indian rupees with Indian digit grouping (for example `₹1,23,456.50`), plus a separate GST note.
3. The customer can search/filter, view product photos and specs, see availability like **Available**, **Limited Stock**, **Out of Stock** or **Coming Soon**, and a separate **Bulk Available** flag.
4. The customer sends an **inquiry** (a request for a quotation) for products and quantities they need, using units that make sense for the product (bag, trolley, kg, tonne, litre, piece, unit). “Tailor” in the original notes means **trolley**.
5. Staff see the inquiry in the **staff area of the same app** and prepare a **quotation**.
   - Sales Staff can prepare **drafts only**.
   - The Owner, Admin, or a staff member given permission checks and issues the quotation as a **PDF**.
   - Quotation numbers look like `QTN-2026-0001`, with revisions like `-R1`.
   - Issued quotations keep the price and wording from the moment they were issued; later price changes do not rewrite history.
6. The customer sees the quotation status and can open/download their own issued PDF in **My Inquiries**.
7. The customer can edit their profile and can **delete their account from inside the app**. Privacy Policy, Terms and a consent notice must be approved before launch.
8. **Payments:** the current MVP baseline has **no payment gateway and no checkout**. The Owner's sentence “all types of payment method should be available on that app” is recorded as decision **D-24**, and it is still waiting for clarification: does it mean simply listing accepted offline payment methods, or actually collecting online payments inside the app? No payment feature will be designed until that is clear.
9. **Not in MVP:** construction calculators and push notifications are deferred to V1.1 (push was considered, but it is not in MVP).

---

## 3. What staff can do (for the MVP)

The roles are fixed for now; real staff names and assignments will be updated by the Owner later. Dummy names are approved for the demo. Staff and the owner log in to the **same app** as customers — their login simply opens the management area instead of the shopping area.

| Role | In simple words |
|---|---|
| **Owner** | Full access. Can do everything and give extra permissions to staff. Also decides anything involving money or accounts. |
| **Admin** | Runs day-to-day staff setup: can add/remove staff and change their permissions. Also handles products, content and settings together with the Owner. |
| **Inventory Staff** | Updates stock availability. Can also edit existing product details, images and specifications. Price changes stay with Owner/Admin. |
| **Sales Staff** | Helps with inquiries and prepares quotation **drafts**. Cannot finalise, issue or send a quotation PDF unless the Owner gives them that permission. Stock is view-only by default. |
| **Customer** | Uses the mobile app: creates an account, browses after login, places inquiries, views own quotations and deletes their own account. |

The system enforces permissions on the server, not just by hiding buttons. This work is built properly in Phases 4–5; for now (Phase 0) the rules are recorded and approved.

---

## 4. Why the project uses a “monorepo”

A **monorepo** means all parts of the project live in one Git repository and share common tools. It is like one office building with separate rooms instead of three separate buildings.

| Folder | What lives there | Simple explanation |
|---|---|---|
| `apps/mobile/` | The one app for customers, staff and the owner | Built with **React Native + Expo**. One codebase produces both Android and iPhone apps; the role decides which area opens after login. No web/PWA build. |
| `apps/api/` | Shared backend API | **Next.js Route Handlers** under `/api/v1`, for example `/api/v1/health`. The app calls this backend. |
| `packages/shared/` | Shared types, enums, units, formatting helpers | Reused by the app and API so everyone agrees on names like `AVAILABLE`, `SALES_STAFF`, `₹` formatting and Indian time zone. |
| `packages/validation/` | Shared **Zod** validation rules | Checks form/API input in one place (for example a 10-digit Indian mobile number, password length, quantity decimals). |
| `packages/config/` | Shared TypeScript, ESLint and Prettier settings | Keeps coding rules consistent across the monorepo. |
| `packages/db/` | Database schema, migrations, seed and Prisma client | The **only** place that knows how to talk to PostgreSQL. |
| `document/` | Plans, decisions, guides and evidence | Phase 0 decisions, Phase 1 tracker/runbooks, and the Word plan/blueprint. |
| `design-previews/` | Visual design concepts | Five preview directions prepared earlier for review. These are static preview files, not the app itself. |

**Why there is no `apps/web` and no `apps/admin`:** the business has no existing website, a website is not part of the MVP, and the customer Web/PWA app is deferred to V1.1. A separate staff dashboard website was **removed by the Owner's single-app decision (D-35, 27 December 2026)** — staff and the owner use the same app as customers. Phase 1 therefore contains only `apps/mobile` and `apps/api`.

---

## 5. The technology in everyday words

| Technology | What it is | Why we use it |
|---|---|---|
| **React Native + Expo (SDK 58)** | A way to build real Android and iPhone apps from one TypeScript codebase | One team, one codebase; Expo gives easy device testing and cloud builds. |
| **Expo Router** | File-based screen navigation in the mobile app | Each file in `apps/mobile/app/` becomes a screen; simple and predictable. |
| **TypeScript** | JavaScript with type checking | Catches mistakes before the app runs. Strict mode is enabled. |
| **Next.js 16** | React framework used for the API | Modern server routing, API route handlers, fast builds and easy Vercel deployment. |
| **PostgreSQL** | The relational database | Reliable structured storage for products, inquiries, quotations, users and audit logs. Hosted in an **India region** (Neon or Supabase) when cloud accounts are set up. |
| **Prisma 7 + `@prisma/adapter-pg`** | Database toolkit and typed client | Schema, migrations, seed and safe typed database queries. Phase 1 contains only a minimal baseline table; real feature tables arrive in Phase 4. |
| **Zod** | Input validation library | One shared definition of what valid input looks like on both apps and server. |
| **pnpm 12 workspace** | Package manager and workspace tool | One lockfile, fast installs, shared local packages via `workspace:*`. |
| **Node.js 24 LTS** | JavaScript runtime for tooling and backend | Required by Next.js 16 / Expo 58 / Prisma 7; pinned in `.nvmrc` and `package.json`. |
| **Git + GitHub + GitHub Actions** | Version control and automation | Every change is tracked; CI automatically checks typecheck, lint, tests and builds on pull requests. |
| **EAS (Expo Application Services)** | Expo's cloud build and update service | Builds Android/iOS apps in the cloud (including iOS from Windows), distributes internal preview builds and can send JS-only over-the-air fixes. |
| **Vercel** | Hosting for the API | Gives a preview URL for review and later production hosting. (The app itself is installed from the Play Store / App Store, not hosted on Vercel.) |
| **Sentry + uptime monitor** | Error tracking and availability monitoring | Added in later phases to catch crashes and downtime; free tier first. |

---

## 6. How a change travels from a developer to the phones

```text
Developer edits code
        |
        v
Run local checks (pnpm typecheck / lint / test / build)
        |
        v
Push a branch to GitHub and open a Pull Request
        |
        v
GitHub Actions CI runs automatically (the "verify" job)
   - install
   - generate Prisma client
   - typecheck all packages/apps
   - lint all packages/apps
   - unit tests + API health test
   - apply baseline DB migration, seed and verify on a temporary Postgres
   - build API
   - bundle mobile JS for Android and iOS (no web export)
        |
        v
Review + merge to main (branch protection)
        |
        +--> Vercel builds the API preview
        |
        +--> EAS preview builds (Android APK / iOS build) for phone testing
        |
        +--> Later phases: store builds (AAB/IPA) and JS-only OTA fixes
```

### What is CI?
**CI (Continuous Integration)** is a robot that repeats the checks on a clean computer every time code is pushed. If something breaks, the Pull Request shows a red X before it reaches the main branch.

### What is OTA?
**Over-The-Air update** means sending a JavaScript/asset fix to an installed app without going through the app store again. It can **only** change JavaScript and assets, never add native permissions/code. Native changes always need a new build. The full policy is in `document/phase-1/Release_and_EAS_Policy.md`.

---

## 7. What Phase 1 created — and what it did not create

**Created in Phase 1 (foundation):**
- pnpm monorepo with `apps/mobile` and `apps/api` and `packages/{shared,validation,config,db}` (the separate `apps/admin` dashboard was removed on 27 December 2026 by the single-app decision D-35).
- Strict TypeScript, ESLint, Prettier, Husky hooks, lint-staged and commit message rules.
- Mobile app with the single-app structure: role chooser home screen (Customer / Staff / Owner cards), `app/customer/` and `app/staff/` placeholder areas, `lib/roles.ts` role definitions, branded placeholder icon/splash, Android package + iOS bundle identifier, tablet support, typed routes, EAS profiles and runtime version policy.
- API skeleton with `/api/v1/health` returning the shared response envelope.
- Prisma 7 PostgreSQL baseline schema, committed baseline migration, placeholder seed and verify script, plus local Docker Compose database.
- GitHub Actions CI workflow, pull request/issue templates, `.env.example`, top-level README and Windows owner runbook.
- Phase 1 account onboarding tracker (cloud accounts remain owner-pending).

**Deliberately NOT created in Phase 1:**
- No real mobile screens, login, catalogue, inquiry or quotation flows (Phase 3 with dummy data; real backend in Phase 4).
- No full business database tables (Phase 4). Phase 1 has only a baseline `system_settings` table to prove migrations work.
- No payment gateway or checkout (D-24 unresolved; no payment design).
- No `apps/web`, no Web/PWA export, no website integration and no separate admin dashboard (one app for all roles, D-35).
- No construction calculators or push notifications (deferred to V1.1).
- No real cloud accounts, credentials, paid plans, Vercel/EAS previews or physical-device sign-off yet — those need the Owner's accounts and phones.

---

## 8. What happens next

1. **Finish Phase 1 exit-gate items (owner-pending):** Owner supplies account/billing details, links EAS/Vercel/GitHub access, and tests the one app (role chooser → Customer / Staff & owner areas) on a physical Android phone and iPhone with the developer's runbook.
2. **Phase 2 — Design system and UI kit:** shared colours/typography, reusable components for both areas of the app, placeholder/final icons and splash screens, and an internal UI showcase for review. Owner approves the look.
3. **Phase 3 — Customer area screens with dummy data:** build the real customer screens using fake products/inquiries and hold the **first demo** at the end of Phase 3.
4. **Only after the Phase 3 demo feedback and gate approval — Phase 4:** create real database tables, backend/auth/API and connect the live database. D-24 (payment meaning) should be clarified before any payment design enters scope.

---

## 9. Small glossary

| Word | Meaning here |
|---|---|
| **API** | The messenger between the apps and the database. The apps ask the API; the API checks permission and talks to the database. |
| **Route Handler** | A Next.js function that answers a URL like `GET /api/v1/health`. |
| **Schema** | The blueprint of database tables and fields. |
| **Migration** | A saved SQL change that creates/updates database tables in a repeatable way. |
| **Seed** | Safe starter/placeholder data inserted into a database for local testing. |
| **Monorepo** | One repository containing multiple apps and shared packages. |
| **Workspace package** | A local package (like `@mjt/shared`) linked directly inside the monorepo with `workspace:*`. |
| **Preview build** | A test build of the app or web dashboard shared with reviewers before a public/store release. |
| **Phase gate** | A checkpoint where deliverables, evidence and the Owner's written approval are required before the next phase starts. |

For exact commands, see the top-level `README.md`. For a beginner-friendly Windows walkthrough, see `document/phase-1/Owner_Setup_Runbook.md`. For the Phase 1 status and evidence, see `document/phase-1/README.md`.
