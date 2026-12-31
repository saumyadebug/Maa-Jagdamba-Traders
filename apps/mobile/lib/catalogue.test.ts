/**
 * Unit tests for the pure catalogue helpers the drill-down screen shares —
 * category → company → type filtering must stay deterministic.
 */
import {
  brandsForCategory,
  filterCatalogue,
  materialTypesForCategory,
  type Brand,
  type Product,
} from "./catalogue";

const BRANDS: Brand[] = [
  { id: "br-shakti", name: "Shakti Cement" },
  { id: "br-ultra", name: "UltraStrong Cement" },
  { id: "br-steelmax", name: "SteelMax TMT" },
];

function makeProduct(overrides: Partial<Product>): Product {
  return {
    id: "p-1",
    name: "Product",
    categorySlug: "cement",
    description: "A product",
    features: ["Feature one"],
    specs: [],
    unit: "bag",
    price: 100,
    availability: "AVAILABLE",
    bulkAvailable: false,
    lastUpdated: "2026-12-28T10:00:00+05:30",
    tileColor: "#F5ECDE",
    ...overrides,
  };
}

const PRODUCTS: Product[] = [
  makeProduct({
    id: "p-opc53",
    name: "OPC 53-Grade Cement",
    brandId: "br-shakti",
    materialType: "OPC 53",
  }),
  makeProduct({
    id: "p-ppc",
    name: "PPC Cement",
    brandId: "br-shakti",
    materialType: "PPC",
    price: 90,
  }),
  makeProduct({
    id: "p-opc43",
    name: "OPC 43-Grade Cement",
    brandId: "br-ultra",
    materialType: "OPC 43",
    description: "For plaster and masonry",
  }),
  makeProduct({
    id: "p-bar",
    name: "TMT Bar Fe-500",
    categorySlug: "tmt-bars",
    brandId: "br-steelmax",
    materialType: "Fe-500",
    unit: "kg",
  }),
];

describe("filterCatalogue", () => {
  it("filters by category, company and material type", () => {
    expect(filterCatalogue(PRODUCTS, { categorySlug: "cement" })).toHaveLength(3);
    expect(
      filterCatalogue(PRODUCTS, { categorySlug: "cement", brandId: "br-shakti" }),
    ).toHaveLength(2);
    expect(
      filterCatalogue(PRODUCTS, {
        categorySlug: "cement",
        brandId: "br-shakti",
        materialType: "OPC 53",
      }),
    ).toHaveLength(1);
    expect(filterCatalogue(PRODUCTS, { materialType: "Fe-500" })[0]?.id).toBe("p-bar");
  });

  it("matches free text against name, brand name and description", () => {
    expect(filterCatalogue(PRODUCTS, { query: "steelmax", brands: BRANDS })).toHaveLength(1);
    expect(filterCatalogue(PRODUCTS, { query: "plaster", brands: BRANDS })).toHaveLength(1);
    expect(filterCatalogue(PRODUCTS, { query: "OPC", brands: BRANDS })).toHaveLength(2);
    expect(filterCatalogue(PRODUCTS, { query: "zzz" })).toEqual([]);
  });

  it("returns everything when no filters are set", () => {
    expect(filterCatalogue(PRODUCTS)).toHaveLength(4);
  });
});

describe("brandsForCategory", () => {
  it("lists only companies stocking the category", () => {
    const cementBrands = brandsForCategory(PRODUCTS, BRANDS, "cement");
    expect(cementBrands.map((brand) => brand.id).sort()).toEqual(["br-shakti", "br-ultra"]);

    const tmtBrands = brandsForCategory(PRODUCTS, BRANDS, "tmt-bars");
    expect(tmtBrands.map((brand) => brand.id)).toEqual(["br-steelmax"]);
  });

  it("returns nothing without a category", () => {
    expect(brandsForCategory(PRODUCTS, BRANDS, null)).toEqual([]);
  });
});

describe("materialTypesForCategory", () => {
  it("lists the category's types alphabetically", () => {
    expect(materialTypesForCategory(PRODUCTS, "cement")).toEqual(["OPC 43", "OPC 53", "PPC"]);
  });

  it("narrows to one company when asked", () => {
    expect(materialTypesForCategory(PRODUCTS, "cement", "br-ultra")).toEqual(["OPC 43"]);
    expect(materialTypesForCategory(PRODUCTS, "cement", "br-steelmax")).toEqual([]);
  });

  it("returns nothing without a category", () => {
    expect(materialTypesForCategory(PRODUCTS, null)).toEqual([]);
  });
});
