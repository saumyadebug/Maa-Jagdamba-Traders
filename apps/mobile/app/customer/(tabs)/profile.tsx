import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  FormField,
  Input,
  PageHeader,
  Screen,
} from "@/components/ui";
import { formatDate } from "@/lib/dates";
import { useSession } from "@/lib/session";
import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  radii,
  spacing,
  touchTargets,
} from "@/theme/tokens";

const PHONE_PATTERN = /^[6-9]\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = { name?: string; phone?: string; email?: string };

/**
 * Profile & account (MVP_Scope #11/#13, D-28): view/edit name · phone ·
 * email, change-password note (owner-assisted reset until Phase 4), sign out
 * and in-app account deletion with confirmation (mock anonymisation).
 */
export default function ProfileScreen() {
  const { session, signOut, updateProfile, deleteAccount } = useSession();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [passwordNote, setPasswordNote] = useState(false);
  const [signOutOpen, setSignOutOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  function startEdit() {
    if (!session) return;
    setName(session.name);
    setPhone(session.phone);
    setEmail(session.email ?? "");
    setFieldErrors({});
    setFormError(null);
    setEditing(true);
  }

  async function save() {
    const errors: FieldErrors = {};
    if (name.trim().length < 2) errors.name = "Enter your full name.";
    if (!PHONE_PATTERN.test(phone.trim())) {
      errors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
      errors.email = "Enter a valid email, or leave it blank.";
    }
    setFieldErrors(errors);
    setFormError(null);
    if (Object.keys(errors).length > 0) return;

    setSaving(true);
    try {
      await updateProfile({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
      });
      setEditing(false);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not save your details.");
    } finally {
      setSaving(false);
    }
  }

  async function confirmSignOut() {
    setActionError(null);
    try {
      await signOut();
      // The customer gate redirects to the login screen once the session clears.
    } catch {
      setActionError("Could not sign out. Please try again.");
    } finally {
      setSignOutOpen(false);
    }
  }

  async function confirmDelete() {
    setActionError(null);
    setDeleting(true);
    try {
      await deleteAccount();
      // The customer gate redirects to the login screen once the account is gone.
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "Could not delete the account.");
    } finally {
      setDeleteOpen(false);
      setDeleting(false);
    }
  }

  if (!session) return null;

  return (
    <Screen contentContainerStyle={styles.content}>
      <PageHeader title="Profile" subtitle="Your account details" />

      <Badge label="Demo build — details stay on this device" tone="info" style={styles.badge} />

      {editing ? (
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Edit details</Text>
          <FormField label="Full name" error={fieldErrors.name} required>
            <Input
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              editable={!saving}
              invalid={Boolean(fieldErrors.name)}
            />
          </FormField>
          <FormField label="Mobile number" error={fieldErrors.phone} required>
            <Input
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={10}
              editable={!saving}
              invalid={Boolean(fieldErrors.phone)}
            />
          </FormField>
          <FormField label="Email (optional)" error={fieldErrors.email}>
            <Input
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              editable={!saving}
              invalid={Boolean(fieldErrors.email)}
            />
          </FormField>
          {formError ? (
            <Text
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              style={styles.errorText}
            >
              {formError}
            </Text>
          ) : null}
          <Button label="Save changes" onPress={save} loading={saving} />
          <Button
            label="Cancel"
            variant="ghost"
            onPress={() => setEditing(false)}
            disabled={saving}
          />
        </Card>
      ) : (
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Name</Text>
            <Text style={styles.detailValue}>{session.name}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Mobile</Text>
            <Text style={styles.detailValue}>+91 {session.phone}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Email</Text>
            <Text style={styles.detailValue}>{session.email ?? "Not added"}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Member since</Text>
            <Text style={styles.detailValue}>{formatDate(session.createdAt)}</Text>
          </View>
          <Button label="Edit details" variant="outline" onPress={startEdit} />
        </Card>
      )}

      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Change password"
          accessibilityHint="Shows how password changes work in this demo build"
          onPress={() => setPasswordNote((previous) => !previous)}
          style={({ pressed }) => [styles.rowButton, pressed && styles.pressed]}
        >
          <Text style={styles.rowButtonText}>Change password</Text>
          <Text style={styles.rowArrow}>{passwordNote ? "−" : "+"}</Text>
        </Pressable>
        {passwordNote ? (
          <Text style={styles.note}>
            Password reset by email arrives with the backend (Phase 4). Until then, ask the shop
            owner to reset it for you.
          </Text>
        ) : null}
      </Card>

      {actionError ? (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.errorText}>
          {actionError}
        </Text>
      ) : null}

      <View style={styles.dangerZone}>
        <Button label="Sign out" variant="outline" onPress={() => setSignOutOpen(true)} />
        <Button label="Delete my account" variant="ghost" onPress={() => setDeleteOpen(true)} />
        <Text style={styles.note}>
          Deleting removes your account from this device in the demo build. The permanent version
          arrives with the backend.
        </Text>
      </View>

      <ConfirmDialog
        visible={signOutOpen}
        title="Sign out?"
        message="You will need to sign in again to browse prices and send requests."
        confirmLabel="Sign out"
        onConfirm={confirmSignOut}
        onCancel={() => setSignOutOpen(false)}
      />

      <ConfirmDialog
        visible={deleteOpen}
        title="Delete your account?"
        message="Your name, phone and email will be removed from this device, along with your demo inquiry history. This cannot be undone."
        confirmLabel="Delete"
        destructive
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  badge: { alignSelf: "flex-start" },
  section: { gap: spacing.md },
  sectionTitle: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  detailLabel: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
  detailValue: {
    flex: 1,
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.text,
    textAlign: "right",
  },
  rowButton: {
    minHeight: touchTargets.compact,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: colors.light,
  },
  rowButtonText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.text,
  },
  rowArrow: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.lg,
    color: colors.accent,
  },
  pressed: { opacity: 0.7 },
  note: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
  },
  errorText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.errorText,
  },
  dangerZone: { gap: spacing.md },
});
