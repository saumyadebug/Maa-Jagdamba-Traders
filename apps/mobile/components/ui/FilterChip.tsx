import { Pressable, StyleSheet, Text } from "react-native";

import { colors, fontFamilies, fontSizes, radii, spacing, touchTargets } from "@/theme/tokens";

type FilterChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

/** Selectable filter chip (category/brand/availability filters). */
export function FilterChip({ label, selected = false, onPress }: FilterChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.selected : styles.unselected,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, selected ? styles.textSelected : styles.textUnselected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: touchTargets.compact,
    borderRadius: radii.full,
    paddingHorizontal: spacing.lg,
    justifyContent: "center",
    borderWidth: 1,
  },
  unselected: { backgroundColor: colors.background, borderColor: colors.border },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  pressed: { opacity: 0.75 },
  text: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.sm,
    textAlign: "center",
  },
  textUnselected: { color: colors.text },
  textSelected: { color: colors.white },
});
