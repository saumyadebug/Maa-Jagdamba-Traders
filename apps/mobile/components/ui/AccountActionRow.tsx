import { Fragment } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "./Card";
import { Divider } from "./Divider";
import { textStyles } from "@/theme/textStyles";
import { colors, fontSizes, spacing } from "@/theme/tokens";

export type AccountActionKind = "call" | "whatsapp" | "email";

export type AccountAction = {
  key: string;
  label: string;
  value: string;
  kind: AccountActionKind;
};

export type AccountActionRowProps = {
  actions: AccountAction[];
  onPress: (kind: AccountActionKind, value: string) => void;
};

const glyphByKind: Record<AccountActionKind, string> = {
  call: "📞",
  whatsapp: "💬",
  email: "✉️",
};

/** Contact action rows (call/WhatsApp/email) inside a single card. */
export function AccountActionRow({ actions, onPress }: AccountActionRowProps) {
  return (
    <Card>
      {actions.map((action, index) => (
        <Fragment key={action.key}>
          {index > 0 ? <Divider /> : null}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${action.label}: ${action.value}`}
            onPress={() => onPress(action.kind, action.value)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <Text accessibilityElementsHidden style={styles.glyph}>
              {glyphByKind[action.kind]}
            </Text>
            <View style={styles.texts}>
              <Text style={textStyles.caption}>{action.label}</Text>
              <Text style={textStyles.bodyMedium}>{action.value}</Text>
            </View>
            <Text accessibilityElementsHidden style={styles.trailing}>
              →
            </Text>
          </Pressable>
        </Fragment>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  pressed: { opacity: 0.7 },
  glyph: {
    fontSize: fontSizes.xl,
    width: 32,
    textAlign: "center",
  },
  texts: { flex: 1, gap: spacing.xs },
  trailing: {
    fontSize: fontSizes.md,
    color: colors.textMuted,
    paddingHorizontal: spacing.xs,
  },
});
