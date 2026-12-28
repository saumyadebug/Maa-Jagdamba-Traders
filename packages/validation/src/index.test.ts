import { describe, expect, it } from "vitest";

import {
  indianMobileSchema,
  optionalEmailSchema,
  passwordSchema,
  personNameSchema,
  quantitySchema,
} from "./index";

describe("shared validation schemas", () => {
  it("accepts Indian mobile numbers and rejects malformed values", () => {
    expect(indianMobileSchema.parse(" 9798246752 ")).toBe("9798246752");
    expect(indianMobileSchema.safeParse("12345").success).toBe(false);
    expect(indianMobileSchema.safeParse("+919798246752").success).toBe(false);
    expect(indianMobileSchema.safeParse("5798246752").success).toBe(false);
  });

  it("normalises optional email", () => {
    expect(optionalEmailSchema.parse("")).toBeUndefined();
    expect(optionalEmailSchema.parse("owner@example.com")).toBe("owner@example.com");
    expect(optionalEmailSchema.safeParse("not-an-email").success).toBe(false);
  });

  it("enforces the baseline password and name rules", () => {
    expect(passwordSchema.safeParse("short").success).toBe(false);
    expect(passwordSchema.safeParse("demo-pass-123").success).toBe(true);
    expect(personNameSchema.parse("  Ramesh Kumar ")).toBe("Ramesh Kumar");
    expect(personNameSchema.safeParse("R").success).toBe(false);
  });

  it("validates positive quantities with up to three decimals", () => {
    expect(quantitySchema.safeParse(2.5).success).toBe(true);
    expect(quantitySchema.safeParse(0.125).success).toBe(true);
    expect(quantitySchema.safeParse(0).success).toBe(false);
    expect(quantitySchema.safeParse(-1).success).toBe(false);
    expect(quantitySchema.safeParse(1.2345).success).toBe(false);
  });
});
