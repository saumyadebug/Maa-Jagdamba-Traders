import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Linking, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import {
  AccountActionRow,
  Badge,
  Button,
  Card,
  CategoryTile,
  BrandTile,
  EmptyState,
  ErrorState,
  HeroBanner,
  PageHeader,
  ProductCard,
  Screen,
  SearchBar,
  SectionHeader,
  Skeleton,
  StockStatusBadge,
  type AccountAction,
} from "@/components/ui";
import { defaultWhatsAppUrl, dialUrl, whatsappUrl } from "@/lib/contact";
import { CONTENT_NAV } from "@/lib/content";
import { brandsForCategory, type Brand, type Category, type Product } from "@/lib/catalogue";
import { CATEGORY_IMAGE_URI, SHOP_IMAGE_URI } from "@/lib/images";
import { useSession } from "@/lib/session";
import { mockGetBrands, mockGetCategories, mockGetProducts } from "@/services/mock/api";
import { BUSINESS_CONTACT, type AvailabilityStatus } from "@mjt/shared";
import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  radii,
  spacing,
  touchTargets,
} from "@/theme/tokens";

const HIGHLIGHT_ORDER: AvailabilityStatus[] = [
  "AVAILABLE",
  "LIMITED_STOCK",
  "OUT_OF_STOCK",
  "COMING_SOON",
];

const HIGHLIGHT_NOTES: Record<AvailabilityStatus, string> = {
  AVAILABLE: "Ready to supply in usual quantities",
  LIMITED_STOCK: "Moving fast — call to confirm",
  OUT_OF_STOCK: "Restocking soon",
  COMING_SOON: "New item on the way",
};

const DEMO_GREETING = "Namaste";

/**
 * Customer home (MVP_Scope #1): business intro, search entry, quick actions,
 * categories, featured products, materials with brand dropdowns, availability
 * highlights, photo placeholder, contact + hours. All data comes from the mock
 * services (D-22); prices are only rendered inside the logged-in customer
 * area (D-03).
 */
