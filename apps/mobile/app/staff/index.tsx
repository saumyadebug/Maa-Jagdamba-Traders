import { Link } from "expo-router";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

/**
 * Staff & owner area placeholder. One shared management area serves both roles;
 * the API decides what each role may see or change (server-side RBAC, Phase 4/5).
 * After login (Phase 3) staff and the owner land here and never see customer screens.
 */
export default function StaffHomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>STAFF & OWNER</Text>
        </View>

        <Text style={styles.title}>Management area</Text>
        <Text style={styles.lead}>
          Products, stock, inquiries, quotations and staff permissions are managed here. Roles are
          enforced by the API, not just hidden buttons.
        </Text>

        <View style={styles.coming}>
          <Text style={styles.comingTitle}>Coming in Phase 5</Text>
          <Text style={styles.comingItem}>• Dashboard and product management</Text>
          <Text style={styles.comingItem}>• Inventory and inquiries</Text>
          <Text style={styles.comingItem}>• Quotation builder and PDF</Text>
          <Text style={styles.comingItem}>• Staff & permissions (owner/admin)</Text>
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
  safe: { flex: 1, backgroundColor: "#5B1F1A" },
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 28, paddingBottom: 40 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#F0C67D",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeText: { color: "#5B1F1A", fontSize: 11, fontWeight: "800", letterSpacing: 1.4 },
  title: { color: "#FFFFFF", fontSize: 32, lineHeight: 36, fontWeight: "800", marginTop: 16 },
  lead: { color: "#F5ECDE", fontSize: 15, lineHeight: 23, marginTop: 12 },
  coming: {
    backgroundColor: "#6E2A24",
    borderRadius: 16,
    padding: 18,
    marginTop: 24,
    borderWidth: 1,
    borderColor: "#8A4A40",
  },
  comingTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "800", marginBottom: 10 },
  comingItem: { color: "#E6D9C6", fontSize: 14, lineHeight: 24 },
  backButton: {
    marginTop: "auto",
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: "#F0C67D",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  pressed: { opacity: 0.85 },
  backText: { color: "#5B1F1A", fontSize: 15, fontWeight: "700" },
});
