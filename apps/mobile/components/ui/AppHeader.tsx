import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { IconButton } from "./IconButton";
import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  spacing,
  touchTargets,
} from "@/theme/tokens";

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  /** Shows a back arrow when provided. */
  onBack?: () => void;
  /** Slot for trailing actions (icon buttons). */
  right?: ReactNode;
};

/** Top app bar with safe-area padding, back navigation and title. */
export function AppHeader({ title, subtitle, onBack, right }: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.sm }]}>
      <View style={styles.side}>
        {onBack ? (
          <IconButton accessibilityLabel="Go back" onPress={onBack} shape="square">
            <Text style={styles.backGlyph}>←</Text>
          </IconButton>
        ) : null}
      </View>

      <View style={styles.center}>
        <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={[styles.side, styles.rightSide]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    backgroundColor: colors.primary,
    minHeight: 56,
    gap: spacing.sm,
  },
  side: {
    minWidth: touchTargets.min,
    flexDirection: "row",
    alignItems: "center",
  },
  rightSide: { justifyContent: "flex-end" },
  center: { flex: 1, alignItems: "center" },
  backGlyph: {
    color: colors.white,
    fontSize: fontSizes.xl,
    lineHeight: lineHeights.xl,
    fontFamily: fontFamilies.bodyMedium,
  },
  title: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.md,
    lineHeight: lineHeights.md,
    color: colors.white,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textInverse,
    opacity: 0.8,
    textAlign: "center",
  },
});
