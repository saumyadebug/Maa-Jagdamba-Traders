import { Link, useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

import { SetupChecklist } from "@/components/SetupChecklist";
import { ROLE_BLURB, ROLE_LABELS, ROLES, type Role } from "@/lib/roles";
import { colors } from "@/theme/tokens";
import { APP_NAME, API_VERSION } from "@mjt/shared";

const AREA_PATH: Record<Role, string> = {
  customer: "/customer",
  staff: "/staff",
  owner: "/staff",
};

/** Hidden dev entry: tapping the MJT mark 5× within 3s opens the UI Kit. */
const DEV_ENTRY_TAPS = 5;
const DEV_ENTRY_WINDOW_MS = 3000;

export default function HomeScreen() {
  const router = useRouter();
  const markTaps = useRef(0);
  const markTapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (markTapTimer.current) {
        clearTimeout(markTapTimer.current);
      }
    };
  }, []);

  const handleMarkPress = () => {
    markTaps.current += 1;
    if (markTaps.current === DEV_ENTRY_TAPS) {
      markTaps.current = 0;
      if (markTapTimer.current) {
        clearTimeout(markTapTimer.current);
      }
      markTapTimer.current = null;
      router.push("/_dev/ui-kit");
      return;
    }
    if (markTapTimer.current) {
      clearTimeout(markTapTimer.current);
    }
    markTapTimer.current = setTimeout(() => {
      markTaps.current = 0;
      markTapTimer.current = null;
    }, DEV_ENTRY_WINDOW_MS);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.brandRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Maa Jagdamba Traders mark"
            accessibilityHint="Hidden developer entry: tap five times within three seconds to open the UI Kit showcase"
            onPress={handleMarkPress}
            style={styles.mark}
          >
            <Text style={styles.markText}>MJT</Text>
          </Pressable>
          <Text style={styles.brandCaption}>ONE APP FOR EVERYONE</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>ANDROID + iOS · NO WEB APP</Text>
          <Text style={styles.title}>{APP_NAME}</Text>
          <Text style={styles.lead}>
            Customers, staff and the owner all use this one app. Choose your area below — each
            person only sees their own screens.
          </Text>
        </View>

        <Text style={styles.sectionLabel}>I AM A…</Text>
        {ROLES.map((role) => (
          <Link key={role} href={AREA_PATH[role] as never} asChild>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Open ${ROLE_LABELS[role]} area`}
              style={({ pressed }) => [styles.roleCard, pressed && styles.roleCardPressed]}
            >
              <View style={styles.roleHead}>
                <Text style={styles.roleName}>{ROLE_LABELS[role]}</Text>
                <Text style={styles.roleArrow}>→</Text>
              </View>
              <Text style={styles.roleBlurb}>{ROLE_BLURB[role]}</Text>
            </Pressable>
          </Link>
        ))}

        <View style={styles.card}>
          <SetupChecklist />
        </View>

        <View style={styles.footer}>
          <Link href="/setup-check" asChild>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open setup check screen"
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            >
              <Text style={styles.buttonText}>Open setup check</Text>
              <Text style={styles.buttonArrow}>→</Text>
            </Pressable>
          </Link>
          <Text style={styles.note}>
            API contract {API_VERSION} · Role-based screens land in Phases 3 (customer) and 5
            (staff/owner) after the design system is approved.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.primary },
  container: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 24 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 34 },
  mark: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  markText: { color: colors.primary, fontWeight: "800", fontSize: 14, letterSpacing: 0.6 },
  brandCaption: { color: colors.border, fontSize: 11, fontWeight: "700", letterSpacing: 1.6 },
  hero: { marginBottom: 22 },
  eyebrow: {
    color: colors.secondary,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  title: {
    color: colors.white,
    fontSize: 34,
    lineHeight: 38,
    fontWeight: "800",
    letterSpacing: -1,
  },
  lead: { color: colors.light, fontSize: 15, lineHeight: 23, marginTop: 14 },
  sectionLabel: {
    color: colors.border,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  roleCard: {
    backgroundColor: colors.primaryDark,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  roleCardPressed: { opacity: 0.85, borderColor: colors.secondary },
  roleHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  roleName: { color: colors.white, fontSize: 17, fontWeight: "800" },
  roleArrow: { color: colors.secondary, fontSize: 20, fontWeight: "700" },
  roleBlurb: { color: colors.border, fontSize: 13, lineHeight: 19 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    marginTop: 14,
    shadowColor: colors.text,
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  footer: { marginTop: 24 },
  button: {
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: colors.secondary,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  buttonPressed: { opacity: 0.85 },
  buttonText: { color: colors.primary, fontSize: 16, fontWeight: "800" },
  buttonArrow: { color: colors.primary, fontSize: 22, fontWeight: "700" },
  note: { color: colors.border, fontSize: 12, lineHeight: 18, marginTop: 14 },
});
