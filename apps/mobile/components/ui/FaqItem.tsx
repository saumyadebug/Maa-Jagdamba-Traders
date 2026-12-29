import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

export type FaqItemProps = {
  question: string;
  answer: string;
  defaultOpen?: boolean;
};

/** Collapsible FAQ row with a swapping chevron glyph and expanded state. */
export function FaqItem({ question, answer, defaultOpen = false }: FaqItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={question}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((previous) => !previous)}
        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      >
        <Text style={[textStyles.bodySemibold, styles.question]}>{question}</Text>
        <Text accessibilityElementsHidden style={styles.chevron}>
          {open ? "▾" : "▸"}
        </Text>
      </Pressable>
      {open ? (
        <Text accessibilityLiveRegion="polite" style={[textStyles.body, styles.answer]}>
          {answer}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  row: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  pressed: { opacity: 0.7 },
  question: { flex: 1 },
  chevron: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.md,
    lineHeight: lineHeights.md,
    color: colors.textMuted,
  },
  answer: {
    color: colors.textMuted,
    paddingBottom: spacing.sm,
  },
});
