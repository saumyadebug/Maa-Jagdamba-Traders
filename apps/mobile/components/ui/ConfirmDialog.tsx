import { Modal, StyleSheet, Text, View } from "react-native";

import { Button } from "./Button";
import { Card } from "./Card";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

export type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Confirm button turns error-toned for destructive actions. */
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  /** Shows a spinner and blocks the confirm button while the action runs. */
  loading?: boolean;
};

/** Centered confirmation dialog with cancel + confirm buttons. */
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  onConfirm,
  onCancel,
  loading = false,
}: ConfirmDialogProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        <View accessibilityViewIsModal style={styles.center}>
          <Card style={styles.card}>
            <Text accessibilityRole="header" style={styles.title}>
              {title}
            </Text>
            <Text style={styles.message}>{message}</Text>
            <View style={styles.actions}>
              <Button
                label={cancelLabel}
                variant="outline"
                onPress={onCancel}
                disabled={loading}
                style={styles.action}
              />
              <Button
                label={confirmLabel}
                variant="primary"
                onPress={onConfirm}
                loading={loading}
                style={[styles.action, destructive && styles.destructive]}
              />
            </View>
          </Card>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  center: { width: "100%", alignItems: "center" },
  card: { width: "100%", maxWidth: 400, alignItems: "stretch" },
  title: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
    textAlign: "center",
  },
  message: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.sm,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  action: { flex: 1 },
  destructive: { backgroundColor: colors.errorText },
});
