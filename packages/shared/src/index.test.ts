import { describe, expect, it } from "vitest";

import {
  AVAILABILITY_LABELS,
  AVAILABILITY_STATUSES,
  BUSINESS_CONTACT,
  COMMON_UNITS_BY_CATEGORY,
  CATEGORY_SLUGS,
  DEFAULT_UNIT_BY_CATEGORY,
  formatInr,
  formatIstDate,
  INQUIRY_STATUSES,
  PRODUCT_UNITS,
  USER_ROLES,
} from "./index";

describe("shared domain constants", () => {
  it("defines the five confirmed MVP roles", () => {
    expect(USER_ROLES).toEqual(["CUSTOMER", "OWNER", "ADMIN", "INVENTORY_STAFF", "SALES_STAFF"]);
  });

  it("keeps four availability states and a separate bulk flag contract", () => {
    expect(AVAILABILITY_STATUSES).toEqual([
      "AVAILABLE",
      "LIMITED_STOCK",
      "OUT_OF_STOCK",
      "COMING_SOON",
    ]);
    expect(AVAILABILITY_LABELS).not.toHaveProperty("BULK_AVAILABLE");
  });

  it("records the confirmed inquiry lifecycle", () => {
    expect(INQUIRY_STATUSES).toContain("NEW");
    expect(INQUIRY_STATUSES).toContain("QUOTATION_SENT");
    expect(INQUIRY_STATUSES).toContain("COMPLETED");
    expect(INQUIRY_STATUSES).toContain("CANCELLED");
  });

  it("uses the confirmed primary WhatsApp number and both phone numbers", () => {
    expect(BUSINESS_CONTACT.phones).toEqual(["9798246752", "9905401595"]);
    expect(BUSINESS_CONTACT.primaryWhatsApp).toBe("9798246752");
  });

  it("applies the documented default units, including trolley for sand/aggregate", () => {
    expect(DEFAULT_UNIT_BY_CATEGORY.cement).toBe("bag");
    expect(DEFAULT_UNIT_BY_CATEGORY["sand-aggregate"]).toBe("trolley");
    expect(DEFAULT_UNIT_BY_CATEGORY["tmt-bars"]).toBe("kg");
    expect(COMMON_UNITS_BY_CATEGORY["tmt-bars"]).toEqual(["kg", "tonne"]);
    for (const slug of CATEGORY_SLUGS) {
      expect(PRODUCT_UNITS).toContain(DEFAULT_UNIT_BY_CATEGORY[slug]);
    }
  });
});

describe("formatting helpers", () => {
  it("formats INR with Indian digit grouping", () => {
    expect(formatInr("123456.5")).toBe("₹1,23,456.50");
    expect(formatInr(4999)).toBe("₹4,999.00");
  });

  it("formats dates in Asia/Kolkata", () => {
    // 2026-12-26 20:00 UTC is already 27 December in India (IST = UTC+5:30).
    expect(formatIstDate("2026-12-26T20:00:00.000Z")).toBe("27 Dec 2026");
  });

  it("rejects invalid money and dates", () => {
    expect(() => formatInr("not-a-number")).toThrow(RangeError);
    expect(() => formatIstDate("not-a-date")).toThrow(RangeError);
  });
});