export default function CustomerHomeScreen() {
  const router = useRouter();
  const { session } = useSession();

  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [expandedMaterial, setExpandedMaterial] = useState<string | null>(null);

  const fetchHome = useCallback(
    () => Promise.all([mockGetCategories(), mockGetBrands(), mockGetProducts()]),
    [],
  );

  // Initial load: setState lives inside promise callbacks (the same shape as
  // the session store), which react-hooks/set-state-in-effect accepts — a
  // direct setState() call in the effect body or its callees is not allowed.
  useEffect(() => {
    let cancelled = false;
    fetchHome()
      .then(([categoryList, brandList, productList]) => {
        if (cancelled) return;
        setCategories(categoryList);
        setBrands(brandList);
        setProducts(productList);
        setFeatured(productList.filter((product) => product.featured));
        setError(null);
      })
      .catch((loadError: unknown) => {
        if (cancelled) return;
        setError(loadError instanceof Error ? loadError.message : "Could not load the home page.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchHome]);

  // Retries run from event handlers, where a direct setState() is fine.
  const handleRetry = useCallback(() => {
    setLoading(true);
    fetchHome()
      .then(([categoryList, brandList, productList]) => {
        setCategories(categoryList);
        setBrands(brandList);
        setProducts(productList);
        setFeatured(productList.filter((product) => product.featured));
        setError(null);
      })
      .catch((loadError: unknown) => {
        setError(loadError instanceof Error ? loadError.message : "Could not load the home page.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [fetchHome]);

  // One dropdown row per material (the catch-all "other" category stays out).
  const materialRows = useMemo(
    () =>
      categories
        .filter((category) => category.slug !== "other")
        .map((category) => ({
          slug: category.slug,
          name: category.name,
          stocked: brandsForCategory(products, brands, category.slug),
        })),
    [categories, products, brands],
  );

  function submitSearch() {
    router.push({
      pathname: "/customer/catalogue",
      params: query.trim() ? { query: query.trim() } : {},
    });
  }

  function handleContactPress(kind: AccountAction["kind"], value: string) {
    const url =
      kind === "call" ? dialUrl(value) : kind === "whatsapp" ? whatsappUrl(value) : undefined;
    if (url) Linking.openURL(url).catch(() => undefined);
  }

  const contactActions: AccountAction[] = [
    {
      key: "call-1",
      label: "Call the shop",
      value: BUSINESS_CONTACT.phones[0] as string,
      kind: "call",
    },
    {
      key: "call-2",
      label: "Alternate number",
      value: BUSINESS_CONTACT.phones[1] as string,
      kind: "call",
    },
    {
      key: "wa",
      label: "WhatsApp us",
      value: BUSINESS_CONTACT.primaryWhatsApp,
      kind: "whatsapp",
    },
  ];

  return (
    <Screen contentContainerStyle={styles.content}>
      <PageHeader
        title="Maa Jagdamba Traders"
        subtitle={`${DEMO_GREETING}, ${session?.name ?? "friend"} — what does your site need today?`}
      />

      <Badge label="Demo build — dummy data" tone="info" style={styles.demoBadge} />

      <HeroBanner
        eyebrow="Cement · TMT · Waterproofing · More"
        title="Material for every stage of your build"
        subtitle="Browse the catalogue with clear prices, check availability and request a quotation — all from your phone."
        actionLabel="Explore products"
        onAction={() => router.push("/customer/catalogue")}
      />

      <SearchBar
        value={query}
        onChangeText={setQuery}
        onSubmit={submitSearch}
        placeholder="Search cement, TMT bar, sand…"
      />

      <View style={styles.quickRow}>
        <Button
          label="Explore products"
          onPress={() => router.push("/customer/catalogue")}
          style={styles.quickButton}
          accessibilityHint="Opens the product catalogue"
        />
        <Button
          label="Request quote"
          variant="secondary"
          onPress={() => router.push("/customer/request-quote")}
          style={styles.quickButton}
          accessibilityHint="Opens the quotation request form"
        />
        <Button
          label="WhatsApp"
          variant="outline"
          onPress={() => Linking.openURL(defaultWhatsAppUrl()).catch(() => undefined)}
          style={styles.quickButton}
          accessibilityHint="Opens WhatsApp chat with the shop"
        />
      </View>

      <Button
        label="Book an on-site visit"
        variant="secondary"
        onPress={() => router.push("/customer/visit-request")}
        accessibilityHint="Opens the form to ask our team to visit your site"
      />

      <SectionHeader
        title="Shop by category"
        actionLabel="See all"
        onAction={() => router.push("/customer/catalogue")}
      />
      {loading ? (
        <Skeleton height={40} style={styles.rowSkeleton} />
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tileRow}
        >
          {categories.map((category) => (
            <View key={category.slug} style={styles.categoryTile}>
              <CategoryTile
                label={category.name}
                onPress={() =>
                  router.push({
                    pathname: "/customer/catalogue",
                    params: { category: category.slug },
                  })
                }
              />
            </View>
          ))}
        </ScrollView>
      )}

      <SectionHeader
        title="Featured products"
        actionLabel="See all"
        onAction={() => router.push("/customer/catalogue")}
      />
      {error ? (
        <ErrorState message={error} onRetry={handleRetry} />
      ) : loading ? (
        <View style={styles.tileRow}>
          <Skeleton height={150} width={220} style={styles.rowSkeleton} />
          <Skeleton height={150} width={220} style={styles.rowSkeleton} />
        </View>
      ) : featured.length === 0 ? (
        <EmptyState
          title="Nothing featured right now"
          message="Check the full catalogue instead."
        />
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tileRow}
        >
          {featured.map((product) => (
            <View key={product.id} style={styles.productTile}>
              <ProductCard
                name={product.name}
                imageUri={CATEGORY_IMAGE_URI[product.categorySlug]}
                price={product.price}
                unitLabel={product.unit}
                status={product.availability}
                bulkAvailable={product.bulkAvailable}
                brand={brands.find((brand) => brand.id === product.brandId)?.name}
                onPress={() => router.push(`/customer/product/${product.id}`)}
              />
            </View>
          ))}
        </ScrollView>
      )}

      <SectionHeader
        title="Materials we stock"
        actionLabel="See all"
        onAction={() => router.push("/customer/catalogue")}
      />
      {loading ? (
        <Skeleton height={280} style={styles.rowSkeleton} />
      ) : (
        <Card style={styles.materialsCard}>
          {materialRows.map((row) => {
            const expanded = expandedMaterial === row.slug;
            return (
              <View key={row.slug} style={styles.materialGroup}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${row.name}, ${row.stocked.length} companies stocked`}
                  accessibilityState={{ expanded }}
                  accessibilityHint={
                    expanded ? "Collapses the brand list" : "Shows the brands we stock"
                  }
                  onPress={() => setExpandedMaterial(expanded ? null : row.slug)}
                  style={({ pressed }) => [styles.materialRow, pressed && styles.materialPressed]}
                >
                  <Text style={styles.materialName}>{row.name}</Text>
                  <Text style={styles.materialCount}>
                    {row.stocked.length === 1 ? "1 company" : `${row.stocked.length} companies`}
                  </Text>
                  <Text accessibilityElementsHidden style={styles.materialChevron}>
                    {expanded ? "▾" : "▸"}
                  </Text>
                </Pressable>
                {expanded ? (
                  row.stocked.length > 0 ? (
                    <View style={styles.brandWrap}>
                      {row.stocked.map((brand) => (
                        <View key={brand.id} style={styles.brandTile}>
                          <BrandTile
                            name={brand.name}
                            onPress={() =>
                              router.push({
                                pathname: "/customer/catalogue",
                                params: { category: row.slug, brand: brand.id },
                              })
                            }
                          />
                        </View>
                      ))}
                    </View>
                  ) : (
                    <Text style={styles.materialNote}>
                      Available directly from our yard — open the catalogue to see products.
                    </Text>
                  )
                ) : null}
              </View>
            );
          })}
        </Card>
      )}

      <Card tinted style={styles.availabilityCard}>
        <Text style={styles.cardTitle}>What availability means</Text>
        <Text style={styles.cardNote}>
          Stock moves through the yard all day — the status shown is indicative. Call us for exact
          quantities before you travel.
        </Text>
        <View style={styles.badgeList}>
          {HIGHLIGHT_ORDER.map((status) => (
            <View key={status} style={styles.badgeRow}>
              <StockStatusBadge status={status} />
              <Text style={styles.badgeNote}>{HIGHLIGHT_NOTES[status]}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.cardNote}>
          Bulk supply (Bulk Available) means large orders can be arranged — it is not a promise of
          quantity on the spot.
        </Text>
      </Card>

      <Card style={styles.photoCard}>
        <Text style={styles.cardTitle}>Our shop and sites</Text>
        <View style={styles.photoFrame}>
          <Image
            source={{ uri: SHOP_IMAGE_URI }}
            resizeMode="cover"
            style={styles.photoImage}
            accessibilityLabel="Placeholder photo of the shop and yard"
          />
        </View>
        <Text style={styles.cardNote}>
          Placeholder image for the demo — real photos of the yard, loading and site deliveries will
          replace it in the final build.
        </Text>
      </Card>

      <SectionHeader title="Information" />
      <Card style={styles.infoCard}>
        {CONTENT_NAV.map((entry) => (
          <Pressable
            key={entry.slug}
            accessibilityRole="button"
            accessibilityLabel={entry.label}
            accessibilityHint={`Opens the ${entry.label} page`}
            onPress={() => router.push(`/customer/content/${entry.slug}`)}
            style={({ pressed }) => [styles.infoRow, pressed && styles.infoRowPressed]}
          >
            <View style={styles.infoRowText}>
              <Text style={styles.infoRowLabel}>{entry.label}</Text>
              <Text style={styles.infoRowBlurb}>{entry.blurb}</Text>
            </View>
            <Text style={styles.infoRowArrow}>›</Text>
          </Pressable>
        ))}
      </Card>

      <Card style={styles.contactCard}>
        <Text style={styles.cardTitle}>Contact & hours</Text>
        <AccountActionRow actions={contactActions} onPress={handleContactPress} />
        <Text style={styles.hours}>Open: {BUSINESS_CONTACT.hours}</Text>
        <Text style={styles.cardNote}>
          WhatsApp replies follow the same hours. Delivery charges are confirmed for your location
          on request.
        </Text>
      </Card>

      <Text style={styles.footerNote}>
        Demo build · dummy data — prices, stock and inquiries shown here are illustrative.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  demoBadge: { alignSelf: "flex-start" },
  quickRow: { flexDirection: "row", gap: spacing.sm },
  quickButton: { flex: 1 },
  tileRow: { gap: spacing.md, paddingRight: spacing.lg },
  rowSkeleton: { borderRadius: radii.md },
  categoryTile: { width: 120 },
  productTile: { width: 230 },
  brandTile: { width: 140 },
  materialsCard: { gap: spacing.xs, paddingVertical: spacing.sm },
  materialGroup: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  materialRow: {
    minHeight: touchTargets.min,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
  },
  materialPressed: { backgroundColor: colors.light },
  materialName: {
    flex: 1,
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  materialCount: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
  },
  materialChevron: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.md,
    lineHeight: lineHeights.md,
    color: colors.textMuted,
  },
  brandWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.sm,
  },
  materialNote: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.sm,
  },
  availabilityCard: { gap: spacing.md },
  photoCard: { gap: spacing.sm },
  photoFrame: {
    height: 160,
    borderRadius: radii.lg,
    overflow: "hidden",
    backgroundColor: colors.surface,
  },
  photoImage: { width: "100%", height: "100%" },
  infoCard: { gap: spacing.xs, paddingVertical: spacing.sm },
  infoRow: {
    minHeight: touchTargets.min,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
  },
  infoRowPressed: { backgroundColor: colors.light },
  infoRowText: { flex: 1, gap: 2 },
  infoRowLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.text,
  },
  infoRowBlurb: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
  },
  infoRowArrow: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.xl,
    color: colors.accent,
  },
  contactCard: { gap: spacing.md },
  cardTitle: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
  },
  cardNote: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.textMuted,
  },
  badgeList: { gap: spacing.sm },
  badgeRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  badgeNote: {
    flex: 1,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.text,
  },
  hours: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.accent,
  },
  footerNote: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
    textAlign: "center",
  },
});
