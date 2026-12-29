import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  spacing,
  touchTargets,
} from "@/theme/tokens";

export type TabBarItem = {
  key: string;
  label: string;
  /** Optional glyph/node rendered above the label. */
  icon?: ReactNode;
};

export type TabBarProps = {
  tabs: TabBarItem[];
  activeKey: string;
  onTabPress: (key: string) => void;
};

/** Bottom tab bar with safe-area padding and selected states. */
export function TabBar({ tabs, activeKey, onTabPress }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom }]}>
      {tabs.map((tab) => {
        const selected = tab.key === activeKey;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected }}
            onPress={() => onTabPress(tab.key)}
            style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
          >
            {tab.icon ? <View style={styles.icon}>{tab.icon}</View> : null}
            <Text
              numberOfLines={1}
              style={[styles.label, selected ? styles.labelActive : styles.labelInactive]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  tab: {
    flex: 1,
    minHeight: touchTargets.min,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  pressed: { opacity: 0.7 },
  icon: { alignItems: "center", justifyContent: "center" },
  label: {
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    textAlign: "center",
  },
  labelActive: {
    fontFamily: fontFamilies.bodySemiBold,
    color: colors.primary,
  },
  labelInactive: {
    fontFamily: fontFamilies.bodyMedium,
    color: colors.textMuted,
  },
});
