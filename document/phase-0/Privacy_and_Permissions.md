# Phase 0 — Permissions Matrix and Privacy / Data-Flow Summary (Confirmed; Phase 0 Gate Complete)

**Project:** Maa Jagdamba Traders — Mobile Application  
**Status:** Phase 0 complete 26 December 2026; staff permission rules confirmed; dummy staff names/roles for now; real staff details, billing/payment and legal/CA follow-ups tracked  
**Last updated:** 27 December 2026

## 1. Role permissions

### 1.1 Owner-provided permission position

| Role | Confirmed permissions (info sheet + owner follow-up, 26 December 2026) |
|---|---|
| Customer | Browse products after login, submit inquiry, view own inquiries, quotation details and issued PDFs, delete own account. |
| Owner | Full access; can grant permissions to staff; handles inquiries, approves quotations, updates stock and prices; manages business settings. |
| Admin | Can add/remove staff and change permissions; accepted defaults: manage products, prices, content/settings, inquiries, inventory and quotations. |
| Inventory Staff | Update stock and product availability; can edit existing products beyond stock (details, images, specifications; price edits remain Owner/Admin). No customer PII by default. |
| Sales Staff | Manage inquiries; prepare quotation drafts only; cannot finalise/issue/send quotation PDFs; stock view-only by default. |

**Owner follow-up wording recorded:** “keep dummy data for staff names and roles … yes admin can add/remove staff and can change permissions yes inventory staff can edit products beyond stocks , sales staff can only prepare drafts and these details will be later updated by the owner based on their need . owner and staff to which owner will give permission will be able to handle inquiries and approve quotation and the stock will be updated often based on need … billing owner will be mainly 3 people and if they want they can give permission to others based on need with full security”.

**Implementation note:** staff names and role assignments use **dummy data** for build/demo; the Owner will update real details later as needed. Permission management must be configurable (Owner/Admin can add/remove staff and change permissions).

### 1.2 Permission matrix (confirmed 26 December 2026)

Legend: ✓ = allowed by default; — = not allowed; P = allowed only when the Owner grants that permission; “own” = customer's own records only.

| Action / area | Owner | Admin | Inventory Staff | Sales Staff | Customer |
|---|---|---|---|---|---|
| Browse products, see prices & availability | ✓ | ✓ | ✓ | ✓ | ✓ (after login) |
| Submit inquiry / request quotation | — | — | — | — | ✓ |
| View own inquiries, quotation status & issued PDF | — | — | — | — | ✓ (own only) |
| View all inquiries | ✓ | ✓ | P | ✓ | — |
| Update inquiry status / add follow-up notes | ✓ | ✓ | P | ✓ | — |
| Prepare/edit quotation drafts | ✓ | ✓ | — | ✓ (drafts only) | — |
| Approve/finalise/issue/send quotation PDF | ✓ | ✓ (default) | P | — (drafts only) | — |
| Edit existing product details/images/specifications beyond stock | ✓ | ✓ | ✓ | — | — |
| Create/archive products, categories or brands | ✓ | ✓ | — | — | — |
| Edit selling prices | ✓ | ✓ | — | — | — |
| Update stock / availability / bulk flag | ✓ | ✓ | ✓ | P (view-only by default) | — |
| View/edit customer contact details | ✓ | ✓ | — | ✓ (inquiries only) | own profile only |
| Manage staff accounts (add/remove) and change permissions | ✓ | ✓ | — | — | — |
| Manage business settings, content, gallery, FAQs, testimonials | ✓ | ✓ | — | — | — |
| Delete/deactivate customer accounts on request | ✓ | ✓ | — | — | request own deletion in-app |
| View audit log and analytics | ✓ | ✓ | — | — | — |

**Notes:**
- Owner has full access and can grant permissions to staff. Admin can add/remove staff and change permissions (confirmed).
- Sales Staff cannot approve/finalise/issue/send quotation PDFs; they prepare drafts only. Owner and staff granted permission approve quotations (Owner/Admin by default).
- Inventory Staff product editing covers existing products beyond stock; selling prices remain Owner/Admin only.
- Stock is updated **often based on need** (no fixed daily SLA recorded). Owner/Admin can grant stock-update permission to other staff as needed.

### 1.3 Confirmed operational and security decisions

