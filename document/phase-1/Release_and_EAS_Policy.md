# Phase 1 — EAS, Build and OTA Policy

**Project:** Maa Jagdamba Traders — Mobile Application  
**Platforms:** Android and iOS only (no Web/PWA, no `apps/web`)  
**Last updated:** 27 December 2026

## 1. EAS profiles (`apps/mobile/eas.json`)

| Profile | Purpose | Distribution | Channel | Native build notes |
|---|---|---|---|---|
| `development` | Day-to-day development builds with a development client | Internal | `development` | `developmentClient: true`; requires `expo-dev-client` (installed in `apps/mobile`). |
| `preview` | Internal QA / Owner demo builds without store review | Internal | `preview` | Android `apk`; iOS internal distribution (device registration may be required by Apple). |
| `production` | Store submission builds (Phase 8) | Store | `production` | `autoIncrement: true`; version/build numbers managed remotely by EAS (`cli.appVersionSource: "remote"`). |

**Linking status:** `eas init` has **not** been run yet because the Owner/EAS account is pending. Once the Owner supplies/authorises the Expo account, run `eas init` on a branch and commit the generated `extra.eas.projectId` inside `apps/mobile/app.json`. Never add an EAS token or password to the repository.

## 2. Runtime version policy

`apps/mobile/app.json` sets:

```json
"runtimeVersion": { "policy": "appVersion" }
```

- The runtime version follows the marketing `version` in `app.json` (currently `1.0.0`).
- Any change that affects native runtime compatibility (new native module, permission, SDK upgrade, config plugin change, splash/icon native change that requires a rebuild) requires a **new native build**. If the native surface changes incompatibly, bump `version` so the runtime version changes.
- JS-only fixes and content/assets that do not touch native code can be delivered by **EAS Update** to the matching runtime version and channel.
- Never send an update to a runtime version it was not built against.

## 3. OTA (EAS Update) policy — JS and assets only

- **Allowed over the air:** JavaScript/TypeScript business logic, copy, layout/style changes, remote images/assets already supported by the native runtime, bug fixes.
- **Never over the air:** adding/removing native modules or permissions, changing the native SDK, changing the bundle identifier/package name, changing signing/entitlements, changing native code or config plugins, or bypassing app-store review for features that require review.
- **Channels:** `development`, `preview` and `production` are isolated. Preview builds must never receive production updates and vice versa.
- **Promotion path:** internal preview build → Owner review → store/production build and release (Phase 8). OTA updates to production require a tested preview first and an Owner-approved rollback plan.
- **Rollback:** use EAS Update's republish/rollback to the last known-good update on that channel; if the issue is native, ship a new store build instead.
- **Secrets:** `EXPO_PUBLIC_*` values are embedded in the JS bundle and are **not** secret. Real secrets stay on the API server / hosting environment only.
- **Versioning:** create a dated Git tag for release builds in Phase 8 (for example `mobile-v1.0.0-buildN`). Build numbers/codes are incremented by EAS for production.

## 4. Environments

There is one mobile app for all roles (customers, staff, owner) and one API — no separate admin app.

| Environment | Mobile app (all roles) | API | Database |
|---|---|---|---|
| Local | Expo Go / development build; API URL from `.env` | `pnpm dev:api` on port 3001 | Local Docker PostgreSQL 17 |
| Preview / staging (owner-pending) | EAS `preview` profile | Vercel preview/staging project | Hosted Neon/Supabase **India region** dev/staging |
| Production (Phase 8) | EAS `production` + store listing | Vercel production | Hosted Neon/Supabase **India region** production |

- No paid plan is purchased in any environment without Owner approval (D-33). Start on free tiers.
- `EXPO_PUBLIC_*` values are public at runtime; never place secrets in them.
- Keep separate dev/staging/production databases and credentials. Do not seed real customer data or production data into local/test environments.

## 5. Phase 1 evidence and owner-pending items

- [x] `eas.json` profiles (`development`, `preview`, `production`) prepared locally.
- [x] `runtimeVersion` policy configured locally (`appVersion`).
- [x] OTA policy documented (this file).
- [ ] EAS account login and project ID linked (`eas init`) — owner-pending.
- [ ] EAS preview build started/completed for Android — owner-pending.
- [ ] EAS preview build started/completed for iOS — owner-pending (cloud build from Windows is fine; physical iPhone needed to install/test).
- [ ] Store submission credentials and production profile — deferred to Phase 8; no paid plan without approval.
