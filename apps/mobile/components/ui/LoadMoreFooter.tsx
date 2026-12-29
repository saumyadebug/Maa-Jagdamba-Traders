import type { ReactNode } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { Button } from "./Button";
import { textStyles } from "@/theme/textStyles";
import { colors, spacing } from "@/theme/tokens";

export type LoadMoreFooterProps = {
  loading?: boolean;
  onEndReached?: () => void;
  hasMore?: boolean;
  /** Caption shown once every item has been loaded. */
  reachedLabel?: string;
};

/** List footer: spinner while paging, "Load more" button, or end-of-list note. */
export function LoadMoreFooter({
  loading = false,
  onEndReached,
  hasMore = false,
  reachedLabel = "You have reached the end",
}: LoadMoreFooterProps) {
  let content: ReactNode;

  if (loading) {
    content = (
      <View
        accessibilityLiveRegion="polite"
        accessibilityLabel="Loading more"
        style={styles.loading}
      >
        <ActivityIndicator size="small" color={colors.primary} />
      </View>
    );
  } else if (hasMore && onEndReached) {
    content = <Button label="Load more" variant="ghost" onPress={onEndReached} fullWidth={false} />;
  } else {
    content = <Text style={textStyles.caption}>{reachedLabel}</Text>;
  }

  return <View style={styles.row}>{content}</View>;
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.sm,
  },
  loading: {
    minWidth: 48,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});
