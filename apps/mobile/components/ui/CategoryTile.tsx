import { Pressable, StyleSheet, Text } from "react-native";

import { textStyles } from "@/theme/textStyles";
import { colors, borderWidths, radii, spacing } from "@/theme/tokens";

export type CategoryTileProps = {
  label: string;
  onPress?: () => void;
  selected?: boolean;
};

/** Square category tile for the catalogue filter grid (selectable). */
export function CategoryTile({ label, onPress, selected = false }: CategoryTileProps) {
  const disabled = !onPress;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        selected ? styles.selected : styles.unselected,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text
        numberOfLines={2}
        style={[textStyles.bodyMedium, styles.label, selected && styles.labelSelected]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    minWidth: 104,
    minHeight: 88,
    borderRadius: radii.lg,
    borderWidth: borderWidths.thin,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.md,
  },
  unselected: {
    backgroundColor: colors.light,
    borderColor: colors.border,
  },
  selected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pressed: { opacity: 0.85 },
  label: { textAlign: "center" },
  labelSelected: { color: colors.white },
});
