/**
 * Units of supply accepted in Phase 0 (D-21).
 * "tailor" from the owner's notes is recorded as "trolley".
 */
export const PRODUCT_UNITS = ["bag", "trolley", "kg", "tonne", "litre", "piece", "unit"] as const;

export type ProductUnit = (typeof PRODUCT_UNITS)[number];

export const PRODUCT_UNIT_LABELS: Record<ProductUnit, string> = {
  bag: "Bag",
  trolley: "Trolley",
  kg: "Kg",
  tonne: "Tonne",
  litre: "Litre",
  piece: "Piece",
  unit: "Unit",
};

/**
 * MVP product categories from the Blueprint. Kept as a plain list for now;
 * the full category table and admin editing arrive with the backend in Phase 4.
 */
export const CATEGORY_SLUGS = [
  "cement",
  "tmt-bars",
  "waterproofing",
  "sand-aggregate",
  "bricks-blocks",
  "chemicals",
  "other",
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

/**
 * Default unit of supply per category (D-21).
 * TMT bars / coils may also be quoted in tonne; the admin chooses the unit per product.
 */
export const DEFAULT_UNIT_BY_CATEGORY: Record<CategorySlug, ProductUnit> = {
  cement: "bag",
  "tmt-bars": "kg",
  waterproofing: "litre",
  "sand-aggregate": "trolley",
  "bricks-blocks": "piece",
  chemicals: "litre",
  other: "unit",
};

/** Units commonly offered for each category; admins may still choose another unit per product. */
export const COMMON_UNITS_BY_CATEGORY: Record<CategorySlug, readonly ProductUnit[]> = {
  cement: ["bag"],
  "tmt-bars": ["kg", "tonne"],
  waterproofing: ["litre", "bag"],
  "sand-aggregate": ["trolley", "tonne"],
  "bricks-blocks": ["piece"],
  chemicals: ["litre", "kg"],
  other: ["unit", "piece", "kg", "litre"],
};
