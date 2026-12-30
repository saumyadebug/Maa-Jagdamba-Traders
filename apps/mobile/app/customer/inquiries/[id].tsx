import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, StyleSheet, Text, View } from "react-native";
import { useCallback, useEffect, useState } from "react";

import {
  AppHeader,
  Badge,
  Button,
  Card,
  DocumentActions,
  ErrorState,
  QuotationStatusBadge,
  Screen,
  Skeleton,
} from "@/components/ui";
import { formatDate, formatDateTime } from "@/lib/dates";
import type { Inquiry } from "@/lib/inquiries";
import { mockGetInquiry } from "@/services/mock/api";
import { textStyles } from "@/theme/textStyles";
import { colors, fontFamilies, fontSizes, lineHeights, radii, spacing } from "@/theme/tokens";
import { INQUIRY_STATUS_LABELS, PRODUCT_UNIT_LABELS } from "@mjt/shared";

/**
 * Inquiry detail (MVP_Scope #12): status timeline, requested items and the
 * mock quotation (ref, validity, lines, GST note) with a PDF access stub —
 * real issued PDFs arrive with the backend in Phase 4/5.
 */
export default function InquiryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [inquiry, setInquiry] = useState<Inquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    () =>
      mockGetInquiry(id).then(
        (found) => {
          setInquiry(found);
          setError(null);
        },
        (loadError: unknown) => {
          setError(loadError instanceof Error ? loadError.message : "Could not load this inquiry.");
        },
      ),
    [id],
  );

  useEffect(() => {
    let cancelled = false;
    const settle = () => {
      if (!cancelled) setLoading(false);
    };
    load().then(settle, settle);
    return () => {
      cancelled = true;
    };
  }, [load]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    load().finally(() => setLoading(false));
  }, [load]);

  function requestPdf(name: string) {
    Alert.alert(
      "PDF coming soon",
      `${name} will be downloadable once issued quotations go live. Ask the shop for a copy in the meantime.`,
    );
  }

  return (
    <Screen contentContainerStyle={styles.content}>
      <AppHeader title="Inquiry details" onBack={() => router.back()} />

      <Badge label="Demo data — illustrative quotation" tone="info" style={styles.demoBadge} />

      {loading ? (
        <View style={styles.stack}>
          <Skeleton height={110} />
          <Skeleton height={160} />
          <Skeleton height={200} />
        </View>
      ) : error || !inquiry ? (
        <View style={styles.stack}>
          <ErrorState message={error ?? "Inquiry not found."} onRetry={handleRetry} />
          <Button label="Go back" variant="outline" onPress={() => router.back()} />
        </View>
      ) : (
        <View style={styles.stack}>
          <Card tinted style={styles.summaryCard}>
            <View style={styles.summaryHead}>
              <Text style={styles.reference}>{inquiry.reference}</Text>
              <QuotationStatusBadge status={inquiry.status} />
            </View>
            <Text style={styles.muted}>Sent {formatDateTime(inquiry.createdAt)}</Text>
            <Text style={styles.muted}>Delivery location: {inquiry.deliveryLocation}</Text>
          </Card>

          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Requested items</Text>
            {inquiry.items.map((item) => (
              <View key={`${item.productId}-${item.unit}`} style={styles.itemRow}>
                <Text style={styles.itemName}>{item.productName}</Text>
                <Text style={styles.itemQty}>
                  {item.quantity} {PRODUCT_UNIT_LABELS[item.unit]}
                </Text>
              </View>
            ))}
          </Card>

          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Status timeline</Text>
            {inquiry.timeline.map((entry, index) => (
              <View key={`${entry.status}-${entry.at}`} style={styles.timelineRow}>
                <View style={styles.timelineRail}>
                  <View
                    style={[
                      styles.dot,
                      index === inquiry.timeline.length - 1 ? styles.dotActive : null,
                    ]}
                  />
                  {index < inquiry.timeline.length - 1 ? <View style={styles.connector} /> : null}
                </View>
                <View style={styles.timelineBody}>
                  <Text style={styles.timelineStatus}>{INQUIRY_STATUS_LABELS[entry.status]}</Text>
                  <Text style={styles.muted}>{formatDateTime(entry.at)}</Text>
                  {entry.note ? <Text style={styles.timelineNote}>{entry.note}</Text> : null}
                </View>
              </View>
            ))}
          </Card>

          {inquiry.quotation ? (
            <Card style={styles.section}>
              <View style={styles.summaryHead}>
                <Text style={styles.sectionTitle}>Quotation</Text>
                <Text style={styles.quotationRef}>{inquiry.quotation.ref}</Text>
              </View>
              <Text style={styles.muted}>
                Issued {formatDate(inquiry.quotation.issuedAt)} · Valid until{" "}
                {formatDate(inquiry.quotation.validUntil)}
              </Text>

              {inquiry.quotation.lines.map((line) => (
                <View key={line.description} style={styles.lineRow}>
                  <View style={styles.lineMain}>
                    <Text style={styles.itemName}>{line.description}</Text>
                    <Text style={styles.muted}>
                      {line.quantity} {PRODUCT_UNIT_LABELS[line.unit]} × ₹
                      {line.rate.toLocaleString("en-IN")}
                    </Text>
                  </View>
                  <Text style={styles.lineAmount}>₹{line.amount.toLocaleString("en-IN")}</Text>
                </View>
              ))}

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total (excluding GST)</Text>
                <Text style={styles.totalValue}>
                  ₹
                  {inquiry.quotation.lines
                    .reduce((sum, line) => sum + line.amount, 0)
                    .toLocaleString("en-IN")}
                </Text>
              </View>

              <Text style={styles.muted}>{inquiry.quotation.deliveryNote}</Text>
              <Text style={styles.muted}>{inquiry.quotation.termsNote}</Text>

              {inquiry.quotation.pdfReady ? (
                <DocumentActions
                  documents={[{ id: inquiry.quotation.ref, name: `${inquiry.quotation.ref}.pdf` }]}
                  onDownload={(documentId) => requestPdf(`${documentId}.pdf`)}
                />
              ) : null}
            </Card>
          ) : (
            <Card tinted style={styles.section}>
              <Text style={styles.sectionTitle}>No quotation yet</Text>
              <Text style={styles.muted}>
                Once our team reviews your request you will see the quotation here with its validity
                and terms.
              </Text>
            </Card>
          )}

          <Button
            label="Request another quote"
            variant="outline"
            onPress={() => router.push("/customer/request-quote")}
          />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  stack: { gap: spacing.lg },
  summaryCard: { gap: spacing.sm },
  demoBadge: { alignSelf: "flex-start" },
  summaryHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    flexWrap: "wrap",
  },
  reference: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.primary,
  },
  quotationRef: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.accent,
  },
  section: { gap: spacing.md },
  sectionTitle: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemName: { flex: 1, ...textStyles.bodyMedium },
  itemQty: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.text,
  },
  timelineRow: { flexDirection: "row", gap: spacing.md },
  timelineRail: { alignItems: "center", width: 16 },
  dot: {
    width: 10,
    height: 10,
    borderRadius: radii.full,
    backgroundColor: colors.border,
    marginTop: 6,
  },
  dotActive: { backgroundColor: colors.accent },
  connector: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 2 },
  timelineBody: { flex: 1, gap: 2, paddingBottom: spacing.md },
  timelineStatus: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.text,
  },
  timelineNote: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.text,
  },
  muted: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.textMuted,
  },
  lineRow: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "flex-start",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  lineMain: { flex: 1, gap: 2 },
  lineAmount: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.text,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  totalLabel: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
  totalValue: {
    fontFamily: fontFamilies.headingBold,
    fontSize: fontSizes.lg,
    color: colors.primary,
  },
});
