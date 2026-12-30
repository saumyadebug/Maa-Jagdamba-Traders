import { EmptyState, PageHeader, Screen } from "@/components/ui";

/**
 * Profile tab — account details, edit, change-password note and account
 * deletion arrive in Phase 3 subphase 3.7.
 */
export default function ProfileScreen() {
  return (
    <Screen>
      <PageHeader title="Profile" subtitle="Your account details" />
      <EmptyState
        title="Profile is on its way"
        message="View and edit your details, and delete your account, in the next build step."
      />
    </Screen>
  );
}
