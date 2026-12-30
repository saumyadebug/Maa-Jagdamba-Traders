/**
 * Default text styles built from design tokens (Plan §Phase 2 work item 2).
 * Fraunces for headings, Manrope for body (D-36). Never hard-code font sizes
 * elsewhere — compose from these styles or from `tokens` for one-off needs.
 */
import { StyleSheet } from "react-native";

import { colors, fontFamilies, fontSizes, lineHeights } from "./tokens";

export const textStyles = StyleSheet.create({
  h1: {
    fontFamily: fontFamilies.headingBold,
    fontSize: fontSizes.xxxl,
    lineHeight: lineHeights.xxxl,
    color: colors.text,
  },
  h2: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.xxl,
    lineHeight: lineHeights.xxl,
    color: colors.text,
  },
  h3: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.xl,
    lineHeight: lineHeights.xl,
    color: colors.text,
  },
  h4: {
    fontFamily: fontFamilies.headingMedium,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
  },
  body: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  bodyMedium: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  bodySemibold: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  label: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.text,
  },
  caption: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
  },
  /** Price display — INR amounts (see PriceDisplay component for grouping). */
  price: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
  },
});
