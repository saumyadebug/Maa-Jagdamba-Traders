import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from "@expo-google-fonts/inter";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { colors } from "@/theme/tokens";

// Keep the splash visible until the brand fonts are ready (Phase 2, subphase 2.2).
SplashScreen.preventAutoHideAsync().catch(() => {
  // Already prevented or unavailable — non-fatal.
});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [fontsLoaded, fontError]);

  // Block rendering until fonts load so no unstyled text flashes.
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.primary },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="customer" options={{ title: "Customer area" }} />
        <Stack.Screen name="staff" options={{ title: "Staff & owner area" }} />
        <Stack.Screen name="setup-check" />
        <Stack.Screen name="_dev/ui-kit" options={{ title: "UI Kit" }} />
        <Stack.Screen name="_dev/ui-kit-management" options={{ title: "UI Kit — Management" }} />
      </Stack>
    </>
  );
}
