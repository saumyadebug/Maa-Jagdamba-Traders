/**
 * Customer content pages (MVP_Scope #14) — About, Gallery, Delivery, FAQ,
 * Contact, Privacy, Terms.
 *
 * ALL copy here is placeholder text for the demo (D-22): the final wording,
 * policy text and photos are added after the owner's Phase 3 review. The
 * pages render a "placeholder copy" badge so nobody mistakes it for final.
 * Rules that shape the copy: general delivery wording only (D-15), no
 * testimonials (D-11), no invented email address (D-30 still open).
 * Shop hours come from BUSINESS_CONTACT so they can never drift (D-37).
 */
import { BUSINESS_CONTACT } from "@mjt/shared";

export const CONTENT_SLUGS = [
  "about",
  "gallery",
  "delivery",
  "faq",
  "contact",
  "privacy",
  "terms",
] as const;

export type ContentSlug = (typeof CONTENT_SLUGS)[number];

export type ContentBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "faq"; items: { question: string; answer: string }[] }
  | { kind: "contact" }
  | { kind: "gallery" };

export type ContentPage = {
  slug: ContentSlug;
  title: string;
  subtitle: string;
  blocks: ContentBlock[];
};

/** Order shown in the Home "Information" section. */
export const CONTENT_NAV: { slug: ContentSlug; label: string; blurb: string }[] = [
  { slug: "about", label: "About us", blurb: "Who we are and what we supply" },
  { slug: "gallery", label: "Gallery", blurb: "Shop and site photos" },
  { slug: "delivery", label: "Delivery information", blurb: "How deliveries are arranged" },
  { slug: "faq", label: "FAQ", blurb: "Common questions answered" },
  { slug: "contact", label: "Contact us", blurb: "Phone, WhatsApp and shop hours" },
  { slug: "privacy", label: "Privacy policy", blurb: "How your details are handled" },
  { slug: "terms", label: "Terms of use", blurb: "Rules for using this app" },
];

export const CONTENT_PAGES: Record<ContentSlug, ContentPage> = {
  about: {
    slug: "about",
    title: "About us",
    subtitle: "Construction material supplier",
    blocks: [
      {
        kind: "paragraph",
        text: "Maa Jagdamba Traders supplies cement, TMT bars, waterproofing products, sand and aggregate, bricks and blocks, chemicals and general site material to builders, contractors and families.",
      },
      {
        kind: "paragraph",
        text: "This is placeholder copy for the demo build — the final story about the shop, our team and our work will be added after your review.",
      },
      {
        kind: "list",
        items: [
          "Seven material categories covering most day-to-day site needs",
          "Quotations prepared by the shop for every serious request",
          `Open ${BUSINESS_CONTACT.hours}`,
        ],
      },
    ],
  },
  gallery: {
    slug: "gallery",
    title: "Gallery",
    subtitle: "Our shop, loading and site deliveries",
    blocks: [
      {
        kind: "paragraph",
        text: "Real photos of the yard, stock and deliveries will be added here once the shop photos are finalised. This demo shows placeholder tiles only.",
      },
      { kind: "gallery" },
    ],
  },
  delivery: {
    slug: "delivery",
    title: "Delivery information",
    subtitle: "General guidance — confirmed per order",
    blocks: [
      {
        kind: "paragraph",
        text: "We arrange delivery of your material to your site in and around the city. Every delivery is confirmed for your specific order — nothing below is a fixed promise.",
      },
      {
        kind: "list",
        items: [
          "Tell us your site location when you request a quotation — we confirm whether we can deliver and what the charges will be",
          "Delivery charges depend on distance, load and access at the site",
          "Loading and unloading help depends on the site; mention your needs in the request",
          `Delivery timings follow shop hours: ${BUSINESS_CONTACT.hours}`,
        ],
      },
      {
        kind: "paragraph",
        text: "For anything unusual (heavy lifts, tight lanes, fixed deadlines), call the shop before ordering so we can tell you honestly what is possible.",
      },
    ],
  },
  faq: {
    slug: "faq",
    title: "FAQ",
    subtitle: "Questions customers ask most",
    blocks: [
      {
        kind: "faq",
        items: [
          {
            question: "Do I need an account to see prices?",
            answer:
              "Yes. Prices are shown after sign-in so that genuine site requirements can be served better. Creating an account takes under a minute.",
          },
          {
            question: "Are the prices shown final?",
            answer:
              "The price shown is one price per unit and excludes GST, which is added as applicable. For current rates on larger quantities, send a quotation request — quotations are valid for 7 days from issue.",
          },
          {
            question: "How do I get a quotation?",
            answer:
              "Add the products you need with quantities and your site location, then send the request from the app. Our team replies on WhatsApp or by phone.",
          },
          {
            question: "Can I rely on the availability shown?",
            answer:
              "Availability moves through the yard every day, so the status shown is indicative. Call the shop to confirm before you travel.",
          },
          {
            question: "Do you deliver?",
            answer:
              "Yes, deliveries are arranged per order for sites in and around the city. The charges are confirmed for your location with your quotation.",
          },
          {
            question: "How do I pay?",
            answer:
              "Payment options are being finalised. For now, every order is confirmed directly with the shop — no payment is collected inside the app.",
          },
        ],
      },
    ],
  },
  contact: {
    slug: "contact",
    title: "Contact us",
    subtitle: "Call or WhatsApp the shop",
    blocks: [
      {
        kind: "paragraph",
        text: "The quickest way to reach us is a call or WhatsApp during shop hours. Message replies follow the same hours.",
      },
      { kind: "contact" },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    subtitle: "Draft placeholder — final version before launch",
    blocks: [
      {
        kind: "paragraph",
        text: "This is a placeholder policy for the demo build. The final policy will be reviewed with the shop owner before launch.",
      },
      {
        kind: "list",
        items: [
          "Your name, mobile number and email (if you add one) are used only for your account and your quotation requests",
          "In this demo build your details stay on your phone and are not sent anywhere",
          "In the live app, your details are used to prepare quotations and contact you about your orders — nothing else",
          "We do not sell your details or show them to advertisers",
          "You can delete your account at any time from the Profile screen",
          "Questions about your data? Call the shop on the numbers given on the Contact page",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of use",
    subtitle: "Draft placeholder — final version before launch",
    blocks: [
      {
        kind: "paragraph",
        text: "This is a placeholder terms page for the demo build. The final terms will be reviewed with the shop owner before launch.",
      },
      {
        kind: "list",
        items: [
          "Prices shown are indicative per unit and exclude GST, which is added as applicable",
          "A quotation is an offer valid for 7 days from issue and is confirmed only when the shop accepts the order",
          "Availability shown is indicative; final confirmation happens with the shop",
          "Delivery is arranged per order and confirmed for the specific site",
          "No payment is collected inside the app at this stage",
          "The shop may correct pricing or stock errors — you will always be informed before an order is confirmed",
        ],
      },
    ],
  },
};

export function isContentSlug(value: string): value is ContentSlug {
  return (CONTENT_SLUGS as readonly string[]).includes(value);
}
