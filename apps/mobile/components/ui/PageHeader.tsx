import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

export type PageHeaderProps = {
  title: string;
  subtitle?: string;
  /** Slot for trailing actions (buttons, chips). */
  actions?: ReactNode;
};

/** Light-area page heading (h2 + muted subtitle) with trailing actions. */
export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <Text accessibilityRole="header" style={textStyles.h2}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {actions ? <View style={styles.actions}>{actions}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  text: { flexShrink: 1, gap: spacing.xs },
  subtitle: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.textMuted,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
});
