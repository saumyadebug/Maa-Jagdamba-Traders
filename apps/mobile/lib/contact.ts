/**
 * Contact link builders (Phase 3, D-08/D-19: the real shop numbers).
 * Pure functions so they are trivially testable; screens open the URLs
 * with the platform Linking API.
 */
import { BUSINESS_CONTACT } from "@mjt/shared";

/** Indian numbers are dialled/stored nationally: 10 digits, no +91 here. */
export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  // Accept an explicit +91/0091 country prefix and normalise to 10 digits.
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 13 && digits.startsWith("0091")) return digits.slice(3);
  return digits;
}

/** tel: URL for the dialler (strips formatting from the displayed value). */
export function dialUrl(phone: string): string {
  return `tel:+91${normalizePhone(phone)}`;
}

/** wa.me click-to-chat URL with an optional prefilled message. */
export function whatsappUrl(
  phone: string = BUSINESS_CONTACT.primaryWhatsApp,
  message?: string,
): string {
  const base = `https://wa.me/91${normalizePhone(phone)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Default WhatsApp opener with a friendly prefilled greeting. */
export function defaultWhatsAppUrl(): string {
  return whatsappUrl(
    BUSINESS_CONTACT.primaryWhatsApp,
    "Hello Maa Jagdamba Traders, I found your number in the app.",
  );
}
