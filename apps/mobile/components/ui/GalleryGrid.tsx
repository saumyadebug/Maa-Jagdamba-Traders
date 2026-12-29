import { Image, Pressable, StyleSheet, View } from "react-native";

import { EmptyState } from "./EmptyState";
import { colors, radii, spacing as spacingTokens } from "@/theme/tokens";

export type GalleryImage = {
  uri: string;
  alt: string;
};

export type GalleryGridProps = {
  images: GalleryImage[];
  onPressItem?: (item: GalleryImage, index: number) => void;
  columns?: number;
  /** Gap between cells. */
  spacing?: number;
};

/** Simple wrapping image grid (one row per `columns` cells, square cells). */
export function GalleryGrid({
  images,
  onPressItem,
  columns = 2,
  spacing = spacingTokens.md,
}: GalleryGridProps) {
  if (images.length === 0) {
    return <EmptyState title="No photos yet" />;
  }

  // flexBasis + shrink keeps percentage cells inside the row when a gap is set.
  const cellBasis = `${100 / Math.max(1, Math.floor(columns))}%`;

  return (
    <View style={[styles.grid, { gap: spacing }]}>
      {images.map((item, index) => (
        <Pressable
          key={`${item.uri}-${index}`}
          accessibilityRole="button"
          accessibilityLabel={item.alt}
          onPress={onPressItem ? () => onPressItem(item, index) : undefined}
          style={({ pressed }) => [
            styles.cell,
            { flexBasis: cellBasis },
            pressed && styles.pressed,
          ]}
        >
          <Image
            source={{ uri: item.uri }}
            resizeMode="cover"
            style={styles.image}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  cell: {
    flexGrow: 0,
    flexShrink: 1,
    aspectRatio: 1,
    borderRadius: radii.md,
    overflow: "hidden",
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.85 },
  image: { width: "100%", height: "100%" },
});
