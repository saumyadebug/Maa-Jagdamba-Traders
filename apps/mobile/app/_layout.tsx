import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#0F172A" },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="customer" options={{ title: "Customer area" }} />
        <Stack.Screen name="staff" options={{ title: "Staff & owner area" }} />
        <Stack.Screen name="setup-check" />
      </Stack>
    </>
  );
}
