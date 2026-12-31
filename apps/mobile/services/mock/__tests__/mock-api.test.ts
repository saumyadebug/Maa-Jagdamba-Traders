/**
 * Phase 3 mock-service tests: auth, catalogue queries and inquiry submission.
 * The mock is the Phase 4 contract, so its behaviour is pinned here.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  DEMO_CREDENTIALS,
  MockError,
  mockDeleteAccount,
  mockGetBrands,
  mockGetCategories,
  mockGetInquiries,
  mockGetInquiry,
  mockGetProduct,
  mockGetProducts,
  mockGetVisitRequests,
  mockLogin,
  mockRegister,
  mockSubmitInquiry,
  mockSubmitVisitRequest,
  mockUpdateProfile,
  setMockLatency,
} from "../api";
import { assertSeedIntegrity, CATEGORIES, PRODUCTS } from "../data";

jest.mock("@react-native-async-storage/async-storage", () =>
  jest.requireActual("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

beforeEach(async () => {
  setMockLatency(0);
  await AsyncStorage.clear();
});

describe("dummy data integrity (D-22)", () => {
  it("passes the seed guard", () => {
    expect(() => assertSeedIntegrity()).not.toThrow();
  });

  it("covers all seven Blueprint categories", () => {
    expect(CATEGORIES.map((category) => category.slug).sort()).toEqual(
      [
        "bricks-blocks",
        "cement",
        "chemicals",
        "other",
        "sand-aggregate",
        "tmt-bars",
        "waterproofing",
      ].sort(),
    );
    for (const category of CATEGORIES) {
      expect(PRODUCTS.some((product) => product.categorySlug === category.slug)).toBe(true);
    }
  });

  it("has no MRP/discount fields and every product has a positive price", () => {
    for (const product of PRODUCTS) {
      expect(product.price).toBeGreaterThan(0);
      expect(product).not.toHaveProperty("mrp");
      expect(product).not.toHaveProperty("discount");
      expect(product).not.toHaveProperty("quantity");
    }
  });
});

describe("mock auth", () => {
  it("signs in the seeded demo account", async () => {
    const profile = await mockLogin(DEMO_CREDENTIALS.identifier, DEMO_CREDENTIALS.password);
    expect(profile.name).toBe(DEMO_CREDENTIALS.name);
    expect(profile.email).toBe(DEMO_CREDENTIALS.identifier);
  });

  it("rejects a wrong password with a friendly error", async () => {
    await expect(mockLogin(DEMO_CREDENTIALS.identifier, "nope")).rejects.toThrow(MockError);
    await expect(mockLogin(DEMO_CREDENTIALS.identifier, "nope")).rejects.toThrow(
      /Incorrect password/,
    );
  });

  it("rejects an unknown identifier", async () => {
    await expect(mockLogin("stranger@test.com", "whatever")).rejects.toThrow(/No account matches/);
  });

  it("registers a new account and can sign in afterwards", async () => {
    const profile = await mockRegister({
      name: "Ramesh Kumar",
      phone: "9876543210",
      email: "ramesh@example.com",
      password: "secret12",
    });
    expect(profile.name).toBe("Ramesh Kumar");

    const signedIn = await mockLogin("9876543210", "secret12");
    expect(signedIn.phone).toBe("9876543210");
  });

  it("rejects duplicate phone numbers and invalid input", async () => {
    await mockRegister({ name: "Asha Verma", phone: "9876543211", password: "secret12" });
    await expect(
      mockRegister({ name: "Asha Verma", phone: "9876543211", password: "secret12" }),
    ).rejects.toThrow(/already exists/);
    await expect(mockRegister({ name: "X", phone: "12345", password: "secret12" })).rejects.toThrow(
      MockError,
    );
    await expect(
      mockRegister({ name: "Valid Name", phone: "9876543212", password: "123" }),
    ).rejects.toThrow(/at least 6 characters/);
  });

  it("updates the profile and deletes the account", async () => {
    await mockRegister({ name: "Old Name", phone: "9876543213", password: "secret12" });
    const updated = await mockUpdateProfile("9876543213", {
      name: "New Name",
      phone: "9876543214",
    });
    expect(updated.name).toBe("New Name");

    const signedIn = await mockLogin("9876543214", "secret12");
    expect(signedIn.name).toBe("New Name");

    await mockDeleteAccount("9876543214");
    await expect(mockLogin("9876543214", "secret12")).rejects.toThrow(/No account matches/);
  });
});

describe("mock catalogue", () => {
  it("returns categories and brands", async () => {
    expect((await mockGetCategories()).length).toBe(7);
    expect((await mockGetBrands()).length).toBeGreaterThan(0);
  });

  it("filters by featured flag, category and search query", async () => {
    const featured = await mockGetProducts({ featured: true });
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((product) => product.featured)).toBe(true);

    const cement = await mockGetProducts({ categorySlug: "cement" });
    expect(cement.length).toBeGreaterThanOrEqual(3);
    expect(cement.every((product) => product.categorySlug === "cement")).toBe(true);

    const search = await mockGetProducts({ query: "steelmax" });
    expect(search.length).toBeGreaterThan(0);
    expect(
      search.every(
        (product) =>
          product.name.toLowerCase().includes("steelmax") || product.brandId === "br-steelmax",
      ),
    ).toBe(true);

    const nothing = await mockGetProducts({ query: "zzz-no-such-product" });
    expect(nothing).toEqual([]);
  });

  it("fetches a single product and 404s on unknown ids", async () => {
    const product = await mockGetProduct("p-cement-opc53");
    expect(product.unit).toBe("bag");
    await expect(mockGetProduct("missing")).rejects.toThrow(/not found/);
  });

  it("drills down category → company → material type", async () => {
    const cement = await mockGetProducts({ categorySlug: "cement" });
    expect(cement.length).toBeGreaterThanOrEqual(6);
    expect(cement.every((product) => product.categorySlug === "cement")).toBe(true);

    const shakti = await mockGetProducts({ categorySlug: "cement", brandId: "br-shakti" });
    expect(shakti.length).toBeGreaterThanOrEqual(2);
    expect(shakti.every((product) => product.brandId === "br-shakti")).toBe(true);

    const opc53 = await mockGetProducts({
      categorySlug: "cement",
      brandId: "br-shakti",
      materialType: "OPC 53",
    });
    expect(opc53).toHaveLength(1);
    expect(opc53[0]?.id).toBe("p-cement-opc53");

    const types = new Set(cement.map((product) => product.materialType));
    expect([...types].sort()).toEqual([
      "OPC 43",
      "OPC 53",
      "PPC",
      "Rapid Hardening",
      "Slag (GGBS)",
      "White",
    ]);
  });

  it("gives every product features and a material type", async () => {
    const products = await mockGetProducts();
    expect(products.length).toBeGreaterThanOrEqual(23);
    for (const product of products) {
      expect(product.features.length).toBeGreaterThan(0);
      expect(product.materialType).toBeTruthy();
    }
  });
});

describe("mock inquiries", () => {
  it("returns the demo inquiry history", async () => {
    const inquiries = await mockGetInquiries();
    expect(inquiries.length).toBeGreaterThanOrEqual(2);
    expect(inquiries[0]?.quotation?.ref).toMatch(/^QTN-\d{4}-\d{4}$/);
  });

  it("submits a valid inquiry with NEW status and a reference", async () => {
    const inquiry = await mockSubmitInquiry({
      items: [
        {
          productId: "p-cement-opc53",
          productName: "OPC 53-Grade Cement",
          quantity: 50,
          unit: "bag",
        },
      ],
      deliveryLocation: "Site: 24, Shanti Nagar Indore",
    });
    expect(inquiry.status).toBe("NEW");
    expect(inquiry.reference).toMatch(/^INQ-\d{4}-\d{4}$/);
    expect(inquiry.timeline).toHaveLength(1);
  });

  it("keeps submitted inquiries visible in the list and fetchable by id", async () => {
    const inquiry = await mockSubmitInquiry({
      items: [
        {
          productId: "p-tmt-fe500",
          productName: "TMT Bar Fe-500 (8–16 mm)",
          quantity: 100,
          unit: "kg",
        },
      ],
      deliveryLocation: "Site: Rajwada square Indore",
    });
    const list = await mockGetInquiries();
    expect(list.some((candidate) => candidate.id === inquiry.id)).toBe(true);
    // Newest submissions come first so the demo sees its own request on top.
    expect(list[0]?.id).toBe(inquiry.id);

    const fetched = await mockGetInquiry(inquiry.id);
    expect(fetched.reference).toBe(inquiry.reference);
    await expect(mockGetInquiry("missing")).rejects.toThrow(/not found/);
  });

  it("rejects empty items, zero quantities and short locations", async () => {
    await expect(mockSubmitInquiry({ items: [], deliveryLocation: "Indore" })).rejects.toThrow(
      /at least one product/,
    );
    await expect(
      mockSubmitInquiry({
        items: [{ productId: "p", productName: "P", quantity: 0, unit: "bag" }],
        deliveryLocation: "Indore site",
      }),
    ).rejects.toThrow(/quantity greater than zero/);
    await expect(
      mockSubmitInquiry({
        items: [{ productId: "p", productName: "P", quantity: 1, unit: "bag" }],
        deliveryLocation: "x",
      }),
    ).rejects.toThrow(/delivered/);
  });
});

describe("mock visit requests", () => {
  it("submits a valid visit with a VIS reference", async () => {
    const visit = await mockSubmitVisitRequest({
      name: "Ramesh Kumar",
      phone: "9876543210",
      location: "Site: 24, Shanti Nagar Indore",
      preferredTime: "Morning — 6:00 am to 12:00 pm",
      notes: "Third floor, no lift",
    });
    expect(visit.reference).toMatch(/^VIS-\d{4}-\d{4}$/);
    expect(visit.notes).toBe("Third floor, no lift");

    const list = await mockGetVisitRequests();
    expect(list[0]?.id).toBe(visit.id);
  });

  it("rejects short names, bad phones, short locations and missing times", async () => {
    await expect(
      mockSubmitVisitRequest({
        name: "X",
        phone: "9876543210",
        location: "Indore site",
        preferredTime: "Morning",
      }),
    ).rejects.toThrow(/full name/);
    await expect(
      mockSubmitVisitRequest({
        name: "Valid Name",
        phone: "12345",
        location: "Indore site",
        preferredTime: "Morning",
      }),
    ).rejects.toThrow(/10-digit/);
    await expect(
      mockSubmitVisitRequest({
        name: "Valid Name",
        phone: "9876543210",
        location: "x",
        preferredTime: "Morning",
      }),
    ).rejects.toThrow(/site visit/);
    await expect(
      mockSubmitVisitRequest({
        name: "Valid Name",
        phone: "9876543210",
        location: "Indore site",
        preferredTime: "",
      }),
    ).rejects.toThrow(/preferred time/);
  });
});