1. **Staff identities:** use dummy staff names/roles for now; Owner updates real details and any role assignments later.
2. **Staff administration:** Admin can add/remove staff and change permissions; protect the last Owner account; audit changes; invalidate sessions on deactivation.
3. **Inventory editing:** Inventory Staff may edit existing product details, images and specifications beyond stock; price edits and product/category/brand creation/archival remain Owner/Admin unless changed later by Owner.
4. **Sales quotations:** Sales Staff may prepare/edit drafts only; they cannot approve, finalise, issue or send PDFs.
5. **Inquiry, quotation and stock workflow:** Owner and staff granted permission can handle inquiries, approve quotations and update stock; stock updated often based on need.
6. **Billing ownership:** billing owners mainly 3 people; they may give permission to others based on need with full security (2FA on provider consoles, least-privilege roles, audit/review, no shared credentials). Names/emails to be added later.
7. **Payment methods:** owner's statement that “all types of payment method should be available on that app” is recorded for clarification (D-24): informational listing of accepted offline methods vs in-app online collection via gateway. No payment gateway/checkout is in the current MVP build baseline; any in-app payment collection requires privacy/security/PCI-DSS impact review before implementation.

*Resolved and no longer asked: primary WhatsApp = 9798246752; both numbers shown; open all 7 days; login by phone/email + password with self-registration; profile name/phone/optional email; 24-month retention; no ad trackers; privacy contact = owner via business phone/email.*

## 2. Authentication and account model

### 2.1 Confirmed/accepted requirements

- Customers **cannot browse products without logging in**; every catalogue/product/price/availability/content endpoint requires a valid customer session.
- One app: Android + iOS only in MVP; staff/owner screens inside the same app (no separate admin dashboard — D-35, 27 December 2026).
- Roles: Customer, Owner, Admin, Inventory Staff, Sales Staff.
- Staff names/roles for build/demo are dummy data; Owner will update real details later.

### 2.2 Decisions (accepted defaults + confirmed permissions)

| Topic | Accepted position | Status |
|---|---|---|
| Customer login identifier | Phone/email + password; no SMS OTP in MVP (no SMS/DLT provider needed). | ACCEPTED |
| Customer registration | Self-registration from app; profile = name, phone, optional email. Delivery location captured per inquiry. | ACCEPTED |
| Catalogue access | Login required before categories, products, prices, availability or content can be viewed. Only auth/health endpoints are unauthenticated. | CONFIRMED |
| Staff login | Staff accounts created by Owner or Admin (confirmed); no public signup for staff; dummy staff names/roles for build/demo. | CONFIRMED |
| Session storage | Customer tokens in Expo SecureStore on Android/iOS; admin httpOnly Secure SameSite cookie + CSRF; passwords stored only as strong hashes. | ACCEPTED |
| Password reset | Email reset link when an email is registered; owner-assisted reset for phone-only customers; staff reset by Owner/Admin. | ACCEPTED DEFAULT |
| Account deletion | In-app “Delete my account” option in Profile with confirmation; backend anonymisation/soft deletion, session revocation and audit log; necessary business records retained per policy. | ACCEPTED / REQUIRED |
| Push notifications | Out of MVP (V1.1); no device token collected in MVP. | ACCEPTED (deferred) |

### 2.3 Staff, billing and delegated access security

- Admin can manage staff and permissions; Owner can grant/revoke permissions; every sensitive action is audit-logged; deactivation revokes sessions.
- Billing access is limited to the nominated 3 billing owners and any delegates they authorise based on need; use full security controls: strong unique credentials, 2FA, least privilege, no credential sharing and periodic access review.
- Owner retains ultimate ownership of accounts, domain and renewal dates; developer access is limited to technical needs.

## 3. Privacy and data-flow summary

Because customer accounts are mandatory, the app collects personal data and must explain it in the Privacy Policy and consent notice (drafts to be prepared for owner approval; legal adviser availability pending). If in-app payment collection is later confirmed under D-24, additional payment data flows and compliance requirements will be assessed before implementation.

### 3.1 Data collected and retention

