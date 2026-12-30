import { useLocalSearchParams, useRouter } from "expo-router";
import { Linking, StyleSheet, Text, View } from "react-native";
import { useCallback, useEffect, useState } from "react";

import {
  AppHeader,
  Button,
  Card,
  ErrorState,
  PriceDisplay,
  Screen,
  Skeleton,
  StockStatusBadge,
} from "@/components/ui";
import { whatsappUrl } from "@/lib/contact";
import type { Product } from "@/lib/catalogue";
import { mockGetBrands, mockGetProduct } from "@/services/mock/api";
import { BUSINESS_CONTACT } from "@mjt/shared";
import { colors, fontFamilies, fontSizes, lineHeights, radii, spacing } from "@/theme/tokens";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/** Locale-independent "28 Dec 2026" (Hermes Intl support varies). */
function formatDate(iso: string): string {
  const date = new Date(iso);
  const month = MONTHS[date.getMonth()] ?? "";
  return `${date.getDate()} ${month} ${date.getFullYear()}`;
}

/**
 * Product detail (MVP_Scope #4/#5): gallery placeholder, description, specs,
 * one price per unit + GST note (D-31), availability + bulk flag + last
 * updated, and Request Quote / WhatsApp actions. Prices render only inside
 * the logged-in customer area (D-03 gate).
 */
export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [brandName, setBrandName] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    if (!id) return Promise.resolve();
    return Promise.all([mockGetProduct(id), mockGetBrands()]).then(
      ([found, brandList]) => {
        setProduct(found);
        setBrandName(brandList.find((brand) => brand.id === found.brandId)?.name);
        setError(null);
      },
      (loadError: unknown) => {
        setError(loadError instanceof Error ? loadError.message : "Could not load this product.");
      },
    );
  }, [id]);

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

  return (
    <Screen contentContainerStyle={styles.content}>
      <AppHeader title="Product details" onBack={() => router.back()} />

      {loading ? (
        <View style={styles.stack}>
          <Skeleton height={200} radius={radii.xl} />
          <Skeleton height={28} width="70%" />
          <Skeleton height={110} radius={radii.xl} />
          <Skeleton height={140} radius={radii.xl} />
        </View>
      ) : error || !product ? (
        <View style={styles.stack}>
          <ErrorState message={error ?? "Product not found."} onRetry={handleRetry} />
          <Button label="Go back" variant="outline" onPress={() => router.back()} />
        </View>
      ) : (
        <View style={styles.stack}>
          <View style={[styles.gallery, { backgroundColor: product.tileColor }]}>
            <View style={styles.galleryPill}>
              <Text style={styles.galleryPillText}>
                Demo photo placeholder — real photos coming soon
              </Text>
            </View>
          </View>

          <View style={styles.heading}>
            <Text accessibilityRole="header" style={styles.name}>
              {product.name}
            </Text>
            <Text style={styles.meta}>
              {[brandName, product.categorySlug].filter(Boolean).join(" · ")}
            </Text>
          </View>

          <Card tinted style={styles.priceCard}>
            <PriceDisplay amount={product.price} unitLabel={product.unit} showGstNote size="lg" />
            <StockStatusBadge
              status={product.availability}
              bulkAvailable={product.bulkAvailable}
              updatedAt={formatDate(product.lastUpdated)}
            />
            <Text style={styles.priceNote}>
              One price per unit — no MRP or discounts. Price last updated{" "}
              {formatDate(product.lastUpdated)}.
            </Text>
          </Card>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.bodyText}>{product.description}</Text>
          </View>

          {product.specs.length > 0 ? (
            <Card style={styles.section}>
              <Text style={styles.sectionTitle}>Specifications</Text>
              {product.specs.map((spec) => (
                <View key={spec.label} style={styles.specRow}>
                  <Text style={styles.specLabel}>{spec.label}</Text>
                  <Text style={styles.specValue}>{spec.value}</Text>
                </View>
              ))}
            </Card>
          ) : null}

          <View style={styles.actions}>
            <Button
              label="Request quote for this item"
              onPress={() => router.push("/customer/inquiries")}
              accessibilityHint="Opens My Inquiries where you can send a quotation request"
            />
            <Button
              label="Ask on WhatsApp"
              variant="outline"
              onPress={() =>
                Linking.openURL(
                  whatsappUrl(
                    BUSINESS_CONTACT.primaryWhatsApp,
                    `Hello, I am interested in ${product.name} — ₹${product.price} per ${product.unit}. Is it available?`,
                  ),
                ).catch(() => undefined)
              }
              accessibilityHint="Opens a WhatsApp chat with this product prefilled"
            />
          </View>

          <Text style={styles.footnote}>
            Stock moves through the yard daily — call {BUSINESS_CONTACT.phones[0]} to confirm before
            travelling. Delivery charges are confirmed for your location on request.
          </Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  stack: { gap: spacing.lg },
  gallery: {
    height: 200,
    borderRadius: radii.xl,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  galleryPill: {
    backgroundColor: colors.surface,
    borderRadius: radii.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  galleryPillText: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.text,
    textAlign: "center",
  },
  heading: { gap: spacing.xs },
  name: {
    fontFamily: fontFamilies.headingBold,
    fontSize: fontSizes.xxl,
    lineHeight: lineHeights.xxl,
    color: colors.text,
  },
  meta: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.textMuted,
    textTransform: "capitalize",
  },
  priceCard: { gap: spacing.sm },
  priceNote: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
  },
  section: { gap: spacing.sm },
  sectionTitle: {
    fontFamily: fontFamilies.headingSemiBold,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: colors.text,
  },
  bodyText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  specRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  specLabel: {
    flex: 1,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.textMuted,
  },
  specValue: {
    flex: 1,
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.text,
    textAlign: "right",
  },
  actions: { gap: spacing.md },
  footnote: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
    textAlign: "center",
  },
});
