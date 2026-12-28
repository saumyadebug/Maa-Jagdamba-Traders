/**
 * Role model for the single Maa Jagdamba Traders app.
 *
 * One installed app serves everyone: customers, staff and the owner. After
 * login (Phase 3+) the account's role decides which area of the app opens, so
 * each person only sees their own screens. Phase 1 ships the area structure
 * and placeholders; real screens arrive with Phase 3 (customer) and Phase 5
 * (staff/owner management).
 */

export const ROLES = ["customer", "staff", "owner"] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  customer: "Customer",
  staff: "Staff",
  owner: "Owner",
};

export const ROLE_HOME: Record<Role, string> = {
  customer: "/customer",
  staff: "/staff",
  owner: "/staff",
};

export const ROLE_BLURB: Record<Role, string> = {
  customer: "Browse products with prices, request quotations and track your inquiries.",
  staff: "Manage products, stock and inquiries, and prepare quotation drafts.",
  owner: "Full access: prices, staff permissions, quotations and everything else.",
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}
