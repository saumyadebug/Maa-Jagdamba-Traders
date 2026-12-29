import type { StyleProp, ViewStyle } from "react-native";

import { Badge, type BadgeTone } from "./Badge";
import { INQUIRY_STATUS_LABELS, type InquiryStatus } from "@mjt/shared";

export type QuotationStatusBadgeProps = {
  status: InquiryStatus;
  style?: StyleProp<ViewStyle>;
};

const toneByStatus: Record<InquiryStatus, BadgeTone> = {
  NEW: "info",
  CONTACTED: "neutral",
  QUOTATION_SENT: "info",
  NEGOTIATION: "warning",
  CONFIRMED: "success",
  COMPLETED: "success",
  CANCELLED: "neutral",
  REJECTED: "error",
};

/** Inquiry lifecycle pill (New → Contacted → … → Completed/Rejected). */
export function QuotationStatusBadge({ status, style }: QuotationStatusBadgeProps) {
  return <Badge label={INQUIRY_STATUS_LABELS[status]} tone={toneByStatus[status]} style={style} />;
}
