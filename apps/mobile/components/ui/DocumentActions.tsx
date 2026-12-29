import { Fragment } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Divider } from "./Divider";
import { EmptyState } from "./EmptyState";
import { textStyles } from "@/theme/textStyles";
import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  spacing,
  touchTargets,
} from "@/theme/tokens";

export type DocumentActionsProps = {
  documents: { id: string; name: string }[];
  onDownload: (id: string) => void;
  /** Id of the document currently downloading ("…" replaces the action). */
  downloadingId?: string;
};

/** Downloadable document rows with a per-row progress state. */
export function DocumentActions({ documents, onDownload, downloadingId }: DocumentActionsProps) {
  if (documents.length === 0) {
    return <EmptyState title="No documents yet" />;
  }

  return (
    <View style={styles.list}>
      {documents.map((document, index) => (
        <Fragment key={document.id}>
          {index > 0 ? <Divider /> : null}
          <View style={styles.row}>
            <Text accessibilityElementsHidden style={styles.glyph}>
              📄
            </Text>
            <Text numberOfLines={1} style={styles.name}>
              {document.name}
            </Text>
            {downloadingId === document.id ? (
              <Text
                accessibilityLabel="Downloading"
                accessibilityLiveRegion="polite"
                style={textStyles.caption}
              >
                …
              </Text>
            ) : (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Download ${document.name}`}
                onPress={() => onDownload(document.id)}
                style={({ pressed }) => [styles.action, pressed && styles.pressed]}
              >
                <Text style={styles.actionText}>Download</Text>
              </Pressable>
            )}
          </View>
        </Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  glyph: {
    fontSize: fontSizes.xl,
    width: 32,
    textAlign: "center",
  },
  name: {
    flex: 1,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  action: {
    minHeight: touchTargets.compact,
    minWidth: touchTargets.compact,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
  },
  pressed: { opacity: 0.6 },
  actionText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.secondary,
  },
});
