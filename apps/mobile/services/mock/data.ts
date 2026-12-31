/**
 * DUMMY demo data for Phase 3 (D-22: owner-approved dummy names, prices,
 * stock and photos for the first demo). NOTHING here is real inventory:
 * every price is illustrative, no live quantity is ever promised (D-10),
 * and real catalogue content replaces this before launch (Phase 6).
 *
 * Categories, units and availability values come from `@mjt/shared`, so the
 * mock obeys exactly the same rules the real API will.
 */
import {
  AVAILABILITY_STATUSES,
  CATEGORY_SLUGS,
  DEFAULT_UNIT_BY_CATEGORY,
  type AvailabilityStatus,
  type CategorySlug,
} from "@mjt/shared";

import type { Brand, Category, Product } from "@/lib/catalogue";
import type { Inquiry } from "@/lib/inquiries";

export const CATEGORIES: Category[] = [
  { slug: "cement", name: "Cement", blurb: "OPC & PPC bags for all construction grades" },
  { slug: "tmt-bars", name: "TMT Bars", blurb: "Fe-500 & Fe-500D bars and coils" },
  {
    slug: "waterproofing",
    name: "Waterproofing",
    blurb: "Chemical treatments, coatings and sealants",
  },
  {
    slug: "sand-aggregate",
    name: "Sand & Aggregate",
    blurb: "River sand, M-sand, gravel and crushed stone",
  },
  {
    slug: "bricks-blocks",
    name: "Bricks & Blocks",
    blurb: "Clay bricks, fly-ash blocks and pavers",
  },
  { slug: "chemicals", name: "Chemicals", blurb: "Admixtures, solvents and site chemicals" },
  { slug: "other", name: "Other Materials", blurb: "Wire, pipes, hardware and misc. supplies" },
];

/** Dummy brand names — plausible but fictional (D-22). */
export const BRANDS: Brand[] = [
  { id: "br-shakti", name: "Shakti Cement" },
  { id: "br-ultra", name: "UltraStrong Cement" },
  { id: "br-bharat", name: "Bharat Cement" },
  { id: "br-steelmax", name: "SteelMax TMT" },
  { id: "br-ganga", name: "Ganga Sand" },
  { id: "br-aquaguard", name: "AquaGuard" },
  { id: "br-rocksolid", name: "RockSolid" },
  { id: "br-buildwell", name: "BuildWell" },
  { id: "br-sitepro", name: "SitePro Chemicals" },
];

/** Heritage-adjacent placeholder tile colours for image-less dummy products. */
const TILE = {
  maroon: "#5B1F1A",
  gold: "#F0C67D",
  terracotta: "#9A562B",
  ivory: "#F5ECDE",
  sage: "#37653C",
  slate: "#456285",
  clay: "#A83A2D",
} as const;

const UPDATED = "2026-12-28T10:00:00+05:30";

type Seed = {
  id: string;
  name: string;
  categorySlug: CategorySlug;
  brandId?: string;
  description: string;
  features?: string[];
  /** Material type chip (e.g. "OPC 53") for the catalogue drill-down. */
  materialType?: string;
  specs: [string, string][];
  price: number;
  availability?: AvailabilityStatus;
  bulkAvailable?: boolean;
  featured?: boolean;
  tileColor: string;
};

