import type { ReactNode } from "react";
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

type FormFieldProps = {
  label: string;
  children: ReactNode;
  /** Validation message — announced politely to screen readers. */
  error?: string;
  /** Optional helper text shown when there is no error. */
  hint?: string;
  required?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Label + control + error/hint wrapper used by all form inputs. */
export function FormField({ label, children, error, hint, required, style }: FormFieldProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label} accessibilityRole="text">
        {label}
        {required ? <Text style={styles.required}> *</Text> : null}
      </Text>
      {children}
      {error ? (
        <Text accessibilityLiveRegion="polite" accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      ) : hint ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs, marginBottom: spacing.lg },
  label: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.text,
  },
  required: { color: colors.errorText },
  error: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.errorText,
  },
  hint: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
  },
});
