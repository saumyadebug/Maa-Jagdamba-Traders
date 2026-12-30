import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { colors, radii, shadows, spacing } from "@/theme/tokens";

type CardProps = {
  children: ReactNode;
  /** Tinted surface (warm ivory tint) instead of white. */
  tinted?: boolean;
  /** Remove inner padding for full-bleed content (images, lists). */
  flush?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Elevated content surface used across both role areas. */
export function Card({ children, tinted = false, flush = false, style }: CardProps) {
  return (
    <View style={[styles.card, tinted && styles.tinted, flush && styles.flush, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    borderRadius: radii.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  tinted: { backgroundColor: colors.light },
  flush: { padding: 0, overflow: "hidden" },
});