const SEEDS: Seed[] = [
  // Cement
  {
    id: "p-cement-opc53",
    name: "OPC 53-Grade Cement",
    categorySlug: "cement",
    brandId: "br-shakti",
    description:
      "Ordinary Portland Cement 53 grade for general reinforced concrete and masonry work. Sold per 50 kg bag.",
    features: [
      "53-grade for RCC, slabs and columns",
      "Normal setting time",
      "Packed in 50 kg bags",
    ],
    materialType: "OPC 53",
    specs: [
      ["Grade", "OPC 53"],
      ["Pack size", "50 kg bag"],
      ["Setting time", "Normal"],
      ["Use", "RCC, slabs, columns"],
    ],
    price: 420,
    bulkAvailable: true,
    featured: true,
    tileColor: TILE.ivory,
  },
  {
    id: "p-cement-ppc",
    name: "PPC Portland Pozzolana Cement",
    categorySlug: "cement",
    brandId: "br-shakti",
    description:
      "Blended cement with fly ash — better durability for plastering and masonry. Sold per 50 kg bag.",
    features: [
      "Fly-ash blended for lasting durability",
      "Best for plaster and masonry",
      "Packed in 50 kg bags",
    ],
    materialType: "PPC",
    specs: [
      ["Grade", "PPC"],
      ["Pack size", "50 kg bag"],
      ["Use", "Plaster, masonry"],
    ],
    price: 385,
    availability: "LIMITED_STOCK",
    tileColor: TILE.gold,
  },
  {
    id: "p-cement-white",
    name: "White Cement (premium finish)",
    categorySlug: "cement",
    brandId: "br-bharat",
    description:
      "White cement for decorative finishes, tile jointing and mosaic work. Sold per 50 kg bag.",
    features: ["Bright decorative finish", "Tile jointing and mosaic work", "Packed in 50 kg bags"],
    materialType: "White",
    specs: [
      ["Pack size", "50 kg bag"],
      ["Use", "Decorative finish"],
    ],
    price: 780,
    availability: "COMING_SOON",
    tileColor: TILE.ivory,
  },
  {
    id: "p-cement-opc43",
    name: "OPC 43-Grade Cement",
    categorySlug: "cement",
    brandId: "br-ultra",
    description:
      "Ordinary Portland Cement 43 grade for plastering, masonry and general concrete work. Sold per 50 kg bag.",
    features: [
      "43-grade for plaster and masonry",
      "Smooth finish for blockwork",
      "Packed in 50 kg bags",
    ],
    materialType: "OPC 43",
    specs: [
      ["Grade", "OPC 43"],
      ["Pack size", "50 kg bag"],
      ["Use", "Plaster, masonry"],
    ],
    price: 395,
    bulkAvailable: true,
    tileColor: TILE.gold,
  },
  {
    id: "p-cement-slag",
    name: "Slag Cement (GGBS)",
    categorySlug: "cement",
    brandId: "br-ultra",
    description:
      "Slag-blended cement with low heat of hydration — suited to foundations and mass concrete. Sold per 50 kg bag.",
    features: [
      "Low heat of hydration",
      "Ideal for foundations and dams",
      "Durable, sulphate resistant",
    ],
    materialType: "Slag (GGBS)",
    specs: [
      ["Blend", "GGBS slag"],
      ["Pack size", "50 kg bag"],
      ["Use", "Foundations, mass concrete"],
    ],
    price: 445,
    bulkAvailable: true,
    tileColor: TILE.sage,
  },
  {
    id: "p-cement-rapid",
    name: "Rapid Hardening Cement",
    categorySlug: "cement",
    brandId: "br-bharat",
    description:
      "Early-strength cement for quick repairs, roads and time-bound concreting. Sold per 50 kg bag.",
    features: ["Early strength gain", "For quick repairs and roads", "Packed in 50 kg bags"],
    materialType: "Rapid Hardening",
    specs: [
      ["Grade", "Rapid hardening"],
      ["Pack size", "50 kg bag"],
      ["Use", "Repairs, roads"],
    ],
    price: 485,
    bulkAvailable: true,
    tileColor: TILE.clay,
  },
  // TMT bars
  {
    id: "p-tmt-fe500",
    name: "TMT Bar Fe-500 (8–16 mm)",
    categorySlug: "tmt-bars",
    brandId: "br-steelmax",
    description:
      "Thermo-mechanically treated bars, Fe-500 grade, cut to site length. Price per kg.",
    features: ["Fe-500 grade, 8–16 mm", "Cut to site length", "Corrosion-resistant finish"],
    materialType: "Fe-500",
    specs: [
      ["Grade", "Fe-500"],
      ["Diameters", "8, 10, 12, 16 mm"],
      ["Finish", "Corrosion resistant"],
    ],
    price: 68,
    bulkAvailable: true,
    featured: true,
    tileColor: TILE.slate,
  },
  {
    id: "p-tmt-fe500d",
    name: "TMT Bar Fe-500D (earthquake grade)",
    categorySlug: "tmt-bars",
    brandId: "br-steelmax",
    description:
      "High-ductility Fe-500D bars for seismic zones. Price per kg; tonne rates on request.",
    features: ["Earthquake-grade high ductility", "IS 1786 certified", "8–25 mm diameters"],
    materialType: "Fe-500D",
    specs: [
      ["Grade", "Fe-500D"],
      ["Diameters", "8–25 mm"],
      ["Certification", "IS 1786"],
    ],
    price: 72,
    availability: "LIMITED_STOCK",
    bulkAvailable: true,
    tileColor: TILE.slate,
  },
  {
    id: "p-tmt-coil",
    name: "TMT Binding Wire Coil",
    categorySlug: "tmt-bars",
    brandId: "br-steelmax",
    description: "Annealed binding wire for tying reinforcement, 1 kg coil.",
    features: ["Annealed 1 kg coil", "20–22 gauge", "For tying reinforcement"],
    materialType: "Binding Wire",
    specs: [
      ["Weight", "1 kg"],
      ["Gauge", "20–22"],
    ],
    price: 95,
    tileColor: TILE.terracotta,
  },
  // Waterproofing
  {
    id: "p-wp-liquid",
    name: "Liquid Waterproofing Compound (20 L)",
    categorySlug: "waterproofing",
    brandId: "br-aquaguard",
    description:
      "Acrylic-based liquid membrane for terraces, tanks and wet areas. Covers approx. 30–40 sq ft per coat.",
    features: [
      "Flexible acrylic membrane",
      "For terraces, tanks and wet areas",
      "30–40 sq ft per coat",
    ],
    materialType: "Liquid Membrane",
    specs: [
      ["Pack", "20 litre drum"],
      ["Coverage", "30–40 sq ft/coat"],
      ["Coats", "2 recommended"],
    ],
    price: 4200,
    featured: true,
    tileColor: TILE.sage,
  },
  {
    id: "p-wp-powder",
    name: "Cementitious Waterproofing Powder (25 kg)",
    categorySlug: "waterproofing",
    brandId: "br-aquaguard",
    description: "Two-component cementitious coating for basements, sunken slabs and water tanks.",
    features: [
      "Two-component cementitious coat",
      "Basements, sunken slabs, tanks",
      "2 coats for full protection",
    ],
    materialType: "Cementitious Powder",
    specs: [
      ["Pack", "25 kg"],
      ["Layers", "2 coats"],
      ["Area", "Basements, tanks"],
    ],
    price: 2650,
    availability: "OUT_OF_STOCK",
    tileColor: TILE.sage,
  },
  // Sand & aggregate
  {
    id: "p-sand-river",
    name: "River Sand",
    categorySlug: "sand-aggregate",
    brandId: "br-ganga",
    description:
      "Washed river sand for plastering and brickwork. Sold per trolley; capacity varies by load.",
    features: ["Silt-free washed sand", "Ideal for plaster and brickwork", "Delivered by trolley"],
    materialType: "River Sand",
    specs: [
      ["Unit", "Trolley"],
      ["Quality", "Washed, silt-free"],
    ],
    price: 5800,
    bulkAvailable: true,
    featured: true,
    tileColor: TILE.gold,
  },
  {
    id: "p-sand-msand",
    name: "Manufactured Sand (M-Sand)",
    categorySlug: "sand-aggregate",
    brandId: "br-ganga",
    description: "Crushed manufactured sand for concrete and blockwork. Sold per trolley.",
    features: ["Machine-crushed, consistent grading", "For concrete and blockwork", "Silt-free"],
    materialType: "M-Sand",
    specs: [
      ["Unit", "Trolley"],
      ["Use", "Concrete, blocks"],
    ],
    price: 5200,
    bulkAvailable: true,
    tileColor: TILE.gold,
  },
  {
    id: "p-agg-gravel",
    name: "20 mm Crushed Gravel (20 mm metal)",
    categorySlug: "sand-aggregate",
    description: "Washed 20 mm aggregate for concrete mixes. Sold per trolley.",
    features: ["Washed 20 mm metal", "For RCC concrete mixes", "Delivered by trolley"],
    materialType: "20 mm Gravel",
    specs: [
      ["Size", "20 mm"],
      ["Unit", "Trolley"],
    ],
    price: 6100,
    availability: "LIMITED_STOCK",
    bulkAvailable: true,
    tileColor: TILE.clay,
  },
  // Bricks & blocks
  {
    id: "p-brick-clay",
    name: "Clay Bricks (first class)",
    categorySlug: "bricks-blocks",
    brandId: "br-rocksolid",
    description: "Machine-made first-class clay bricks, sold per 1000 pieces.",
    features: ["First-class machine-made", "Uniform 9×4×3 in size", "Sold per 1000 pieces"],
    materialType: "Clay Brick",
    specs: [
      ["Size", "9×4×3 in"],
      ["Grade", "First class"],
      ["Unit", "1000 pcs"],
    ],
    price: 9500,
    bulkAvailable: true,
    tileColor: TILE.clay,
  },
  {
    id: "p-block-flyash",
    name: "Fly-Ash Blocks 6-inch",
    categorySlug: "bricks-blocks",
    brandId: "br-rocksolid",
    description: "Solid fly-ash cement blocks for partition and outer walls. Sold per piece.",
    features: ["Solid fly-ash cement", "For partitions and outer walls", "Lighter than clay brick"],
    materialType: "Fly-Ash Block",
    specs: [
      ["Size", "6 in solid"],
      ["Use", "Walls, partitions"],
    ],
    price: 52,
    featured: true,
    bulkAvailable: true,
    tileColor: TILE.ivory,
  },
  {
    id: "p-paver-z",
    name: "Z-Shape Paver Blocks",
    categorySlug: "bricks-blocks",
    brandId: "br-buildwell",
    description: "Interlocking pavers for driveways and pathways. Sold per sq ft laid quantity.",
    features: ["Interlocking Z design", "For driveways and pathways", "60 mm thick, durable"],
    materialType: "Paver Block",
    specs: [
      ["Shape", "Z interlock"],
      ["Thickness", "60 mm"],
    ],
    price: 38,
    availability: "COMING_SOON",
    tileColor: TILE.terracotta,
  },
  // Chemicals
  {
    id: "p-chem-admixture",
    name: "Super Plasticizer Admixture (5 L)",
    categorySlug: "chemicals",
    brandId: "br-sitepro",
    description: "Water-reducing admixture for workable concrete at low water-cement ratio.",
    features: [
      "High water reduction",
      "Better workability, stronger concrete",
      "Low dosage 0.5–1.5%",
    ],
    materialType: "Admixture",
    specs: [
      ["Pack", "5 litre"],
      ["Dosage", "0.5–1.5% of cement"],
    ],
    price: 1450,
    tileColor: TILE.slate,
  },
  {
    id: "p-chem-hardener",
    name: "Floor Hardener (25 kg)",
    categorySlug: "chemicals",
    brandId: "br-sitepro",
    description: "Dry-shake floor hardener for industrial floors — improves wear resistance.",
    features: ["Dry-shake application", "Wear-resistant industrial floors", "25 kg pack"],
    materialType: "Floor Hardener",
    specs: [
      ["Pack", "25 kg"],
      ["Use", "Industrial floors"],
    ],
    price: 3100,
    availability: "LIMITED_STOCK",
    tileColor: TILE.slate,
  },
  {
    id: "p-chem-thinner",
    name: "Paint Thinner (10 L)",
    categorySlug: "chemicals",
    brandId: "br-sitepro",
    description: "General-purpose thinner for site painting and equipment cleaning.",
    features: ["Fast-drying", "For site painting and cleaning", "10 litre pack"],
    materialType: "Thinner",
    specs: [["Pack", "10 litre"]],
    price: 1250,
    tileColor: TILE.terracotta,
  },
  // Other
  {
    id: "p-other-giwire",
    name: "GI Binding Wire (1 kg)",
    categorySlug: "other",
    description: "Galvanised binding wire for general site use.",
    features: ["Galvanised, rust-resistant", "22 gauge", "1 kg coil"],
    materialType: "Binding Wire",
    specs: [
      ["Weight", "1 kg"],
      ["Gauge", "22"],
    ],
    price: 135,
    tileColor: TILE.ivory,
  },
  {
    id: "p-other-pipe",
    name: "UPVC Pipe 4-inch (6 m length)",
    categorySlug: "other",
    description: "Pressure-grade UPVC pipe for drainage and water supply lines.",
    features: ["Pressure-grade UPVC", "For drainage and water supply", "6 m length, 4 inch"],
    materialType: "UPVC Pipe",
    specs: [
      ["Diameter", "4 inch"],
      ["Length", "6 m"],
      ["Grade", "Pressure"],
    ],
    price: 690,
    availability: "OUT_OF_STOCK",
    tileColor: TILE.sage,
  },
  {
    id: "p-other-bathroom",
    name: "Bathroom Fittings Combo (demo)",
    categorySlug: "other",
    description: "Placeholder combo listing to show mixed-basket quotes in the demo.",
    features: ["Tap, shower and accessories", "Single-quote mixed basket", "Demo listing"],
    materialType: "Combo",
    specs: [["Includes", "Tap, shower, accessories"]],
    price: 2450,
    tileColor: TILE.gold,
  },
];

