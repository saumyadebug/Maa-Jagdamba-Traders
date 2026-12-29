import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { FilterChip } from "./FilterChip";
import { LoadMoreFooter } from "./LoadMoreFooter";
import { Skeleton } from "./Skeleton";
import { radii, spacing } from "@/theme/tokens";

export type DataListSortOption = {
  key: string;
  label: string;
};

export type DataListProps<T> = {
  items: T[];
  renderItem: (item: T) => ReactNode;
  keyExtractor: (item: T) => string;
  loading?: boolean;
  /** Error message; renders ErrorState with retry when set. */
  error?: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyMessage?: string;
  emptyAction?: { label: string; onPress: () => void };
  sortOptions?: DataListSortOption[];
  activeSortKey?: string;
  onSortChange?: (key: string) => void;
  onEndReached?: () => void;
  hasMore?: boolean;
};

/** Generic list wrapper: sort chips, items, plus loading/empty/error states. */
export function DataList<T>({
  items,
  renderItem,
  keyExtractor,
  loading = false,
  error = null,
  onRetry,
  emptyTitle = "Nothing here yet",
  emptyMessage,
  emptyAction,
  sortOptions,
  activeSortKey,
  onSortChange,
  onEndReached,
  hasMore = false,
}: DataListProps<T>) {
  if (loading) {
    return (
      <View accessibilityLiveRegion="polite" accessibilityLabel="Loading" style={styles.container}>
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} height={72} radius={radii.lg} />
        ))}
      </View>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        message={emptyMessage}
        actionLabel={emptyAction?.label}
        onAction={emptyAction?.onPress}
      />
    );
  }

  return (
    <View style={styles.container}>
      {sortOptions && sortOptions.length > 0 ? (
        <View style={styles.sortRow}>
          {sortOptions.map((option) => (
            <FilterChip
              key={option.key}
              label={option.label}
              selected={option.key === activeSortKey}
              onPress={onSortChange ? () => onSortChange(option.key) : undefined}
            />
          ))}
        </View>
      ) : null}

      <View style={styles.items}>
        {items.map((item) => (
          <View key={keyExtractor(item)}>{renderItem(item)}</View>
        ))}
      </View>

      <LoadMoreFooter loading={loading} onEndReached={onEndReached} hasMore={hasMore} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  sortRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  items: { gap: spacing.lg },
});
