# Phase 3 — First Demo Walkthrough (Owner script)

> **Purpose:** step-by-step script for the Owner's **first demo** of the customer
> area (D-23), shown on a physical Android device with **dummy data** — no
> database, no backend yet. Phase 4 starts only after this demo's feedback and
> gate approval.
>
> **What the demo must show (MVP_Scope §4.3):** login/registration · catalogue
> with prices · product details · availability · inquiry/quote request · My
> Inquiries (mock) · profile/account deletion · content pages.

---

## 1. Before you sit down (5 minutes)

| Step | Action | Notes |
| --- | --- | --- |
| 1 | Install the preview APK on the demo phone | Link/build from subphase 3.10 (EAS `preview` profile). Android only for now. |
| 2 | Charge the phone, connect audio if sharing remotely | Screen recording optional. |
| 3 | Clear the app once (or use a fresh install) | So the demo starts from the login wall. |
| 4 | Keep these demo credentials visible | **Email:** `demo@mjt.test` · **Password:** `demo1234` (also shown inside the login screen). |
| 5 | Have both shop phones reachable | 9798246752 and 9905401595 — the WhatsApp/call buttons will open a dial/chat sheet. |

**Talking points to open with:**

- Everything on screen is **dummy data** — prices, stock, inquiries and photos
  are illustrative and labelled as such inside the app.
- The look is the approved **Heritage Trust** design (ivory, maroon, gold).
- The backend (real database, real login, real quotations) arrives in the next
  phase — only after your feedback on this demo.

---

## 2. The walkthrough (≈15 minutes)

### Flow 1 — Login & registration (2 min)

1. Launch the app → the **login wall** appears: no prices are visible before
   sign-in (prices are for genuine site requirements).
2. Tap **Create an account** → register with any name, a 10-digit mobile number
   and a password → land on the customer home.
   - *Show:* field-level validation errors if a field is left short/invalid.
3. Sign out from **Profile → Sign out**, then sign in with the demo credentials
   above.
   - *Show:* the demo-credentials card right on the login screen.

**Expected:** session persists — closing and reopening the app keeps you signed
in until you sign out.

### Flow 2 — Catalogue with prices (2 min)

1. Tap the **Catalogue** tab.
2. *Show:* the 2-column grid with **one price per unit** in Indian grouping
   (₹1,23,456 style) and the GST note under the grid — no MRP, no "discount"
   strikethroughs.
3. Tap a **category chip** (Cement, TMT, …) and a **brand chip** → list filters.
4. Change the **sort** (name / price) and use the **search bar** on Home.
5. *Show:* the **Clear filters** action and an empty state by searching for
   nonsense text (e.g. `zzzz`).

### Flow 3 — Product details (1.5 min)

1. Open any product (e.g. a cement bag).
2. *Show:* demo photo, full name, brand, **price with GST wording**,
   stock badge with **last-updated date**, specification list.
3. Tap **Request quote for this item** → the form opens **with the product
   already added**; go back.
4. Tap **Ask on WhatsApp** → a prefilled WhatsApp draft to 9798246752 appears
   (you can cancel it).

### Flow 4 — Availability (1 min)

1. From Home, scroll to **"What availability means"**.
2. *Show:* the four statuses — Available · Limited Stock · Out of Stock ·
   Coming Soon — and the separate **Bulk Available** flag.
3. *Say:* stock moves through the yard all day, so statuses are indicative;
   call the shop for exact quantities — no live quantity numbers anywhere.

### Flow 5 — Inquiry / quote request (2.5 min)

1. Home → **Request quote** (or the product screen button).
2. Add 2–3 products via the **picker**, set quantity + unit for each
   (bags / pieces / kg / tonnes…).
3. Enter a delivery location (try leaving it blank first → validation error).
4. Send → **confirmation screen with the reference number**.
5. *Say:* a team member reviews it and replies on WhatsApp or by phone during
   6:00 am – 9:00 pm, all 7 days. No payment happens in the app.

### Flow 6 — My Inquiries (mock) (2 min)

1. Open the **Inquiries** tab → the new request appears at the top with a
   status badge (plus earlier seeded demo inquiries).
2. Open the seeded one → *show:* **status timeline**, requested items, and the
   **mock quotation**: reference, issue/valid-until dates (7-day validity),
   line items, totals, GST note.
3. Tap the **PDF** action → explains that real quotation files arrive with the
   live version.

### Flow 7 — Profile & account deletion (2 min)

1. Open the **Profile** tab → account card (name, mobile, email, member since).
2. Tap **Edit details**, change the name, save → card updates.
3. Tap **Change password** → shows the note: password reset by email arrives
   with the backend; until then the shop resets it for you.
4. *Show* (do not confirm unless intended): **Delete my account** opens a
   confirmation dialog — cancelling is safe. If you confirm, the account is
   removed from the device and the app returns to the login wall.

### Flow 8 — Content pages (2 min)

1. Home → **Information** section → open each page:
   - **About us** · **Gallery** (demo photos, marked as placeholders) · **Delivery
     information** (general wording only — charges confirmed per order) ·
     **FAQ** (accordion, includes "no in-app payment yet") · **Contact us**
     (both numbers + WhatsApp + hours) · **Privacy policy** · **Terms of use**.
2. *Show:* every page carries the **"Placeholder copy — final wording pending
   review"** badge — final wording is yours to approve.

---

## 3. Along the way — accessibility spot-checks (F-6)

Run these during the same session (carried from the Phase 2 review):

- [ ] **TalkBack:** enable it, swipe through Home → Catalogue → product →
      request form; every control announces its role and label.
- [ ] **200% font:** set system font size to largest; text grows, nothing is
      cut off or overlapping (Home, catalogue grid, request form are the
      stress points).
- [ ] **Touch:** all tappable targets respond on first tap (≥44dp).

---

## 4. After the demo

1. Record every comment in `document/phase-3/Demo_Feedback.md` (what stays,
   what changes, anything new).
2. Re-confirm the open logistics (D-23): whether a second pilot run after the
   live integration is wanted, and who reviews Phase 4.
3. Close the Phase 3 gate in `document/phase-3/README.md` once the Owner
   approves — **only then** does Phase 4 (database, backend, API, real login)
   begin.

---

## Quick reference

| Item | Value |
| --- | --- |
| Demo credentials | `demo@mjt.test` / `demo1234` |
| Shop WhatsApp | 9798246752 (wa.me link opens a draft) |
| Shop phones | 9798246752 · 9905401595 |
| Shop hours | 6:00 am – 9:00 pm, all 7 days |
| Data | Dummy only — labelled "Demo build" inside the app |
| Payments | Not in the app yet — every order confirmed with the shop |
| Build | EAS `preview` profile (APK) from `apps/mobile` |
