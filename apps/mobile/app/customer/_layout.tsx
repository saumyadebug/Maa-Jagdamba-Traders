import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect, type ReactNode } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { SessionProvider, useSession } from "@/lib/session";
import { colors } from "@/theme/tokens";

/**
 * Login wall (D-03): customer screens are only reachable with a session;
 * login/register are only reachable without one. Redirects run after the
 * stored session has been read so there is no flash of the wrong screen.
 */
function CustomerGate({ children }: { children: ReactNode }) {
  const { session, ready } = useSession();
  const segments = useSegments();
  const router = useRouter();

  // Membership check instead of segments[i]: CI typechecks without the
  // generated route types (length-1 tuple) while local typed routes are a
  // tuple union — a plain string[] view compiles under both.
  const onAuthRoute = (segments as readonly string[]).some(
    (segment) => segment === "login" || segment === "register",
  );

  useEffect(() => {
    if (!ready) return;
    if (!session && !onAuthRoute) {
      router.replace("/customer/login");
    } else if (session && onAuthRoute) {
      router.replace("/customer");
    }
  }, [ready, session, onAuthRoute, router]);

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} accessibilityLabel="Loading" />
      </View>
    );
  }

  // Signed-out visitors may only see the auth screens; everything else waits
  // for the redirect above.
  if (!session && !onAuthRoute) {
    return <View style={styles.loading} />;
  }

  return <>{children}</>;
}

export default function CustomerLayout() {
  return (
    <SessionProvider>
      <CustomerGate>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="product" />
          <Stack.Screen name="request-quote" />
          <Stack.Screen name="inquiries" />
          <Stack.Screen name="content" />
          <Stack.Screen name="login" options={{ animation: "fade" }} />
          <Stack.Screen name="register" options={{ animation: "fade" }} />
        </Stack>
      </CustomerGate>
    </SessionProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
});
