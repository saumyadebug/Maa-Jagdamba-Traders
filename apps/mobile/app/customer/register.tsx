import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Badge, Button, Card, FormField, Input, PasswordInput, Screen } from "@/components/ui";
import { useSession } from "@/lib/session";
import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, lineHeights, radii, spacing } from "@/theme/tokens";

const PHONE_PATTERN = /^[6-9]\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = {
  name?: string;
  phone?: string;
  email?: string;
  password?: string;
  confirm?: string;
};

/**
 * Customer self-registration (MVP_Scope #11, D-05).
 * Phase 3 stores the account on-device via mock auth; Phase 4 moves it
 * behind the real API.
 */
export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useSession();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    const errors: FieldErrors = {};
    if (name.trim().length < 2) errors.name = "Enter your full name.";
    if (!PHONE_PATTERN.test(phone.trim())) {
      errors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
      errors.email = "Enter a valid email, or leave it blank.";
    }
    if (password.length < 6) errors.password = "Use at least 6 characters.";
    if (confirm !== password) errors.confirm = "Passwords do not match.";
    setFieldErrors(errors);
    setFormError(null);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      await register({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        password,
      });
      router.replace("/customer");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <View style={styles.mark} accessibilityRole="text" accessibilityLabel="Maa Jagdamba Traders">
        <Text style={styles.markText}>MJT</Text>
      </View>

      <Badge label="Demo build — dummy data" tone="info" style={styles.demoBadge} />

      <Text style={[textStyles.h1, styles.title]}>Create your account</Text>
      <Text style={[textStyles.body, styles.lead]}>
        One account for prices, quotations and your inquiry history — your details stay private.
      </Text>

      <Card tinted style={styles.noteCard}>
        <Text style={styles.noteTitle}>Demo note</Text>
        <Text style={styles.noteBody}>
          This build stores accounts on your phone only — nothing is sent anywhere yet. The real
          backend arrives in Phase 4.
        </Text>
      </Card>

      <FormField label="Full name" error={fieldErrors.name} required>
        <Input
          value={name}
          onChangeText={setName}
          placeholder="e.g. Ramesh Kumar"
          autoCapitalize="words"
          editable={!loading}
          invalid={Boolean(fieldErrors.name)}
        />
      </FormField>

      <FormField
        label="Mobile number"
        error={fieldErrors.phone}
        required
        hint="10-digit Indian mobile number"
      >
        <Input
          value={phone}
          onChangeText={setPhone}
          placeholder="9000000001"
          keyboardType="phone-pad"
          maxLength={10}
          editable={!loading}
          invalid={Boolean(fieldErrors.phone)}
        />
      </FormField>

      <FormField
        label="Email (optional)"
        error={fieldErrors.email}
        hint="Used later for password reset (Phase 4)"
      >
        <Input
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          editable={!loading}
          invalid={Boolean(fieldErrors.email)}
        />
      </FormField>

      <FormField
        label="Password"
        error={fieldErrors.password}
        required
        hint="At least 6 characters"
      >
        <PasswordInput
          value={password}
          onChangeText={setPassword}
          placeholder="Choose a password"
          textContentType="newPassword"
          editable={!loading}
          invalid={Boolean(fieldErrors.password)}
        />
      </FormField>

      <FormField label="Confirm password" error={fieldErrors.confirm} required>
        <PasswordInput
          value={confirm}
          onChangeText={setConfirm}
          placeholder="Repeat the password"
          textContentType="newPassword"
          editable={!loading}
          invalid={Boolean(fieldErrors.confirm)}
        />
      </FormField>

      {formError ? (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.formError}>
          {formError}
        </Text>
      ) : null}

      <Button
        label="Create account"
        onPress={handleSubmit}
        loading={loading}
        accessibilityHint="Creates your demo account and opens the catalogue"
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <Link href="/customer/login" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Sign in"
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Text style={styles.footerLink}>Sign in</Text>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mark: {
    alignSelf: "center",
    marginTop: spacing.xl,
    backgroundColor: colors.secondary,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  markText: {
    fontFamily: fontFamilies.headingBold,
    fontSize: fontSizes.lg,
    color: colors.primary,
    letterSpacing: 1,
  },
  demoBadge: { alignSelf: "center", marginTop: spacing.lg },
  title: { marginTop: spacing.lg, textAlign: "center" },
  lead: { color: colors.textMuted, textAlign: "center", marginTop: spacing.sm },
  noteCard: { marginTop: spacing.xl, marginBottom: spacing.xl, gap: spacing.xs },
  noteTitle: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.primary,
  },
  noteBody: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.textMuted,
  },
  formError: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.errorText,
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: spacing.xl,
  },
  footerText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
  footerLink: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.accent,
  },
  pressed: { opacity: 0.7 },
});
