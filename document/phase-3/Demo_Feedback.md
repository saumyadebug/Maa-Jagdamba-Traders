# Phase 3 — First Demo Feedback (Owner review record)

> Fill this in **during/immediately after** the demo (D-23). This record is the
> Phase 3 gate sign-off: once the Owner approves below, Phase 4 (database,
> backend, API, real login) is authorised.
>
> Walkthrough script: `Demo_Walkthrough.md` · Build: EAS `preview` APK.

---

## Session details

| Item | Value |
| --- | --- |
| Date | 31 December 2026 (first demo) |
| Format | In person — Owner holds the phone (confirmed 30 Dec 2026) |
| Reviewers | Owner + one more person (_name:_Subh______`) |
| Device / Android version | _to be filled in by Owner_ |
| APK build (id / version) | `f5d45b87` (v1.0.0) — **superseded**: PRs #20–#23 landed after this demo; a fresh `preview` build was requested for the recheck |
| Demo duration | _to be filled in by Owner_ |

## Flow-by-flow review (tick during the walkthrough)

| # | Flow | Shown OK | Comments / changes wanted |
| --- | --- | --- | --- |
| 1 | Login & registration (wall, validation, demo credentials) | [x] | Shown as scripted |
| 2 | Catalogue with prices (filters, sort, search, GST note) | [x] | Feedback: cement drill-down wanted → now progressive category → company → type filters (PR #20) |
| 3 | Product details (price, specs, WhatsApp, quote button) | [x] | Feedback: product features/specs checklist added (PR #20) |
| 4 | Availability (four statuses + Bulk meaning) | [x] | Shown as scripted |
| 5 | Inquiry / quote request (multi-product, validation, confirmation) | [x] | Shown as scripted |
| 6 | My Inquiries (list, timeline, mock quotation, PDF stub) | [x] | Shown as scripted |
| 7 | Profile & account (edit, sign out, delete confirmation) | [x] | Shown as scripted |
| 8 | Content pages (7 pages, placeholder badges, contact actions) | [x] | Shown as scripted; hours now 6:00 am – 9:00 pm (D-37) |

## Accessibility spot-checks (F-6, same session)

| Check | Pass | Notes |
| --- | --- | --- |
| TalkBack: roles/labels announced on Home → Catalogue → product → request form | [ ] | Owner is running these checks now (31 Dec 2026) — steps provided |
| 200% system font: no clipping/overlap (stress: home, catalogue grid, request form) | [ ] | Same session, pending |
| Touch targets respond on first tap | [ ] | Same session, pending |

## Feedback

### What works well (keep)

-

### What must change before launch

| # | Change wanted | Where (screen/flow) | Priority (high/med/low) | Status |
| --- | --- | --- | --- | --- |
| 1 | Cement catalogue drill-down: category → company → material type on one page | Catalogue (flow 2) | high | **Done — PR #20 merged** |
| 2 | Home "Materials we stock": expandable list per material with company chips | Home | high | **Done — PR #21 merged** |
| 3 | Standalone "Book an on-site visit" button + form (name, location, preferred time) | Home → visit request | high | **Done — PR #22 merged** |
| 4 | Shop hours extended to 6:00 am – 9:00 pm, all 7 days (D-37) | Everywhere hours appear | high | **Done — PR #22 merged** |
| 5 | Photos at every image slot (cards, detail gallery, home, Gallery page) | All image slots | med | **Done — PR #23 merged** |

### New requests / ideas (triage into a later phase)

- Staff-side view of on-site visit requests (the mock contract `VIS-` references already exist for it).

### Copy/visual notes (wording, colors, images)

- Demo photos are placeholder tiles marked "DEMO IMAGE" — real shop photos still to be supplied by the owner (D-22).

## Open decisions resolved in this session (if any)

| ID | Question | Owner's answer |
| --- | --- | --- |
| D-23 | Second pilot demo after live integration wanted? | **Yes** — one more demo after the live backend (Phase 4) is integrated (answered 31 Dec 2026) |
| D-24 | Payment meaning (offline info vs in-app collection)? | **Offline info only** — the app shows payment/delivery information; no in-app collection (answered 31 Dec 2026) |

## Gate sign-off

**Phase 3 gate: ____ (APPROVED / CHANGES REQUESTED) — ____ (date) — Owner, Maa Jagdamba Traders.**

> _Owner is rechecking the app on a fresh `preview` build (PRs #20–#23) before
> signing off. Sign-off to be recorded when the recheck is done._

- [ ] All eight flows demonstrated on a physical Android device.
- [ ] Rules spot-checked: prices/login wall, availability wording, demo marking, no payment.
- [x] Feedback above recorded; required changes logged for a follow-up PR or the next phase.
- [ ] Phase 4 (database/backend/API) authorised — or listed conditions first.

_Recorded by: assistant (feedback captured 31 Dec 2026), pending Owner sign-off_