| Data | Source | Purpose | Retention |
|---|---|---|---|
| Customer name, phone number, optional email | Registration/profile and inquiry form | Account login, quote request follow-up, quotation delivery/password reset | Account lifetime + 24 months after last activity unless deletion requested |
| Inquiry details (products, quantities, delivery location, message) | Customer form | Generate and follow up on quotation requests | 24 months unless business/legal need requires longer |
| Quotation details and PDFs | Admin/staff | Customer request, business records, My Inquiries | Retained as business record; access restricted; archive/anonymise per retention policy |
| Staff account details and role/permission changes | Owner/Admin | Admin login, role management and audit | While authorised + audit retention |
| Billing owner/delegate details | Owner/providers | Account billing and access administration | Only on provider consoles/secured records; retained per business/legal need |
| Payment data | — | Not collected in current MVP build baseline; if in-app payment collection is confirmed under D-24, use tokenised payment provider (no card data stored on app servers) after privacy/security/PCI-DSS review | To be defined before implementation |
| Device token | — | Push notifications deferred to V1.1 | Not collected in MVP |
| Basic diagnostics/crash logs (Sentry) | App/API/admin | Stability and error monitoring | Per Sentry retention settings |
| First-party aggregate analytics events | App/API | Understand inquiry funnel and improve app | Aggregate; configured retention; no ad trackers |

### 3.2 Data access and protection rules

- Customers can view only their own profile, inquiries, quotations and issued PDFs; they must never see another customer's data. Customer isolation is enforced server-side (ownership checks, no IDOR).
- Staff see customer details only where needed for their role: Owner/Admin/Sales for inquiries and quotations; Inventory Staff only if the Owner grants inquiry permission; billing owners access billing consoles only, not customer PII unless separately authorised.
- All admin APIs require authentication and server-side role/permission checks; hiding a button is not enough. Admin can add/remove staff and change permissions; permission changes are audited.
- Because browsing requires login, catalogue, product, price, availability, content and inquiry endpoints require a valid customer session; only register/login/password-reset/health endpoints are unauthenticated. No product/price data is exposed without login.
- Auth, registration, password-reset and inquiry endpoints are rate-limited and abuse-protected; inquiry submission is validated and protected against spam/duplicates.
- Uploads restricted to authenticated admin users, with allowed formats/size limits.
- Passwords hashed with a strong algorithm (argon2/bcrypt); customer sessions in SecureStore; admin sessions httpOnly + Secure + SameSite cookies with CSRF protection; session rotation/expiry/revocation; admin staff deactivation invalidates sessions.
- Billing owners/delegates use 2FA on provider consoles, least-privilege roles and no shared credentials; Owner maintains renewal calendar and access list.
- Backups encrypted and access-restricted; restore tested before launch.
- No selling or renting customer data; no third-party advertising trackers in MVP.
- Privacy/grievance contact: business owner via business phone numbers/email (business email pending D-30).
- Account deletion requests are handled in-app; backend anonymises/soft-deletes the account, revokes sessions and retains only records required for legal/business retention (e.g., issued quotation history/audit) with restricted access.

### 3.3 Legal / compliance reminders (India)

- **DPDP Act 2023:** Provide clear notice of what data is collected and why; obtain consent where required; allow correction/erasure requests; provide grievance contact; apply reasonable security safeguards. Owner-approved draft Privacy Policy, Terms and consent text must be reviewed before launch; legal adviser availability pending.
- **App stores:** Privacy Policy URL and support URL are mandatory; App Privacy / Data safety declarations must match actual app/SDK behaviour; in-app account deletion is required because account creation is offered; App Review and Google Play App access declarations need demo account credentials because product browsing requires login. Business entity confirmed; register store accounts as business/organisation accounts where eligible.
- **Payments (only if later confirmed under D-24):** in-app online payment collection would require evaluation of PCI-DSS scope (use tokenised gateway), RBI/UPI/card rules as applicable, refunds/reconciliation, webhook security and privacy-notice updates. Current MVP build baseline collects no payment data.
- **Minimisation:** collect only name, phone, optional email for accounts; no unnecessary device permissions or advertising identifiers; define deletion procedures and keep admin audit logs.

## 4. Owner to add later (tracked; non-blocking after Phase 0 gate)

1. Real staff names/roles and any final permission changes (dummy staff data approved for build/demo).
2. Payment-method scope clarification (D-24) before any payment design.
3. Names/emails/payment details for the 3 billing owners; existing store/service accounts; business email/domain/DNS (D-29/D-30).
4. Legal adviser availability and owner approval of draft Privacy Policy, Terms and consent notice before launch; CA/owner confirmation of actual GST rates/quotation terms (D-14/D-34).

**Phase 0 gate approved by Owner on 26 December 2026.** No Phase 1 code, environments, accounts or payment integration have been created yet.
