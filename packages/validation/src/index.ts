import { z } from "zod";

/**
 * Reusable field schemas for MVP forms and API payloads.
 * Feature-specific request schemas are added in Phase 4 alongside the API contract.
 */

/** Customer / staff display name (2–80 characters). */
export const personNameSchema = z
  .string()
  .trim()
  .min(2, "Please enter your name.")
  .max(80, "Name is too long.");

/** Indian mobile number: 10 digits starting with 6–9, without country code. */
export const indianMobileSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number.");

/** Optional email address; an empty string is treated as not provided. */
export const optionalEmailSchema = z
  .union([z.literal(""), z.email("Enter a valid email address.")])
  .optional()
  .transform((value) => (value === "" ? undefined : value));

/** Booking / password baseline from D-05: password login, no SMS OTP in MVP. */
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(72, "Password is too long.");

/** Positive request quantity with at most 3 decimal places. */
export const quantitySchema = z
  .number()
  .positive("Quantity must be greater than zero.")
  .max(1_000_000, "Quantity is too large.")
  .refine(
    (value) => Math.abs(value * 1000 - Math.round(value * 1000)) < 1e-9,
    "Use at most 3 decimal places.",
  );
