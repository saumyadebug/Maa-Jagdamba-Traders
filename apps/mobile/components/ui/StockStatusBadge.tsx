import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { Badge, type BadgeTone } from "./Badge";
import { AVAILABILITY_LABELS, formatIstDate, type AvailabilityStatus } from "@mjt/shared";

import { textStyles } from "@/theme/textStyles";
import { spacing } from "@/theme/tokens";

export type StockStatusBadgeProps = {
  status: AvailabilityStatus;
  /** Renders a second "Bulk Available" pill beside the status. */
  bulkAvailable?: boolean;
  /** ISO date shown as an "Updated …" freshness note. */
  updatedAt?: string;
  style?: StyleProp<ViewStyle>;
};

const toneByStatus: Record<AvailabilityStatus, BadgeTone> = {
  AVAILABLE: "success",
  LIMITED_STOCK: "warning",
  OUT_OF_STOCK: "error",
  COMING_SOON: "neutral",
};

/** Availability pill (Available/Limited/Out of Stock/Coming Soon) + bulk flag. */
export function StockStatusBadge({
  status,
  bulkAvailable = false,
  updatedAt,
  style,
}: StockStatusBadgeProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        <Badge label={AVAILABILITY_LABELS[status]} tone={toneByStatus[status]} />
        {bulkAvailable ? <Badge label="Bulk Available" tone="neutral" /> : null}
      </View>
      {updatedAt ? (
        <Text style={textStyles.caption}>
          {`Updated ${formatIstDate(updatedAt)} · Indicative — confirm before relying`}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: spacing.sm,
  },
});
