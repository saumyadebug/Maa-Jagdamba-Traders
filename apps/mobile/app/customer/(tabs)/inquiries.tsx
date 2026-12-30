import { EmptyState, PageHeader, Screen } from "@/components/ui";

/**
 * My Inquiries tab — request quote flow, status timeline and quotation
 * details arrive in Phase 3 subphase 3.6.
 */
export default function InquiriesScreen() {
  return (
    <Screen>
      <PageHeader title="My Inquiries" subtitle="Requests you have sent and their status" />
      <EmptyState
        title="No inquiries yet"
        message="Request a quotation for the material you need — it will appear here with its status."
      />
    </Screen>
  );
}
