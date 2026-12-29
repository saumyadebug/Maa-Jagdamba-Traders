import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "./Card";
import { PriceDisplay, formatPrice } from "./PriceDisplay";
import { StockStatusBadge } from "./StockStatusBadge";
import { textStyles } from "@/theme/textStyles";
import { colors, spacing } from "@/theme/tokens";
import type { AvailabilityStatus } from "@mjt/shared";

export type ProductCardProps = {
  name: string;
  imageUri?: string;
  price?: string | number;
  unitLabel?: string;
  status?: AvailabilityStatus;
  bulkAvailable?: boolean;
  onPress?: () => void;
  brand?: string;
};

/** Catalogue product tile: image, name, price, stock badge and brand. */
export function ProductCard({
  name,
  imageUri,
  price,
  unitLabel,
  status,
  bulkAvailable,
  onPress,
  brand,
}: ProductCardProps) {
  const priceLabel = price !== undefined ? formatPrice(price) : "";
  const accessibilityLabel = [name, brand, priceLabel].filter(Boolean).join(", ");

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Card flush>
        <View style={styles.imageArea}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              resizeMode="cover"
              style={styles.image}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
            />
          ) : (
            <Text style={textStyles.caption}>No image</Text>
          )}
        </View>
        <View style={styles.content}>
          <Text numberOfLines={2} style={textStyles.bodySemibold}>
            {name}
          </Text>
          {price !== undefined ? <PriceDisplay amount={price} unitLabel={unitLabel} /> : null}
          {status ? <StockStatusBadge status={status} bulkAvailable={bulkAvailable} /> : null}
          {brand ? <Text style={textStyles.caption}>{brand}</Text> : null}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.9 },
  imageArea: {
    height: 140,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
  content: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
});
