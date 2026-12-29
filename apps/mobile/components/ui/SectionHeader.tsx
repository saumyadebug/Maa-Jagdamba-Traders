import { Pressable, StyleSheet, Text, View } from "react-native";

import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  spacing,
  touchTargets,
} from "@/theme/tokens";

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

/** Section title with an optional text action on the right. */
export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          onPress={onAction}
          hitSlop={8}
          style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.xxl,
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
    flexShrink: 1,
  },
  action: {
    minHeight: touchTargets.compact,
    justifyContent: "center",
    paddingHorizontal: spacing.xs,
  },
  actionPressed: { opacity: 0.6 },
  actionText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.secondary,
  },
});
