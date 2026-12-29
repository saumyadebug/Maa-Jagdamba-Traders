import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Input, type InputProps } from "./Input";
import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  spacing,
  touchTargets,
} from "@/theme/tokens";

export type PasswordInputProps = InputProps;

/** Password field extending Input with an in-field Show/Hide toggle (44dp target). */
export function PasswordInput({ containerStyle, style, ...rest }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  // Mirror the field's own disabled state onto the toggle.
  const disabled = rest.editable === false;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      <Input
        autoCapitalize="none"
        autoCorrect={false}
        {...rest}
        // Forced by the toggle so the Show/Hide button always wins.
        secureTextEntry={!visible}
        style={[styles.input, style]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={visible ? "Hide password" : "Show password"}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={() => setVisible((previous) => !previous)}
        style={({ pressed }) => [
          styles.toggle,
          disabled && styles.toggleDisabled,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.toggleText}>{visible ? "Hide" : "Show"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { position: "relative" },
  // Leaves room for the Show/Hide toggle pinned to the right edge.
  input: { paddingRight: 72 },
  toggle: {
    position: "absolute",
    right: spacing.xs,
    top: 0,
    bottom: 0,
    minWidth: touchTargets.compact,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
  },
  toggleDisabled: { opacity: 0.5 },
  pressed: { opacity: 0.6 },
  toggleText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.primary,
  },
});
