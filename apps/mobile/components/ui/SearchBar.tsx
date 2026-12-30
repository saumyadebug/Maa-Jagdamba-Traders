import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { IconButton } from "./IconButton";
import {
  colors,
  borderWidths,
  fontFamilies,
  fontSizes,
  radii,
  spacing,
  touchTargets,
} from "@/theme/tokens";

export type SearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
  onClear?: () => void;
  autoFocus?: boolean;
};

/** Rounded search field with leading glyph, focus ring and clear action. */
export function SearchBar({
  value,
  onChangeText,
  placeholder = "Search products, brands…",
  onSubmit,
  onClear,
  autoFocus = false,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else {
      onChangeText("");
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: focused ? colors.primary : colors.borderStrong,
          borderWidth: focused ? borderWidths.thick : borderWidths.thin,
        },
      ]}
    >
      <Text accessibilityElementsHidden style={styles.lead}>
        🔍
      </Text>
      <TextInput
        accessibilityLabel={placeholder}
        accessibilityRole="search"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        autoFocus={autoFocus}
        returnKeyType="search"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onSubmitEditing={onSubmit}
        style={styles.input}
      />
      {value.length > 0 ? (
        <IconButton accessibilityLabel="Clear search" onPress={handleClear}>
          <Text style={styles.clear}>×</Text>
        </IconButton>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: touchTargets.min,
    borderRadius: radii.full,
    backgroundColor: colors.background,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  lead: {
    fontSize: fontSizes.base,
    paddingLeft: spacing.xs,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.md,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    color: colors.text,
  },
  clear: {
    fontSize: fontSizes.xl,
    color: colors.textMuted,
    lineHeight: fontSizes.xl,
  },
});
