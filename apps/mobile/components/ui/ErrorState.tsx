import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "./Button";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  icon?: ReactNode;
};

/** Failure state with a retry action (used on every data screen). */
export function ErrorState({
  title = "Something went wrong",
  message = "We could not load this right now. Please try again.",
  onRetry,
  retryLabel = "Try again",
  icon,
}: ErrorStateProps) {
  return (
    <View style={styles.container} accessibilityRole="alert">
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Button
          label={retryLabel}
          onPress={onRetry}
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
    color: colors.errorText,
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
