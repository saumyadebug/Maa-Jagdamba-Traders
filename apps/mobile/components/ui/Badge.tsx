import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { colors, fontFamilies, fontSizes, radii, spacing } from "@/theme/tokens";

export type BadgeTone = "neutral" | "success" | "warning" | "error" | "info";

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
  style?: StyleProp<ViewStyle>;
};

/** Small status pill. Stock/quote badges compose this. */
export function Badge({ label, tone = "neutral", style }: BadgeProps) {
  return (
    <View style={[styles.badge, toneStyles[tone].container, style]}>
      <Text style={[styles.text, toneStyles[tone].text]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: radii.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderWidth: 1,
  },
  text: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.xs,
  },
});

const toneStyles: Record<BadgeTone, { container: ViewStyle; text: { color: string } }> = {
  neutral: {
    container: { backgroundColor: colors.infoSurface, borderColor: colors.border },
    text: { color: colors.text },
  },
  success: {
    container: { backgroundColor: colors.successSurface, borderColor: colors.success },
    text: { color: colors.successText },
  },
  warning: {
    container: { backgroundColor: colors.warningSurface, borderColor: colors.warning },
    text: { color: colors.warning },
  },
  error: {
    container: { backgroundColor: colors.errorSurface, borderColor: colors.error },
    text: { color: colors.errorText },
  },
  info: {
    container: { backgroundColor: colors.infoSurface, borderColor: colors.info },
    text: { color: colors.info },
  },
};
