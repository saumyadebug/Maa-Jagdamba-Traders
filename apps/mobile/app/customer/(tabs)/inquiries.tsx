import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Badge, DataList, InquiryCard, PageHeader, Screen } from "@/components/ui";
import { formatDate } from "@/lib/dates";
import type { Inquiry } from "@/lib/inquiries";
import { mockGetInquiries } from "@/services/mock/api";
import { spacing } from "@/theme/tokens";
import { PRODUCT_UNIT_LABELS } from "@mjt/shared";

/**
 * My Inquiries (MVP_Scope #12): the customer's request history with status,
 * newest first. Seeded demo inquiries plus anything submitted this session
 * (mock services, D-22); detail opens the timeline + quotation.
 */
export default function InquiriesScreen() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInquiries = useCallback(
    () =>
      mockGetInquiries().then((list) => {
        const newestFirst = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        setInquiries(newestFirst);
        setError(null);
      }),
    [],
  );

  useEffect(() => {
    let cancelled = false;
    const settle = () => {
      if (!cancelled) setLoading(false);
    };
    fetchInquiries().then(settle, settle);
    return () => {
      cancelled = true;
    };
  }, [fetchInquiries]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    fetchInquiries().finally(() => setLoading(false));
  }, [fetchInquiries]);

  const summaries = useMemo(() => {
    const map = new Map<string, string>();
    for (const inquiry of inquiries) {
      map.set(
        inquiry.id,
        inquiry.items
          .map((item) => `${item.productName} × ${item.quantity} ${PRODUCT_UNIT_LABELS[item.unit]}`)
          .join(", "),
      );
    }
    return map;
  }, [inquiries]);

  return (
    <Screen contentContainerStyle={styles.content}>
      <PageHeader title="My Inquiries" subtitle="Requests you have sent and their status" />
      <Badge label="Demo inquiries — illustrative only" tone="info" style={styles.demoBadge} />
      <DataList
        items={inquiries}
        keyExtractor={(inquiry) => inquiry.id}
        loading={loading}
        error={error}
        onRetry={handleRetry}
        emptyTitle="No inquiries yet"
        emptyMessage="Request a quotation for the material you need — it will appear here with its status."
        emptyAction={{
          label: "Request a quote",
          onPress: () => router.push("/customer/request-quote"),
        }}
        renderItem={(inquiry) => (
          <InquiryCard
            reference={inquiry.reference}
            date={formatDate(inquiry.createdAt)}
            itemSummary={summaries.get(inquiry.id) ?? ""}
            status={inquiry.status}
            onPress={() => router.push(`/customer/inquiries/${inquiry.id}`)}
          />
        )}
      />
    </Screen>
  );
}

const styles = {
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  demoBadge: { alignSelf: "flex-start" } as const,
};
