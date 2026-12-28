# Phase 0 — Website and Data Findings

**Project:** Maa Jagdamba Traders — Mobile Application  
**Finding date:** 26 December 2026  
**Source:** `document/phases/phase 0 info.docx` (owner notes) plus repository inspection  
**Status:** Confirmed by owner 26 December 2026 (D-16); Phase 0 gate complete 26 December 2026; Blueprint v1.2 and Plan v1.2 synced — website excluded from MVP; standalone PostgreSQL database; no website integration or `apps/web`

## 1. Website finding (confirmed)

**Owner statement:** There is no completed/running website for Maa Jagdamba Traders at present. The website has nothing to do with the app being built; details and data will be similar, but the website was not completed. The app must not wait for or depend on a website.

**Evidence in repository:** No website source code, CMS export, API or database exists in this repository. The repository contains only the planning documents (Blueprint, Phase-Wise Development Plan, owner's Phase 0 info sheet) and the Phase 0 working pack under `document/phase-0/`.

**Conclusion (confirmed for MVP):**
- There is **no existing website integration** to inspect, migrate or preserve.
- There is **no existing database** to share; create a new standalone PostgreSQL database for the app.
- Website is removed from MVP scope and dependencies.
- No `apps/web` package, website discovery, website adapter, website migration script, SEO/redirect preservation or shared website/database work is planned for MVP. If the owner builds a website later, it will be a separate integration through a documented API boundary.

**Blueprint and Plan sections updated in v1.2:**
- **Blueprint v1.2:** cover/revision note; Sections 1.2/1.3, 3/3.1, 4 (login wall, prices, quotation builder, deferred calculators/push, content pages), 5, 6.1–6.3, 7, 9, 10.2, 11, 12, 13, 14, 15, 16 (renamed Android + iOS MVP / Web/PWA deferred) and 17.
- **Plan v1.2:** cover/usage, Section 1 (status, principles, assumptions, changes), Section 2 (platform coverage, environments, non-goals), Section 3 (phase map, estimates, critical path), Phases 0–9, Decision Register (D-01–D-35 aligned with this pack, including final owner follow-up answers), testing/store compliance, content workstream, risks R-01/R-12 replaced (demo checkpoint and login/account risk), dependencies, tracker and immediate actions; Phase 0 gate recorded complete 26 December 2026.

## 2. Database finding (confirmed)

- No database currently exists for this app; no legacy data migration is required.
- Create a new standalone PostgreSQL database for development, staging and production.
- Accepted default provider: Neon or Supabase PostgreSQL in the India region (final provider confirmed at setup; free tiers first; no paid plan without owner approval).
- Seed the development/staging database with the owner-approved dummy catalogue for the end-Phase-3 demo and Phase 4/5 testing, then replace with real owner-approved data during Phase 6 content population.

## 3. Repository inspection (current state)

| Item | Current state | Note |
|---|---|---|
| Git repository | Initialised | Contains planning documents and Phase 0 notes; no application code or packages yet. Changes remain uncommitted unless the owner asks to commit. |
| Planning documents | Blueprint v1.2 and Plan v1.2 | Blueprint root file and `document/` copy kept identical; Plan in `document/`. Phase 0 gate recorded complete 26 December 2026. |
| Phase 0 working pack | `document/phase-0/` | README, Decision Register, MVP Scope, Asset Register, Website/Data Findings, Privacy/Permissions — updated with final owner answers and gate completion. |
| Application code | None | Will start in Phase 1 only after the Owner gives the go-ahead; Phase 0 gate is approved but Phase 1 has not been started. |
| Existing database | None | New standalone PostgreSQL database; dev/staging setup begins in Phase 1, with schema/backend built in Phase 4 after the end-Phase 3 demo review. |
| Existing website code | None | No integration; website excluded from MVP. |
| Existing CI/environments | None | Set up in Phase 1. |
| Existing package manifests | None | Monorepo initialisation in Phase 1 (apps/mobile, apps/api; no apps/web; `apps/admin` removed 27 Dec 2026 per D-35). |
| Store/service accounts | None created yet | GitHub account exists (owner confirmed); business entity confirmed; billing owners mainly 3 people. Apple/Google/EAS/hosting/email accounts not created yet; owner will add billing/account details later and onboarding starts in Phase 1. |
| Word lock/temp files | May appear while planning docs are open | `~$*.docx` files are Microsoft Word temporary lock files, not project deliverables; they should be closed/removed before any commit. |

## 4. Follow-up items

1. No further website integration work is required for MVP. If a website is built later, treat it as a separate integration with a documented API boundary and do not couple the app's database schema or release schedule to it.
2. Owner to provide business email and domain (or confirm creating them) — D-30; placeholder/test sender allowed for demo.
3. Owner follow-ups tracked in the Decision Register (non-blocking after the Phase 0 gate): real staff names/roles later (dummy approved for now); names/emails/payment details for the 3 billing owners and existing store/service accounts; payment-method scope clarification (D-24); legal/CA availability and GST/quotation terms (D-14/D-34); end-Phase 3 demo logistics (D-23).
4. **Phase 0 gate approved by Owner on 26 December 2026. Phase 1 (local foundation) started after Owner authorisation on 26 December 2026 — monorepo, Expo app, API skeleton and CI verified locally (`document/phase-1/`). No database, hosted environments or new accounts have been created yet.**
