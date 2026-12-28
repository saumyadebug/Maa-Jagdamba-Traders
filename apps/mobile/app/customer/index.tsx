import { Link } from "expo-router";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

/**
 * Customer area placeholder. Phase 1 proves the single-app area structure:
 * after login (Phase 3) customers land here and never see staff/owner screens.
 */
export default function CustomerHomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>CUSTOMER</Text>
        </View>

        <Text style={styles.title}>Your shopping area</Text>
        <Text style={styles.lead}>
          This is where customers browse products with prices, request quotations and track their
          inquiries. It arrives in Phase 3 with dummy data for the first demo.
        </Text>

        <View style={styles.coming}>
          <Text style={styles.comingTitle}>Coming in Phase 3</Text>
          <Text style={styles.comingItem}>• Login and registration</Text>
          <Text style={styles.comingItem}>• Product catalogue with prices</Text>
          <Text style={styles.comingItem}>• Inquiry / quotation requests</Text>
          <Text style={styles.comingItem}>• My Inquiries and profile</Text>
        </View>

        <Link href="/" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back to home screen"
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          >
            <Text style={styles.backText}>← Back to home</Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FAF3E7" },
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 28, paddingBottom: 40 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#F97316",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeText: { color: "#0F172A", fontSize: 11, fontWeight: "800", letterSpacing: 1.4 },
  title: { color: "#0F172A", fontSize: 32, lineHeight: 36, fontWeight: "800", marginTop: 16 },
  lead: { color: "#475569", fontSize: 15, lineHeight: 23, marginTop: 12 },
  coming: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginTop: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  comingTitle: { color: "#0F172A", fontSize: 15, fontWeight: "800", marginBottom: 10 },
  comingItem: { color: "#475569", fontSize: 14, lineHeight: 24 },
  backButton: {
    marginTop: "auto",
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  pressed: { opacity: 0.85 },
  backText: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" },
});
