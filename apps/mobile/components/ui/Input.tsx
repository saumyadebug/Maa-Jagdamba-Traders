import { useState, type ComponentProps } from "react";
import { StyleSheet, TextInput, type StyleProp, type ViewStyle } from "react-native";

import {
  colors,
  borderWidths,
  fontFamilies,
  fontSizes,
  radii,
  spacing,
  touchTargets,
} from "@/theme/tokens";

export type InputProps = ComponentProps<typeof TextInput> & {
  /** External style for the wrapping container. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Renders the field in an error state (red border + tint). */
  invalid?: boolean;
};

/**
 * Text field with visible focus and error states.
 * Use with FormField for label/error text; PasswordInput/TextArea extend this base.
 */
export function Input({
  containerStyle,
  invalid = false,
  onFocus,
  onBlur,
  style,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);

  const borderColor = invalid ? colors.error : focused ? colors.primary : colors.borderStrong;

  return (
    <TextInput
      accessibilityHint={invalid ? "This field has an error" : undefined}
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      placeholderTextColor={colors.textMuted}
      style={[
        styles.input,
        { borderColor, borderWidth: focused ? borderWidths.thick : borderWidths.thin },
        invalid && styles.invalid,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: touchTargets.min,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    color: colors.text,
    backgroundColor: colors.background,
  },
  invalid: { backgroundColor: colors.errorSurface },
});
