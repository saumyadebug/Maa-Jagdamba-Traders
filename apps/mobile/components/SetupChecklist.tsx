import { StyleSheet, Text, View } from "react-native";

export const SETUP_CHECKS = [
  "Expo SDK 58 + React Native 0.88",
  "Expo Router navigation ready",
  "Android + iOS identifiers configured",
  "Shared workspace packages linked",
  "One app for customer, staff and owner roles",
  "No Web/PWA build in MVP",
] as const;

export function SetupChecklist() {
  return (
    <View>
      <Text style={styles.heading}>Project setup checklist</Text>
      {SETUP_CHECKS.map((item) => (
        <View key={item} style={styles.row}>
          <View style={styles.dot} />
          <Text style={styles.item}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { color: "#0F172A", fontSize: 18, fontWeight: "800", marginBottom: 14 },
  row: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#F97316" },
  item: { color: "#334155", fontSize: 14, lineHeight: 20, flex: 1 },
});
