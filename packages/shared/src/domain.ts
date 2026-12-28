/**
 * Roles confirmed in Phase 0 (D-18). Permission checks are enforced server-side
 * in later phases; this list is the single shared source for role names.
 */
export const USER_ROLES = ["CUSTOMER", "OWNER", "ADMIN", "INVENTORY_STAFF", "SALES_STAFF"] as const;

export type UserRole = (typeof USER_ROLES)[number];

/** Customer-visible availability states (D-10). Bulk Available is a separate boolean. */
export const AVAILABILITY_STATUSES = [
  "AVAILABLE",
  "LIMITED_STOCK",
  "OUT_OF_STOCK",
  "COMING_SOON",
] as const;

export type AvailabilityStatus = (typeof AVAILABILITY_STATUSES)[number];

export const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  AVAILABLE: "Available",
  LIMITED_STOCK: "Limited Stock",
  OUT_OF_STOCK: "Out of Stock",
  COMING_SOON: "Coming Soon",
};

/** Inquiry lifecycle (Blueprint §4.7). */
export const INQUIRY_STATUSES = [
  "NEW",
  "CONTACTED",
  "QUOTATION_SENT",
  "NEGOTIATION",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
  "REJECTED",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  QUOTATION_SENT: "Quotation Sent",
  NEGOTIATION: "Negotiation",
  CONFIRMED: "Confirmed",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  REJECTED: "Rejected",
};
