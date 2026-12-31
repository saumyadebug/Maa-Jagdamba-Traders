/** Project-wide constants shared by the Android/iOS app and API. */
export const APP_NAME = "Maa Jagdamba Traders" as const;
export const API_VERSION = "v1" as const;
export const CURRENCY = "INR" as const;
export const CURRENCY_SYMBOL = "₹" as const;
export const LOCALE = "en-IN" as const;
export const TIME_ZONE = "Asia/Kolkata" as const;

/** Primary contact details accepted for the demo (D-19, hours revised by D-37). */
export const BUSINESS_CONTACT = {
  phones: ["9798246752", "9905401595"],
  primaryWhatsApp: "9798246752",
  hours: "6:00 am – 9:00 pm, all 7 days",
} as const;
