import { Tabs } from "expo-router";
import { Text } from "react-native";

import { colors, fontFamilies, fontSizes } from "@/theme/tokens";

/**
 * Customer area navigation shell (Phase 3): four tabs — Home, Catalogue,
 * My Inquiries, Profile — above which detail screens push as a normal stack.
 * The session gate lives one level up in `app/customer/_layout.tsx`.
 */
function TabGlyph({ glyph, focused }: { glyph: string; focused: boolean }) {
  return (
    <Text
      style={{ fontSize: 18, opacity: focused ? 1 : 0.55 }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {glyph}
    </Text>
  );
}

export default function CustomerTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: {
          fontFamily: fontFamilies.bodyMedium,
          fontSize: fontSizes.xs,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => <TabGlyph glyph="🏠" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="catalogue"
        options={{
          title: "Catalogue",
          tabBarIcon: ({ focused }) => <TabGlyph glyph="📦" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="inquiries"
        options={{
          title: "Inquiries",
          tabBarIcon: ({ focused }) => <TabGlyph glyph="📋" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => <TabGlyph glyph="👤" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
