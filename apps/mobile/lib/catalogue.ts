/**
 * Customer-facing catalogue types (Phase 3, dummy-data build).
 *
 * These shapes describe what the customer screens render. Phase 4 replaces
 * the mock source with the real API; the screens keep consuming this shape
 * so the swap is a data-source change only.
 */
import type { AvailabilityStatus, CategorySlug, ProductUnit } from "@mjt/shared";

/** One of the seven Blueprint categories shown to customers. */
export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
};

export type Brand = {
  id: string;
  name: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  name: string;
  categorySlug: CategorySlug;
  brandId?: string;
  description: string;
  specs: ProductSpec[];
  unit: ProductUnit;
  /** One selling price per unit in ₹ (D-31: GST added extra, no MRP/discount). */
  price: number;
  availability: AvailabilityStatus;
  /** Separate bulk flag — not a quantity promise (D-10). */
  bulkAvailable: boolean;
  /** ISO timestamp of the last price/availability update (staleness display). */
  lastUpdated: string;
  featured?: boolean;
  /**
   * Placeholder tile colour for image-less dummy products (D-22).
   * Real photos arrive with Phase 6 content.
   */
  tileColor: string;
};

/** Default GST wording shown next to every price until real rates are confirmed. */
export const GST_NOTE = "GST extra as applicable" as const;
