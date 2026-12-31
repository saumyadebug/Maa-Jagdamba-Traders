/**
 * Mock services for Phase 3 — the customer screens talk to this module
 * exactly as they will talk to the real API in Phase 4, so swapping the
 * data source later is a one-file change per domain.
 *
 * Everything is DUMMY demo behaviour (D-22): artificial latency so loading
 * states are real, demo account on first run, no network, no database.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { CategorySlug } from "@mjt/shared";

import type { Brand, Category, Product } from "@/lib/catalogue";
import type { Inquiry, InquiryItem } from "@/lib/inquiries";
import { BRANDS, CATEGORIES, DEMO_INQUIRIES, PRODUCTS } from "./data";

/** Error type screens catch to show a friendly message. */
export class MockError extends Error {}

export type CustomerProfile = {
  name: string;
  phone: string;
  email?: string;
  createdAt: string;
};

export type RegisterInput = {
  name: string;
  phone: string;
  email?: string;
  password: string;
};

export type ProductFilter = {
  query?: string;
  categorySlug?: CategorySlug;
  brandId?: string;
  materialType?: string;
  featured?: boolean;
};

type StoredAccount = CustomerProfile & { password: string };

const ACCOUNTS_KEY = "mjt.mock.accounts.v1";

/** Pre-seeded demo credentials shown on the login screen (clearly marked). */
export const DEMO_CREDENTIALS = {
  identifier: "demo@mjt.test",
  password: "demo1234",
  name: "Demo Customer",
  phone: "9000000001",
} as const;

const DEMO_ACCOUNT: StoredAccount = {
  name: DEMO_CREDENTIALS.name,
  phone: DEMO_CREDENTIALS.phone,
  email: DEMO_CREDENTIALS.identifier,
  password: DEMO_CREDENTIALS.password,
  createdAt: "2026-12-20T09:00:00+05:30",
};

let latencyMs = 400;

/** Test hook: set the artificial latency (0 = immediate). */
export function setMockLatency(ms: number): void {
  latencyMs = ms;
}

function delay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, latencyMs));
}

function toProfile(account: StoredAccount): CustomerProfile {
  return {
    name: account.name,
    phone: account.phone,
    email: account.email,
    createdAt: account.createdAt,
  };
}

async function readAccounts(): Promise<StoredAccount[]> {
  const raw = await AsyncStorage.getItem(ACCOUNTS_KEY);
  if (raw === null) {
    await AsyncStorage.setItem(ACCOUNTS_KEY, JSON.stringify([DEMO_ACCOUNT]));
    return [DEMO_ACCOUNT];
  }
  return JSON.parse(raw) as StoredAccount[];
}

