import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  borderWidths,
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  radii,
  spacing,
  touchTargets,
} from "@/theme/tokens";

export type SelectOption = {
  label: string;
  value: string;
};

export type SelectProps = {
  /** Accessible name for the trigger; pair with FormField for a visible label. */
  label?: string;
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  /** Hint shown when no option matches the current value. */
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
};

/** Dropdown select: Input-styled trigger opening a modal list of options. */
export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = "Select…",
  invalid = false,
  disabled = false,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [pressed, setPressed] = useState(false);
  const insets = useSafeAreaInsets();

  const selected = options.find((option) => option.value === value);
  // Mirrors Input's focus/error treatment (pressed = focused for a trigger).
  const borderColor = invalid ? colors.error : pressed ? colors.primary : colors.borderStrong;
  const borderWidth = pressed ? borderWidths.thick : borderWidths.thin;

  const close = () => setOpen(false);

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label ?? placeholder}
        accessibilityState={{ disabled, expanded: open }}
        disabled={disabled}
        onPress={() => setOpen(true)}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={[
          styles.trigger,
          { borderColor, borderWidth },
          disabled && styles.triggerDisabled,
          invalid && styles.triggerInvalid,
        ]}
      >
        <Text
          numberOfLines={1}
          style={[
            styles.triggerText,
            !selected && styles.placeholder,
            disabled && styles.disabledText,
          ]}
        >
          {selected?.label ?? placeholder}
        </Text>
        <Text style={styles.chevron}>▾</Text>
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={close}
      >
        <View style={styles.overlay}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            onPress={close}
            style={styles.backdrop}
          />
          <View
            accessibilityViewIsModal
            style={[styles.sheet, { paddingBottom: insets.bottom + spacing.xl }]}
          >
            <View
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={styles.handle}
            />
            {label ? (
              <Text accessibilityRole="header" style={styles.sheetTitle}>
                {label}
              </Text>
            ) : null}
            <ScrollView
              style={styles.list}
              contentContainerStyle={styles.listContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <Pressable
                    key={option.value}
                    accessibilityRole="button"
                    accessibilityLabel={option.label}
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => {
                      onChange(option.value);
                      close();
                    }}
                    style={({ pressed: rowPressed }) => [
                      styles.option,
                      rowPressed && styles.optionPressed,
                    ]}
                  >
                    <Text
                      numberOfLines={1}
                      style={[styles.optionText, isSelected && styles.optionTextSelected]}
                    >
                      {option.label}
                    </Text>
                    {isSelected ? <Text style={styles.check}>✓</Text> : null}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    minHeight: touchTargets.min,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
    backgroundColor: colors.background,
  },
  triggerDisabled: { backgroundColor: colors.disabled },
  triggerInvalid: { backgroundColor: colors.errorSurface },
  triggerText: {
    flex: 1,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  placeholder: { color: colors.textMuted },
  disabledText: { color: colors.disabledText },
  chevron: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "flex-end",
  },
  backdrop: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.xl,
    maxHeight: "85%",
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: radii.full,
    backgroundColor: colors.border,
    alignSelf: "center",
    marginBottom: spacing.md,
  },
  sheetTitle: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  list: { flexShrink: 1 },
  listContent: { gap: spacing.xs, paddingBottom: spacing.md },
  option: {
    minHeight: touchTargets.min,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.md,
  },
  optionPressed: { backgroundColor: colors.surface },
  optionText: {
    flex: 1,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  optionTextSelected: {
    fontFamily: fontFamilies.bodySemiBold,
    color: colors.primary,
  },
  check: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    color: colors.primary,
  },
});
