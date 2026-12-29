import { Image, StyleSheet, Text, View } from "react-native";

import { Button } from "./Button";
import { colors, fontFamilies, fontSizes, lineHeights, radii, spacing } from "@/theme/tokens";

export type HeroBannerProps = {
  title: string;
  subtitle?: string;
  imageUri?: string;
  actionLabel?: string;
  onAction?: () => void;
  /** Small accent line rendered above the title (eyebrow). */
  eyebrow?: string;
};

/** Full-width hero panel for Home: brand photo, accent eyebrow and CTA. */
export function HeroBanner({
  title,
  subtitle,
  imageUri,
  actionLabel,
  onAction,
  eyebrow,
}: HeroBannerProps) {
  return (
    <View style={styles.banner}>
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          resizeMode="cover"
          style={styles.image}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        />
      ) : null}
      <View style={styles.content}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {actionLabel && onAction ? (
          <Button
            label={actionLabel}
            variant="secondary"
            onPress={onAction}
            fullWidth={false}
            style={styles.action}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.primary,
    borderRadius: radii.xl,
    overflow: "hidden",
  },
  image: { width: "100%", height: 140 },
  content: {
    padding: spacing.xxl,
    gap: spacing.sm,
  },
  eyebrow: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.accent,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.xxl,
    lineHeight: lineHeights.xxl,
    color: colors.white,
  },
  subtitle: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.textInverse,
    opacity: 0.85,
  },
  action: { marginTop: spacing.sm, alignSelf: "flex-start" },
});
