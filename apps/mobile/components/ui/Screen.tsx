import type { ReactNode } from "react";
import { ScrollView, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import { SafeAreaView, type Edges } from "react-native-safe-area-context";

import { colors, spacing } from "@/theme/tokens";

type ScreenProps = {
  children: ReactNode;
  /** Render children inside a ScrollView (default) or a plain View. */
  scroll?: boolean;
  /** Page background token colour (default: white). */
  background?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  /** Safe-area edges to apply (default top + bottom). */
  edges?: Edges;
};

/** Standard page container: safe area + light theme background. */
export function Screen({
  children,
  scroll = true,
  background = colors.background,
  contentContainerStyle,
  edges = ["top", "bottom"],
}: ScreenProps) {
  if (!scroll) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: background }]} edges={edges}>
        {children}
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: background }]} edges={edges}>
      <ScrollView
        contentContainerStyle={[styles.content, contentContainerStyle]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.giant,
    flexGrow: 1,
  },
});
