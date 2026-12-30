/**
 * Inquiry / quotation types for the customer area (Phase 3, dummy-data build).
 *
 * Mirrors the confirmed workflow (MVP_Scope #6/#12): a customer submits one
 * or more products with quantity + unit and a delivery location; staff reply
 * with a quotation whose status the customer tracks from My Inquiries.
 */
import type { InquiryStatus, ProductUnit } from "@mjt/shared";

export type InquiryItem = {
  productId: string;
  productName: string;
  quantity: number;
  unit: ProductUnit;
};

export type InquiryTimelineEntry = {
  status: InquiryStatus;
  at: string;
  note?: string;
};

export type QuotationLine = {
  description: string;
  quantity: number;
  unit: ProductUnit;
  rate: number;
  amount: number;
};

export type Quotation = {
  /** Provisional numbering: QTN-YYYY-NNNN (MVP_Scope §2). */
  ref: string;
  issuedAt: string;
  /** Default validity: 7 calendar days (MVP_Scope §2). */
  validUntil: string;
  lines: QuotationLine[];
  /** Delivery charges are optional/to-be-confirmed — never invented (D-15). */
  deliveryNote: string;
  termsNote: string;
  /**
   * PDF access stub: real issued PDFs arrive with Phase 4/5.
   * The demo shows the entry point only.
   */
  pdfReady: boolean;
};

export type Inquiry = {
  id: string;
  /** Customer-visible reference shown in My Inquiries. */
  reference: string;
  createdAt: string;
  deliveryLocation: string;
  items: InquiryItem[];
  status: InquiryStatus;
  timeline: InquiryTimelineEntry[];
  quotation?: Quotation;
};
