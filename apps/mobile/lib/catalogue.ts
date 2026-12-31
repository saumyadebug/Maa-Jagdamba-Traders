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
  /** Short customer-facing selling points shown with the product. */
  features: string[];
  /**
   * Material type within the category (e.g. "OPC 53", "Fe-500D") — powers the
   * catalogue drill-down: category → company → type.
   */
  materialType?: string;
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

/** Filters the catalogue screen keeps in URL params, applied by `filterCatalogue`. */
export type CatalogueQuery = {
  /** Lower-cased free text matched against name, brand and description. */
  query?: string;
  /** Accepts a plain string because it usually comes from URL params. */
  categorySlug?: string | null;
  brandId?: string | null;
  materialType?: string | null;
  /** Brand list used to resolve names for the text search. */
  brands?: Brand[];
};

/**
 * Pure catalogue filter shared by the screen and unit tests — keeps the
 * category → company → type drill-down logic in one place.
 */
export function filterCatalogue(products: Product[], query: CatalogueQuery = {}): Product[] {
  const text = query.query?.trim().toLowerCase();
  return products.filter((product) => {
    if (query.categorySlug && product.categorySlug !== query.categorySlug) return false;
    if (query.brandId && product.brandId !== query.brandId) return false;
    if (query.materialType && product.materialType !== query.materialType) return false;
    if (text) {
      const brandName = query.brands?.find((brand) => brand.id === product.brandId)?.name ?? "";
      const haystack = `${product.name} ${brandName} ${product.description}`.toLowerCase();
      if (!haystack.includes(text)) return false;
    }
    return true;
  });
}

/** Companies that stock at least one product in the category (drill-down row 2). */
export function brandsForCategory(
  products: Product[],
  brands: Brand[],
  categorySlug: string | null,
): Brand[] {
  if (!categorySlug) return [];
  const stocked = new Set(
    products
      .filter((product) => product.categorySlug === categorySlug && product.brandId)
      .map((product) => product.brandId),
  );
  return brands.filter((brand) => stocked.has(brand.id));
}

/**
 * Material types inside a category, optionally narrowed to one company
 * (drill-down row 3). Sorted alphabetically for a stable chip order.
 */
export function materialTypesForCategory(
  products: Product[],
  categorySlug: string | null,
  brandId?: string | null,
): string[] {
  if (!categorySlug) return [];
  const types = new Set<string>();
  for (const product of products) {
    if (product.categorySlug !== categorySlug) continue;
    if (brandId && product.brandId !== brandId) continue;
    if (product.materialType) types.add(product.materialType);
  }
  return [...types].sort((a, b) => a.localeCompare(b));
}