function seedToProduct(seed: Seed): Product {
  const unit = DEFAULT_UNIT_BY_CATEGORY[seed.categorySlug];
  return {
    id: seed.id,
    name: seed.name,
    categorySlug: seed.categorySlug,
    brandId: seed.brandId,
    description: seed.description,
    features: seed.features ?? [],
    materialType: seed.materialType,
    specs: seed.specs.map(([label, value]) => ({ label, value })),
    unit,
    price: seed.price,
    availability: seed.availability ?? "AVAILABLE",
    bulkAvailable: seed.bulkAvailable ?? false,
    featured: seed.featured,
    lastUpdated: UPDATED,
    tileColor: seed.tileColor,
  };
}

export const PRODUCTS: Product[] = SEEDS.map(seedToProduct);

/**
 * Two dummy inquiries attached to the demo customer account so My Inquiries
 * has realistic content on first open (D-22).
 */
export const DEMO_INQUIRIES: Inquiry[] = [
  {
    id: "inq-1001",
    reference: "INQ-2026-1001",
    createdAt: "2026-12-27T11:20:00+05:30",
    deliveryLocation: "Site: 24, Shanti Nagar Indore",
    items: [
      {
        productId: "p-cement-opc53",
        productName: "OPC 53-Grade Cement",
        quantity: 120,
        unit: "bag",
      },
      { productId: "p-sand-river", productName: "River Sand", quantity: 2, unit: "trolley" },
    ],
    status: "QUOTATION_SENT",
    timeline: [
      { status: "NEW", at: "2026-12-27T11:20:00+05:30", note: "Inquiry submitted from the app" },
      {
        status: "CONTACTED",
        at: "2026-12-27T15:05:00+05:30",
        note: "Called to confirm quantities",
      },
      {
        status: "QUOTATION_SENT",
        at: "2026-12-28T10:40:00+05:30",
        note: "Quotation QTN-2026-0042 issued",
      },
    ],
    quotation: {
      ref: "QTN-2026-0042",
      issuedAt: "2026-12-28T10:40:00+05:30",
      validUntil: "2027-01-04T10:40:00+05:30",
      lines: [
        {
          description: "OPC 53-Grade Cement (50 kg bag)",
          quantity: 120,
          unit: "bag",
          rate: 415,
          amount: 49800,
        },
        {
          description: "River Sand (trolley)",
          quantity: 2,
          unit: "trolley",
          rate: 5800,
          amount: 11600,
        },
      ],
      deliveryNote: "Delivery charges to be confirmed for your location",
      termsNote: "Prices are indicative and valid for 7 days. GST extra as applicable.",
      pdfReady: true,
    },
  },
  {
    id: "inq-1002",
    reference: "INQ-2026-1002",
    createdAt: "2026-12-29T09:05:00+05:30",
    deliveryLocation: "Site: Vijay Nagar extension, Indore",
    items: [
      {
        productId: "p-tmt-fe500",
        productName: "TMT Bar Fe-500 (8–16 mm)",
        quantity: 500,
        unit: "kg",
      },
    ],
    status: "CONTACTED",
    timeline: [
      { status: "NEW", at: "2026-12-29T09:05:00+05:30", note: "Inquiry submitted from the app" },
      { status: "CONTACTED", at: "2026-12-29T12:30:00+05:30", note: "Confirming bar diameters" },
    ],
  },
];

