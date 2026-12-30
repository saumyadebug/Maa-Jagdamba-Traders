import { Link } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

import { colors } from "@/theme/tokens";
import { API_ROUTES, CURRENCY, LOCALE, TIME_ZONE } from "@mjt/shared";

const CHECKS = [
  {
    title: "Shared TypeScript code",
    detail: "This screen reads constants from packages/shared through the monorepo workspace.",
  },
  {
    title: "Android + iOS only",
    detail: "Expo SDK 58 with Expo Router; Web/PWA export is intentionally disabled.",
  },
  {
    title: "One shared backend",
    detail: `The health endpoint is ${API_ROUTES.health} (wired in Phase 4).`,
  },
  {
    title: "Indian money and dates",
    detail: `Amounts use ${CURRENCY} with Indian digit grouping (${LOCALE}); dates use ${TIME_ZONE}.`,
  },
] as const;

export default function SetupCheckScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.eyebrow}>PHASE 1 · SETUP CHECK</Text>
        <Text style={styles.title}>Foundation is connected.</Text>
        <Text style={styles.lead}>
          This second route proves navigation works on Android and iOS before any real app screens
          are built.
        </Text>

        {CHECKS.map((item, index) => (
          <View key={item.title} style={styles.row}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{index + 1}</Text>
            </View>
            <View style={styles.rowBody}>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowDetail}>{item.detail}</Text>
            </View>
          </View>
        ))}

        <Link href="/" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back to home screen"
            style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.backText}>← Back to home</Text>
          </Pressable>
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { paddingHorizontal: 24, paddingTop: 28, paddingBottom: 40 },
  eyebrow: { color: colors.accent, fontSize: 11, fontWeight: "800", letterSpacing: 1.5 },
  title: { color: colors.primary, fontSize: 34, lineHeight: 38, fontWeight: "800", marginTop: 10 },
  lead: { color: colors.textMuted, fontSize: 15, lineHeight: 23, marginTop: 12, marginBottom: 26 },
  row: { flexDirection: "row", gap: 12, marginBottom: 18 },
  badge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: colors.secondary, fontWeight: "800", fontSize: 13 },
  rowBody: { flex: 1 },
  rowTitle: { color: colors.primary, fontSize: 16, fontWeight: "700", marginBottom: 2 },
  rowDetail: { color: colors.textMuted, fontSize: 13, lineHeight: 19 },
  backButton: {
    marginTop: 14,
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  buttonPressed: { opacity: 0.85 },
  backText: { color: colors.white, fontSize: 15, fontWeight: "700" },
});
