import { Pressable, StyleSheet } from "react-native";
import type { ReactNode } from "react";

import { colors, radii, touchTargets } from "@/theme/tokens";

type IconButtonProps = {
  /** Icon node (glyph, image or vector). */
  children: ReactNode;
  onPress?: () => void;
  accessibilityLabel: string;
  /** Circular button (default) or rounded square. */
  shape?: "circle" | "square";
  /** Icon tint; defaults to the primary text colour. */
  tone?: "default" | "inverse" | "danger";
};

/** Square/circular icon-only button, minimum 44dp with hit slop. */
export function IconButton({
  children,
  onPress,
  accessibilityLabel,
  shape = "circle",
  tone = "default",
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        styles.base,
        shape === "circle" ? styles.circle : styles.square,
        toneStyles[tone],
        pressed && styles.pressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minWidth: touchTargets.compact,
    minHeight: touchTargets.compact,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  circle: { borderRadius: radii.full },
  square: { borderRadius: radii.md },
  pressed: { opacity: 0.6 },
});

const toneStyles = {
  default: { backgroundColor: colors.surface },
  inverse: { backgroundColor: "rgba(255,255,255,0.14)" },
  danger: { backgroundColor: colors.errorSurface },
};
