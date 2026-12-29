import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "./Button";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

type EmptyStateProps = {
  title: string;
  message?: string;
  /** Optional illustration/icon slot above the title. */
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
};

/** Friendly "nothing here yet" state with an optional call to action. */
export function EmptyState({ title, message, icon, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.container} accessibilityRole="text">
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <Button
          label={actionLabel}
          onPress={onAction}
          variant="outline"
          fullWidth={false}
          style={styles.action}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.giant,
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  icon: { marginBottom: spacing.xs },
  title: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
    textAlign: "center",
  },
  message: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.textMuted,
    textAlign: "center",
  },
  action: { marginTop: spacing.md },
});
