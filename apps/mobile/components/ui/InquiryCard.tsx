import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "./Card";
import { QuotationStatusBadge } from "./QuotationStatusBadge";
import { formatIstDate, INQUIRY_STATUS_LABELS, type InquiryStatus } from "@mjt/shared";

import { textStyles } from "@/theme/textStyles";
import { colors, spacing } from "@/theme/tokens";

export type InquiryCardProps = {
  reference: string;
  /** ISO date the inquiry was raised. */
  date: string;
  itemSummary: string;
  status: InquiryStatus;
  onPress?: () => void;
};

/** Pressable inquiry summary: reference, status badge, items and raised date. */
export function InquiryCard({ reference, date, itemSummary, status, onPress }: InquiryCardProps) {
  const accessibilityLabel = [
    reference,
    itemSummary,
    `Status ${INQUIRY_STATUS_LABELS[status]}`,
    `Raised ${formatIstDate(date)}`,
  ].join(". ");

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Card style={styles.card}>
        <View style={styles.row}>
          <Text numberOfLines={1} style={[textStyles.bodySemibold, styles.reference]}>
            {reference}
          </Text>
          <QuotationStatusBadge status={status} />
        </View>
        <Text numberOfLines={2} style={[textStyles.body, styles.summary]}>
          {itemSummary}
        </Text>
        <Text style={textStyles.caption}>{formatIstDate(date)}</Text>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.9 },
  card: { gap: spacing.sm },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  reference: { flexShrink: 1 },
  summary: { color: colors.textMuted },
});
