import { EmptyState, PageHeader, Screen } from "@/components/ui";

/**
 * Catalogue tab — search, filters and the product grid arrive in Phase 3
 * subphase 3.4. Placeholder keeps the tab shell navigable meanwhile.
 */
export default function CatalogueScreen() {
  return (
    <Screen>
      <PageHeader title="Catalogue" subtitle="Products, prices and availability" />
      <EmptyState
        title="Catalogue is being stocked"
        message="Search, categories, brands and filters arrive in the next build step of this demo."
      />
    </Screen>
  );
}
