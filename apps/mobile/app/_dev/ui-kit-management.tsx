/**
 * Development-only UI Kit showcase — management area (Phase 2, subphase 2.8).
 *
 * Exercises the owner/staff primitives (PageHeader, StatCard, DataList with
 * every list state, ConfirmDialog + Toast). Never linked from production
 * navigation; entered from the hidden gesture on the home screen.
 */
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

import {
  Button,
  Card,
  ConfirmDialog,
  DataList,
  PageHeader,
  QuotationStatusBadge,
  Screen,
  StatCard,
  ToastProvider,
  useToast,
  type DataListSortOption,
} from "@/components/ui";
import { textStyles } from "@/theme/textStyles";
import { spacing } from "@/theme/tokens";
import { formatIstDate, type InquiryStatus } from "@mjt/shared";

type InquiryRowData = {
  reference: string;
  status: InquiryStatus;
  date: string;
};

const RECENT_INQUIRIES: InquiryRowData[] = [
  { reference: "INQ-0042", status: "QUOTATION_SENT", date: "2026-12-18" },
  { reference: "INQ-0041", status: "NEW", date: "2026-12-17" },
  { reference: "INQ-0040", status: "CONFIRMED", date: "2026-12-15" },
  { reference: "INQ-0039", status: "COMPLETED", date: "2026-12-12" },
];

const NO_INQUIRIES: InquiryRowData[] = [];

const SORT_OPTIONS: DataListSortOption[] = [
  { key: "recent", label: "Newest" },
  { key: "reference", label: "Reference" },
  { key: "status", label: "Status" },
];

function InquiryRowView({ inquiry }: { inquiry: InquiryRowData }) {
  return (
    <Card style={styles.row}>
      <View style={styles.rowHead}>
        <Text style={textStyles.bodySemibold}>{inquiry.reference}</Text>
        <QuotationStatusBadge status={inquiry.status} />
      </View>
      <Text style={textStyles.caption}>{formatIstDate(inquiry.date)}</Text>
    </Card>
  );
}

export default function UiKitManagementScreen() {
  return (
    <ToastProvider>
      <ManagementShowcase />
    </ToastProvider>
  );
}

function ManagementShowcase() {
  const router = useRouter();
  const toast = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [activeSortKey, setActiveSortKey] = useState("recent");

  return (
    <Screen>
      <View style={styles.backRow}>
        <Button
          label="← Back to UI Kit"
          variant="ghost"
          fullWidth={false}
          onPress={() => router.push("/_dev/ui-kit")}
        />
      </View>

      <PageHeader
        title="Inquiries"
        subtitle="This week"
        actions={
          <Button
            label="New"
            fullWidth={false}
            onPress={() => toast.show("New inquiry started", "info")}
          />
        }
      />

      <View style={styles.stats}>
        <StatCard
          label="New inquiries"
          value="12"
          trend={{ direction: "up", label: "+3 vs last week" }}
        />
        <StatCard
          label="Quotations sent"
          value="5"
          trend={{ direction: "down", label: "−2 vs last week" }}
        />
        <StatCard
          label="Confirmed"
          value="3"
          trend={{ direction: "flat", label: "Same as last week" }}
        />
      </View>

      <View style={styles.block}>
        <Text style={textStyles.label}>Loading</Text>
        <DataList<InquiryRowData>
          items={NO_INQUIRIES}
          renderItem={() => null}
          keyExtractor={(item) => item.reference}
          loading
        />
      </View>

      <View style={styles.block}>
        <Text style={textStyles.label}>Error + retry</Text>
        <DataList<InquiryRowData>
          items={NO_INQUIRIES}
          renderItem={() => null}
          keyExtractor={(item) => item.reference}
          error="Could not load inquiries."
          onRetry={() => toast.show("Retrying…", "info")}
        />
      </View>

      <View style={styles.block}>
        <Text style={textStyles.label}>Empty</Text>
        <DataList<InquiryRowData>
          items={NO_INQUIRIES}
          renderItem={() => null}
          keyExtractor={(item) => item.reference}
          emptyTitle="No inquiries yet"
          emptyMessage="Inquiries raised this week will show up here."
          emptyAction={{ label: "Refresh", onPress: () => toast.show("Refreshed", "success") }}
        />
      </View>

      <View style={styles.block}>
        <Text style={textStyles.label}>Populated + sort chips</Text>
        <DataList<InquiryRowData>
          items={RECENT_INQUIRIES}
          renderItem={(item) => <InquiryRowView inquiry={item} />}
          keyExtractor={(item) => item.reference}
          sortOptions={SORT_OPTIONS}
          activeSortKey={activeSortKey}
          onSortChange={setActiveSortKey}
        />
      </View>

      <View style={styles.block}>
        <Text style={textStyles.label}>Destructive confirm + toast</Text>
        <View style={styles.actions}>
          <Button
            label="Delete inquiry"
            variant="outline"
            fullWidth={false}
            onPress={() => setConfirmOpen(true)}
          />
          <Button
            label="Mark as sent"
            variant="secondary"
            fullWidth={false}
            onPress={() => toast.show("Quotation marked as sent", "success")}
          />
        </View>
      </View>

      <ConfirmDialog
        visible={confirmOpen}
        destructive
        title="Delete INQ-0042?"
        message="The inquiry and its quotation history will be removed. This cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => setConfirmOpen(false)}
        onCancel={() => setConfirmOpen(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  backRow: {
    flexDirection: "row",
    marginBottom: spacing.sm,
  },
  stats: {
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  block: {
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  row: { gap: spacing.sm },
  rowHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
});
