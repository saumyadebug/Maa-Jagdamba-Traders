import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { colors, spacing } from "@/theme/tokens";

type DividerProps = {
  style?: StyleProp<ViewStyle>;
  /** Spacing above/below the line. */
  spaced?: boolean;
};

/** Horizontal hairline separator. */
export function Divider({ style, spaced = false }: DividerProps) {
  return <View style={[styles.line, spaced && styles.spaced, style]} />;
}

const styles = StyleSheet.create({
  line: {
    height: 1,
    backgroundColor: colors.border,
    width: "100%",
  },
  spaced: {
    marginVertical: spacing.lg,
  },
});
