import { Image, Pressable, StyleSheet, Text } from "react-native";

import { textStyles } from "@/theme/textStyles";
import { colors, borderWidths, radii, spacing } from "@/theme/tokens";

export type BrandTileProps = {
  name: string;
  logoUri?: string;
  onPress?: () => void;
};

/** White brand tile with a centred logo image or wordmark. */
export function BrandTile({ name, logoUri, onPress }: BrandTileProps) {
  const disabled = !onPress;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, pressed && !disabled && styles.pressed]}
    >
      {logoUri ? (
        <Image
          source={{ uri: logoUri }}
          resizeMode="contain"
          style={styles.logo}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        />
      ) : (
        <Text numberOfLines={2} style={[textStyles.bodySemibold, styles.name]}>
          {name}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    minWidth: 104,
    minHeight: 88,
    backgroundColor: colors.background,
    borderRadius: radii.lg,
    borderWidth: borderWidths.thin,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.md,
  },
  pressed: { opacity: 0.85 },
  logo: { width: "100%", height: 40 },
  name: { textAlign: "center" },
});
