import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import {
  AppHeader,
  Badge,
  Button,
  Card,
  FormField,
  Input,
  Screen,
  Select,
  TextArea,
} from "@/components/ui";
import type { VisitRequest } from "@/services/mock/api";
import { mockSubmitVisitRequest } from "@/services/mock/api";
import { useSession } from "@/lib/session";
import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

/** Preferred visit slots — the evening slot ends at the shop's closing time. */
const TIME_SLOTS = [
  { label: "Morning — 6:00 am to 12:00 pm", value: "morning" },
  { label: "Afternoon — 12:00 pm to 5:00 pm", value: "afternoon" },
  { label: "Evening — 5:00 pm to 9:00 pm", value: "evening" },
] as const;

/**
 * Book an on-site visit (owner demo feedback): name, phone, site location
 * and a preferred time slot, submitted to mock services (D-22) → confirmation
 * with the customer-visible reference. Staff-side handling arrives later.
 */
export default function VisitRequestScreen() {
  const router = useRouter();
  const { session } = useSession();

  const [name, setName] = useState(session?.name ?? "");
  const [phone, setPhone] = useState(session?.phone ?? "");
  const [location, setLocation] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [phoneError, setPhoneError] = useState<string | undefined>(undefined);
  const [locationError, setLocationError] = useState<string | undefined>(undefined);
  const [timeError, setTimeError] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<VisitRequest | null>(null);

  async function handleSubmit() {
    let valid = true;
    if (name.trim().length < 2) {
      setNameError("Please enter your full name.");
      valid = false;
    } else {
      setNameError(undefined);
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setPhoneError("Enter a valid 10-digit Indian mobile number.");
      valid = false;
    } else {
      setPhoneError(undefined);
    }
    if (location.trim().length < 5) {
      setLocationError("Tell us where the site visit is needed.");
      valid = false;
    } else {
      setLocationError(undefined);
    }
    if (!preferredTime) {
      setTimeError("Pick a preferred time for the visit.");
      valid = false;
    } else {
      setTimeError(undefined);
    }
    setFormError(null);
    if (!valid) return;

    setSubmitting(true);
    try {
      const visit = await mockSubmitVisitRequest({
        name,
        phone,
        location,
        preferredTime: TIME_SLOTS.find((slot) => slot.value === preferredTime)?.label ?? "",
        notes,
      });
      setSubmitted(visit);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not send your visit request.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSubmitted(null);
    setLocation("");
    setPreferredTime("");
    setNotes("");
    setNameError(undefined);
    setPhoneError(undefined);
    setLocationError(undefined);
    setTimeError(undefined);
    setFormError(null);
  }

  if (submitted) {
    return (
      <Screen contentContainerStyle={styles.content}>
        <AppHeader title="On-site visit" onBack={() => router.back()} />
        <Card tinted style={styles.confirmCard}>
          <Badge label="Visit requested" tone="success" />
          <Text style={styles.confirmRef}>{submitted.reference}</Text>
          <Text style={styles.bodyText}>
            We have your visit request for {submitted.location}. Preferred time:{" "}
            {submitted.preferredTime}.
          </Text>
          <Text style={styles.mutedText}>
            Our team will call you on {submitted.phone} to confirm the exact time. Visits are
            arranged within shop hours.
          </Text>
        </Card>
        <Button
          label="Back to home"
          onPress={() => router.replace("/customer")}
          accessibilityHint="Returns to the home screen"
        />
        <Button label="Book another visit" variant="outline" onPress={resetForm} />
      </Screen>
    );
  }

  return (
    <Screen contentContainerStyle={styles.content}>
      <AppHeader title="On-site visit" onBack={() => router.back()} />
      <Text style={[textStyles.body, styles.lead]}>
        Tell us where your site is and when suits you — our team visits to understand the work and
        material needs before you commit.
      </Text>

      <View style={styles.stack}>
        <FormField label="Your name" error={nameError} required>
          <Input
            value={name}
            onChangeText={setName}
            placeholder="Full name"
            autoCapitalize="words"
            editable={!submitting}
            invalid={Boolean(nameError)}
          />
        </FormField>

        <FormField
          label="Mobile number"
          error={phoneError}
          required
          hint="We call to confirm the visit"
        >
          <Input
            value={phone}
            onChangeText={setPhone}
            placeholder="10-digit mobile number"
            keyboardType="phone-pad"
            editable={!submitting}
            invalid={Boolean(phoneError)}
          />
        </FormField>

        <FormField
          label="Site location"
          error={locationError}
          required
          hint="Area or full address helps us plan the route"
        >
          <TextArea
            value={location}
            onChangeText={setLocation}
            placeholder="e.g. 24, Shanti Nagar, Indore"
            editable={!submitting}
            invalid={Boolean(locationError)}
            numberOfLines={3}
          />
        </FormField>

        <FormField label="Preferred time" error={timeError} required>
          <Select
            label="Preferred time"
            options={TIME_SLOTS}
            value={preferredTime}
            onChange={setPreferredTime}
            placeholder="Select a time slot…"
            invalid={Boolean(timeError)}
            disabled={submitting}
          />
        </FormField>

        <FormField label="Anything we should know?" hint="Optional — floors, access, timeline">
          <TextArea
            value={notes}
            onChangeText={setNotes}
            placeholder="e.g. third floor, no lift, work starts next week"
            editable={!submitting}
            numberOfLines={2}
          />
        </FormField>

        {formError ? (
          <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.errorText}>
            {formError}
          </Text>
        ) : null}

        <Button
          label="Request the visit"
          onPress={handleSubmit}
          loading={submitting}
          accessibilityHint="Sends your visit request and shows the confirmation"
        />
        <Text style={styles.mutedText}>
          Demo build — visit requests stay on this device and are not sent anywhere yet.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  stack: { gap: spacing.md },
  lead: { color: colors.textMuted },
  confirmCard: { gap: spacing.md, alignItems: "flex-start" },
  confirmRef: {
    fontFamily: fontFamilies.headingBold,
    fontSize: fontSizes.xl,
    lineHeight: lineHeights.xl,
    color: colors.primary,
  },
  bodyText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  mutedText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
    textAlign: "center",
  },
  errorText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.errorText,
  },
});
