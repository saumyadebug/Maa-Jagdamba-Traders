import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { formatInr } from "@mjt/shared";

import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

export type PriceDisplayProps = {
  amount: string | number;
  /** Unit suffix shown after the amount, e.g. "bag". */
  unitLabel?: string;
  /** GST disclaimer line under the price. */
  showGstNote?: boolean;
  size?: "md" | "lg";
  style?: StyleProp<ViewStyle>;
};

/**
 * Formats an amount with Indian digit grouping (formatInr already renders the
 * ₹ symbol); whole rupees drop the decimals (₹380), paise are kept (₹380.50).
 */
export function formatPrice(amount: string | number): string {
  const numeric = typeof amount === "number" ? amount : Number(amount);
  const fractionDigits = Number.isFinite(numeric) && Number.isInteger(numeric) ? 0 : 2;
  return formatInr(amount, fractionDigits);
}

/** INR price with optional per-unit suffix and GST note (never MRP/discount). */
export function PriceDisplay({
  amount,
  unitLabel,
  showGstNote = true,
  size = "md",
  style,
}: PriceDisplayProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        <Text style={size === "lg" ? [textStyles.h3, styles.amount] : textStyles.price}>
          {formatPrice(amount)}
        </Text>
        {unitLabel ? <Text style={styles.unit}> / {unitLabel}</Text> : null}
      </View>
      {showGstNote ? <Text style={textStyles.caption}>GST added extra as applicable</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "baseline",
    gap: spacing.xs,
  },
  amount: { color: colors.text },
  unit: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.textMuted,
  },
});