/** Guard used by tests: every seed must map onto a valid shared status. */
export function assertSeedIntegrity(): void {
  const seenIds = new Set<string>();
  const brandIds = new Set(BRANDS.map((brand) => brand.id));
  for (const product of PRODUCTS) {
    if (!(AVAILABILITY_STATUSES as readonly string[]).includes(product.availability)) {
      throw new Error(`Invalid availability on ${product.id}`);
    }
    if (!(CATEGORY_SLUGS as readonly string[]).includes(product.categorySlug)) {
      throw new Error(`Invalid category on ${product.id}`);
    }
    if (product.price <= 0) {
      throw new Error(`Invalid price on ${product.id}`);
    }
    if (product.features.length === 0) {
      throw new Error(`Missing features on ${product.id}`);
    }
    if (!product.materialType) {
      throw new Error(`Missing materialType on ${product.id}`);
    }
    if (product.brandId && !brandIds.has(product.brandId)) {
      throw new Error(`Unknown brand on ${product.id}`);
    }
    if (seenIds.has(product.id)) {
      throw new Error(`Duplicate product id ${product.id}`);
    }
    seenIds.add(product.id);
  }

  // Every brand must stock at least one product, otherwise it would be
  // invisible in the Home "Materials we stock" dropdowns.
  const usedBrands = new Set(
    PRODUCTS.map((product) => product.brandId).filter((id): id is string => Boolean(id)),
  );
  for (const brand of BRANDS) {
    if (!usedBrands.has(brand.id)) {
      throw new Error(`Brand ${brand.id} stocks no product`);
    }
  }
}