async function writeAccounts(accounts: StoredAccount[]): Promise<void> {
  await AsyncStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

/* ------------------------------------------------------------------ auth */

export async function mockLogin(identifier: string, password: string): Promise<CustomerProfile> {
  await delay();
  const id = identifier.trim().toLowerCase();
  const accounts = await readAccounts();
  const account = accounts.find(
    (candidate) => candidate.phone === identifier.trim() || candidate.email?.toLowerCase() === id,
  );
  if (!account) {
    throw new MockError("No account matches that email or phone number.");
  }
  if (account.password !== password) {
    throw new MockError("Incorrect password. Try again or ask the shop owner to reset it.");
  }
  return toProfile(account);
}

const PHONE_PATTERN = /^[6-9]\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function mockRegister(input: RegisterInput): Promise<CustomerProfile> {
  await delay();
  const name = input.name.trim();
  const phone = input.phone.trim();
  const email = input.email?.trim();

  if (name.length < 2) throw new MockError("Please enter your full name.");
  if (!PHONE_PATTERN.test(phone)) {
    throw new MockError("Enter a valid 10-digit Indian mobile number.");
  }
  if (email && !EMAIL_PATTERN.test(email)) {
    throw new MockError("Enter a valid email address, or leave it blank.");
  }
  if (input.password.length < 6) {
    throw new MockError("Password must be at least 6 characters.");
  }

  const accounts = await readAccounts();
  if (accounts.some((account) => account.phone === phone)) {
    throw new MockError("An account with this phone number already exists. Try signing in.");
  }
  if (email && accounts.some((account) => account.email?.toLowerCase() === email.toLowerCase())) {
    throw new MockError("An account with this email already exists. Try signing in.");
  }

  const account: StoredAccount = {
    name,
    phone,
    email,
    password: input.password,
    createdAt: new Date().toISOString(),
  };
  accounts.push(account);
  await writeAccounts(accounts);
  return toProfile(account);
}

export async function mockUpdateProfile(
  originalPhone: string,
  patch: { name: string; phone: string; email?: string },
): Promise<CustomerProfile> {
  await delay();
  const name = patch.name.trim();
  const phone = patch.phone.trim();
  const email = patch.email?.trim();
  if (name.length < 2) throw new MockError("Please enter your full name.");
  if (!PHONE_PATTERN.test(phone)) {
    throw new MockError("Enter a valid 10-digit Indian mobile number.");
  }
  if (email && !EMAIL_PATTERN.test(email)) {
    throw new MockError("Enter a valid email address, or leave it blank.");
  }

  const accounts = await readAccounts();
  const index = accounts.findIndex((account) => account.phone === originalPhone);
  const existing = accounts[index];
  if (index === -1 || !existing) throw new MockError("Account not found. Please sign in again.");
  if (phone !== originalPhone && accounts.some((account) => account.phone === phone)) {
    throw new MockError("Another account already uses this phone number.");
  }

  const updated: StoredAccount = { ...existing, name, phone, email };
  accounts[index] = updated;
  await writeAccounts(accounts);
  return toProfile(updated);
}

export async function mockDeleteAccount(phone: string): Promise<void> {
  await delay();
  const accounts = await readAccounts();
  await writeAccounts(accounts.filter((account) => account.phone !== phone));
}

/* -------------------------------------------------------------- catalogue */

export async function mockGetCategories(): Promise<Category[]> {
  await delay();
  return CATEGORIES;
}

export async function mockGetBrands(): Promise<Brand[]> {
  await delay();
  return BRANDS;
}

export async function mockGetProducts(filter: ProductFilter = {}): Promise<Product[]> {
  await delay();
  const query = filter.query?.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    if (filter.categorySlug && product.categorySlug !== filter.categorySlug) return false;
    if (filter.brandId && product.brandId !== filter.brandId) return false;
    if (filter.materialType && product.materialType !== filter.materialType) return false;
    if (filter.featured && !product.featured) return false;
    if (query) {
      const brand = BRANDS.find((candidate) => candidate.id === product.brandId)?.name ?? "";
      const haystack = `${product.name} ${brand} ${product.description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export async function mockGetProduct(id: string): Promise<Product> {
  await delay();
  const product = PRODUCTS.find((candidate) => candidate.id === id);
  if (!product) throw new MockError("Product not found.");
  return product;
}

/* -------------------------------------------------------------- inquiries */

let inquiryCounter = 1003;

/**
 * Inquiries submitted this session sit on top of the seeded demo history,
 * so a demo submission immediately shows up in My Inquiries (D-22).
 */
const submittedInquiries: Inquiry[] = [];

export async function mockGetInquiries(): Promise<Inquiry[]> {
  await delay();
  return [...submittedInquiries, ...DEMO_INQUIRIES];
}

export async function mockGetInquiry(id: string): Promise<Inquiry> {
  await delay();
  const inquiry = [...submittedInquiries, ...DEMO_INQUIRIES].find(
    (candidate) => candidate.id === id,
  );
  if (!inquiry) throw new MockError("Inquiry not found.");
  return inquiry;
}

export type SubmitInquiryInput = {
  items: InquiryItem[];
  deliveryLocation: string;
};

export async function mockSubmitInquiry(input: SubmitInquiryInput): Promise<Inquiry> {
  await delay();
  if (input.items.length === 0) throw new MockError("Add at least one product to your request.");
  if (input.items.some((item) => item.quantity <= 0)) {
    throw new MockError("Every product needs a quantity greater than zero.");
  }
  if (input.deliveryLocation.trim().length < 5) {
    throw new MockError("Tell us where the material has to be delivered.");
  }

  const now = new Date().toISOString();
  const inquiry: Inquiry = {
    id: `inq-${inquiryCounter}`,
    reference: `INQ-2026-${inquiryCounter}`,
    createdAt: now,
    deliveryLocation: input.deliveryLocation.trim(),
    items: input.items,
    status: "NEW",
    timeline: [{ status: "NEW", at: now, note: "Inquiry submitted from the app" }],
  };
  inquiryCounter += 1;
  submittedInquiries.unshift(inquiry);
  return inquiry;
}

/* -------------------------------------------------------- visit requests */

export type VisitRequest = {
  id: string;
  reference: string;
  createdAt: string;
  name: string;
  phone: string;
  location: string;
  /** Preferred slot label chosen from the visit form's time options. */
  preferredTime: string;
  notes?: string;
};

export type SubmitVisitInput = {
  name: string;
  phone: string;
  location: string;
  preferredTime: string;
  notes?: string;
};

let visitCounter = 1001;

/** Visit requests submitted this session (in-memory, D-22 — no network). */
const submittedVisits: VisitRequest[] = [];

export async function mockGetVisitRequests(): Promise<VisitRequest[]> {
  await delay();
  return [...submittedVisits];
}

export async function mockSubmitVisitRequest(input: SubmitVisitInput): Promise<VisitRequest> {
  await delay();
  const name = input.name.trim();
  const phone = input.phone.trim();
  const location = input.location.trim();
  if (name.length < 2) throw new MockError("Please enter your full name.");
  if (!PHONE_PATTERN.test(phone)) {
    throw new MockError("Enter a valid 10-digit Indian mobile number.");
  }
  if (location.length < 5) {
    throw new MockError("Tell us where the site visit is needed.");
  }
  if (!input.preferredTime.trim()) {
    throw new MockError("Pick a preferred time for the visit.");
  }

  const visit: VisitRequest = {
    id: `vis-${visitCounter}`,
    reference: `VIS-2026-${visitCounter}`,
    createdAt: new Date().toISOString(),
    name,
    phone,
    location,
    preferredTime: input.preferredTime.trim(),
    notes: input.notes?.trim() || undefined,
  };
  visitCounter += 1;
  submittedVisits.unshift(visit);
  return visit;
}
