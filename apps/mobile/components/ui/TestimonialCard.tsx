import { StyleSheet, Text, View } from "react-native";

import { Card } from "./Card";
import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

export type TestimonialCardProps = {
  quote: string;
  authorName: string;
  authorDetail?: string;
};

/** Tinted testimonial card with an accent quote mark (consented quotes only). */
export function TestimonialCard({ quote, authorName, authorDetail }: TestimonialCardProps) {
  return (
    <Card tinted>
      <View style={styles.inner}>
        <Text accessibilityElementsHidden style={styles.quoteMark}>
          {"“"}
        </Text>
        <Text style={textStyles.body}>{quote}</Text>
        <View style={styles.author}>
          <Text style={textStyles.bodySemibold}>{authorName}</Text>
          {authorDetail ? <Text style={textStyles.caption}>{authorDetail}</Text> : null}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  inner: { gap: spacing.sm },
  quoteMark: {
    fontFamily: fontFamilies.headingBold,
    fontSize: fontSizes.xxxl,
    lineHeight: lineHeights.xl,
    color: colors.accent,
  },
  author: { gap: spacing.xs, marginTop: spacing.xs },
});
