import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Badge, Button, Card, FormField, Input, PasswordInput, Screen } from "@/components/ui";
import { useSession } from "@/lib/session";
import { DEMO_CREDENTIALS } from "@/services/mock/api";
import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, lineHeights, radii, spacing } from "@/theme/tokens";

/**
 * Customer sign-in (D-03 login wall, D-05 credentials).
 * Phase 3 uses mock auth — the demo account card shows the dummy credentials.
 */
export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useSession();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ identifier?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [resetNote, setResetNote] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    const errors: typeof fieldErrors = {};
    if (!identifier.trim()) errors.identifier = "Enter your email or mobile number.";
    if (!password) errors.password = "Enter your password.";
    setFieldErrors(errors);
    setFormError(null);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      await signIn(identifier, password);
      router.replace("/customer");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Sign in failed. Please try again.");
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

      <Text style={[textStyles.h1, styles.title]}>Welcome back</Text>
      <Text style={[textStyles.body, styles.lead]}>
        Sign in to browse products with prices and request quotations.
      </Text>

      <Card tinted style={styles.demoCard}>
        <Text style={styles.demoTitle}>Demo sign-in</Text>
        <Text style={styles.demoLine}>Email: {DEMO_CREDENTIALS.identifier}</Text>
        <Text style={styles.demoLine}>Password: {DEMO_CREDENTIALS.password}</Text>
      </Card>

      <FormField label="Email or mobile number" error={fieldErrors.identifier} required>
        <Input
          value={identifier}
          onChangeText={setIdentifier}
          placeholder="you@example.com or 9000000001"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          textContentType="username"
          editable={!loading}
          invalid={Boolean(fieldErrors.identifier)}
        />
      </FormField>

      <FormField label="Password" error={fieldErrors.password} required>
        <PasswordInput
          value={password}
          onChangeText={setPassword}
          placeholder="Your password"
          textContentType="password"
          editable={!loading}
          invalid={Boolean(fieldErrors.password)}
        />
      </FormField>

      {formError ? (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.formError}>
          {formError}
        </Text>
      ) : null}

      <Button
        label="Sign in"
        onPress={handleSubmit}
        loading={loading}
        accessibilityHint="Signs you in and opens the product catalogue"
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Forgot password"
        onPress={() => setResetNote((previous) => !previous)}
        style={({ pressed }) => [styles.forgot, pressed && styles.pressed]}
      >
        <Text style={styles.forgotText}>Forgot password?</Text>
      </Pressable>

      {resetNote ? (
        <Text style={styles.resetNote}>
          Password reset by email arrives with the backend (Phase 4). Until then, ask the shop owner
          to reset it for you.
        </Text>
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.footerText}>New to Maa Jagdamba Traders? </Text>
        <Link href="/customer/register" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Create an account"
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Text style={styles.footerLink}>Create an account</Text>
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
  demoCard: { marginTop: spacing.xl, marginBottom: spacing.xl, gap: spacing.xs },
  demoTitle: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.primary,
  },
  demoLine: {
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
  forgot: {
    alignSelf: "center",
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    marginTop: spacing.sm,
  },
  forgotText: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.sm,
    color: colors.accent,
  },
  resetNote: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
    textAlign: "center",
    backgroundColor: colors.light,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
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
