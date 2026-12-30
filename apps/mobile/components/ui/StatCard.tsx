import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Card } from "./Card";
import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, spacing } from "@/theme/tokens";

export type StatTrend = {
  direction: "up" | "down" | "flat";
  label: string;
};

export type StatCardProps = {
  label: string;
  value: string;
  trend?: StatTrend;
  icon?: ReactNode;
};

const trendGlyph: Record<StatTrend["direction"], string> = {
  up: "▲",
  down: "▼",
  flat: "→",
};

const trendColor: Record<StatTrend["direction"], { color: string }> = {
  up: { color: colors.successText },
  down: { color: colors.errorText },
  flat: { color: colors.textMuted },
};

const trendWord: Record<StatTrend["direction"], string> = {
  up: "Up",
  down: "Down",
  flat: "Unchanged",
};

/** KPI card: caption label, bold value and an optional trend line. */
export function StatCard({ label, value, trend, icon }: StatCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.top}>
        <Text style={textStyles.caption}>{label}</Text>
        {icon ? <View>{icon}</View> : null}
      </View>
      <Text style={[textStyles.h2, styles.value]}>{value}</Text>
      {trend ? (
        <View
          accessibilityRole="text"
          accessibilityLabel={`${trendWord[trend.direction]}: ${trend.label}`}
          style={styles.trend}
        >
          <Text accessibilityElementsHidden style={[styles.glyph, trendColor[trend.direction]]}>
            {trendGlyph[trend.direction]}
          </Text>
          <Text style={textStyles.caption}>{trend.label}</Text>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  value: {
    fontFamily: fontFamilies.headingBold,
    color: colors.text,
  },
  trend: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  glyph: { fontSize: fontSizes.xs },
});
