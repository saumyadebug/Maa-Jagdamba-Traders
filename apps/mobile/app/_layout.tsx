import {
  Fraunces_400Regular,
  Fraunces_500Medium,
  Fraunces_600SemiBold,
  Fraunces_700Bold,
} from "@expo-google-fonts/fraunces";
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
} from "@expo-google-fonts/manrope";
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
    Fraunces_400Regular,
    Fraunces_500Medium,
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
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
