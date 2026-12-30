import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import {
  AppHeader,
  Badge,
  BottomSheet,
  Button,
  Card,
  FormField,
  QuantityUnitInput,
  Screen,
  Skeleton,
  TextArea,
} from "@/components/ui";
import type { Product } from "@/lib/catalogue";
import type { Inquiry } from "@/lib/inquiries";
import { mockGetProducts, mockSubmitInquiry } from "@/services/mock/api";
import { textStyles } from "@/theme/textStyles";
import {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  spacing,
  touchTargets,
} from "@/theme/tokens";
import { PRODUCT_UNIT_LABELS, type ProductUnit } from "@mjt/shared";

type DraftItem = {
  key: string;
  productId: string;
  quantity: string;
  unit: ProductUnit;
};

/**
 * Request Quote (MVP_Scope #6): one or more products with quantity + unit
 * and a delivery location, submitted to mock services (D-22) → confirmation
 * with the customer-visible reference. Staff-side handling arrives in Phase 5.
 */
export default function RequestQuoteScreen() {
  const router = useRouter();
  const { productId } = useLocalSearchParams<{ productId?: string }>();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [items, setItems] = useState<DraftItem[]>([]);
  const [location, setLocation] = useState("");
  const [itemError, setItemError] = useState<string | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<Inquiry | null>(null);

  const load = useCallback(
    () =>
      mockGetProducts().then((productList) => {
        setProducts(productList);
        setLoadError(null);
        // Seed one row when the request started from a product detail screen.
        setItems((current) => {
          if (current.length > 0 || !productId) return current;
          const seeded = productList.find((candidate) => candidate.id === productId);
          if (!seeded) return current;
          return [{ key: "seed", productId: seeded.id, quantity: "", unit: seeded.unit }];
        });
      }),
    [productId],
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

  function productName(id: string): string {
    return products.find((product) => product.id === id)?.name ?? "Selected product";
  }

  function updateItem(key: string, patch: Partial<DraftItem>) {
    setItems((current) => current.map((item) => (item.key === key ? { ...item, ...patch } : item)));
  }

  function removeItem(key: string) {
    setItems((current) => current.filter((item) => item.key !== key));
  }

  function addItem(productIdToAdd: string) {
    const product = products.find((candidate) => candidate.id === productIdToAdd);
    if (!product) return;
    setItems((current) => [
      ...current,
      {
        key: `${productIdToAdd}-${current.length}`,
        productId: product.id,
        quantity: "",
        unit: product.unit,
      },
    ]);
    setPickerOpen(false);
    setItemError(null);
  }

  async function handleSubmit() {
    let valid = true;
    if (items.length === 0) {
      setItemError("Add at least one product to your request.");
      valid = false;
    } else if (items.some((item) => !(Number(item.quantity) > 0))) {
      setItemError("Every product needs a quantity greater than zero.");
      valid = false;
    } else {
      setItemError(null);
    }
    if (location.trim().length < 5) {
      setLocationError("Tell us where the material has to be delivered.");
      valid = false;
    } else {
      setLocationError(null);
    }
    setFormError(null);
    if (!valid) return;

    setSubmitting(true);
    try {
      const inquiry = await mockSubmitInquiry({
        items: items.map((item) => ({
          productId: item.productId,
          productName: productName(item.productId),
          quantity: Number(item.quantity),
          unit: item.unit,
        })),
        deliveryLocation: location,
      });
      setSubmitted(inquiry);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not send your request.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSubmitted(null);
    setItems([]);
    setLocation("");
    setItemError(null);
    setLocationError(null);
    setFormError(null);
  }

  const availableProducts = products.filter(
    (product) => !items.some((item) => item.productId === product.id),
  );

  if (submitted) {
    return (
      <Screen contentContainerStyle={styles.content}>
        <AppHeader title="Request quote" onBack={() => router.back()} />
        <Card tinted style={styles.confirmCard}>
          <Badge label="Request sent" tone="success" />
          <Text style={styles.confirmRef}>{submitted.reference}</Text>
          <Text style={styles.bodyText}>
            We have your request for {submitted.items.length} product
            {submitted.items.length === 1 ? "" : "s"} at {submitted.deliveryLocation}.
          </Text>
          <Text style={styles.mutedText}>
            Our team will contact you on your registered number. If you receive a quotation, it is
            valid for 7 days from issue and GST is shown separately.
          </Text>
        </Card>
        <Button
          label="View my inquiries"
          onPress={() => router.replace("/customer/inquiries")}
          accessibilityHint="Opens the My Inquiries list"
        />
        <Button label="Send another request" variant="outline" onPress={resetForm} />
      </Screen>
    );
  }

  return (
    <Screen contentContainerStyle={styles.content}>
      <AppHeader title="Request quote" onBack={() => router.back()} />
      <Text style={[textStyles.body, styles.lead]}>
        Tell us what you need and where it has to be delivered — we reply with a quotation on
        WhatsApp or a call.
      </Text>

      {loading ? (
        <View style={styles.stack}>
          <Skeleton height={96} />
          <Skeleton height={96} />
          <Skeleton height={140} />
        </View>
      ) : loadError ? (
        <View style={styles.stack}>
          <Text style={styles.errorText}>{loadError}</Text>
          <Button label="Try again" variant="outline" onPress={handleRetry} />
        </View>
      ) : (
        <View style={styles.stack}>
          {items.map((item) => (
            <Card key={item.key} style={styles.itemCard}>
              <View style={styles.itemHead}>
                <Text numberOfLines={2} style={styles.itemName}>
                  {productName(item.productId)}
                </Text>
                {items.length > 1 ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remove ${productName(item.productId)}`}
                    onPress={() => removeItem(item.key)}
                    style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
                  >
                    <Text style={styles.removeText}>Remove</Text>
                  </Pressable>
                ) : null}
              </View>
              <QuantityUnitInput
                quantity={item.quantity}
                onQuantityChange={(value) => updateItem(item.key, { quantity: value })}
                unit={item.unit}
                onUnitChange={(unit) => updateItem(item.key, { unit })}
                invalid={Boolean(itemError)}
              />
            </Card>
          ))}

          {itemError ? (
            <Text
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              style={styles.errorText}
            >
              {itemError}
            </Text>
          ) : null}

          <Button
            label="Add another product"
            variant="outline"
            onPress={() => setPickerOpen(true)}
            disabled={availableProducts.length === 0}
          />

          <FormField
            label="Delivery location / site address"
            error={locationError ?? undefined}
            required
            hint="Area or full site address helps us confirm delivery charges"
          >
            <TextArea
              value={location}
              onChangeText={setLocation}
              placeholder="e.g. 24, Shanti Nagar, Indore"
              editable={!submitting}
              invalid={Boolean(locationError)}
              numberOfLines={3}
            />
          </FormField>

          {formError ? (
            <Text
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              style={styles.errorText}
            >
              {formError}
            </Text>
          ) : null}

          <Button
            label="Send request"
            onPress={handleSubmit}
            loading={submitting}
            accessibilityHint="Sends your quotation request and shows the confirmation"
          />
          <Text style={styles.mutedText}>
            Demo build — requests stay on this device and are not sent anywhere yet.
          </Text>
        </View>
      )}

      <BottomSheet visible={pickerOpen} onClose={() => setPickerOpen(false)} title="Add a product">
        <View style={styles.pickerList}>
          {availableProducts.map((product) => (
            <Pressable
              key={product.id}
              accessibilityRole="button"
              accessibilityLabel={`Add ${product.name}`}
              onPress={() => addItem(product.id)}
              style={({ pressed }) => [styles.pickerRow, pressed && styles.pressed]}
            >
              <Text style={styles.pickerName}>{product.name}</Text>
              <Text style={styles.pickerUnit}>{PRODUCT_UNIT_LABELS[product.unit]}</Text>
            </Pressable>
          ))}
          {availableProducts.length === 0 ? (
            <Text style={styles.mutedText}>Every product is already in your request.</Text>
          ) : null}
        </View>
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  stack: { gap: spacing.md },
  lead: { color: colors.textMuted },
  itemCard: { gap: spacing.md },
  itemHead: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  itemName: { flex: 1, ...textStyles.bodySemibold },
  remove: {
    minHeight: touchTargets.compact,
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
  },
  removeText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.errorText,
  },
  pressed: { opacity: 0.7 },
  errorText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: colors.errorText,
  },
  mutedText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
    textAlign: "center",
  },
  bodyText: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  confirmCard: { gap: spacing.md, alignItems: "flex-start" },
  confirmRef: {
    fontFamily: fontFamilies.headingBold,
    fontSize: fontSizes.xl,
    lineHeight: lineHeights.xl,
    color: colors.primary,
  },
  pickerList: { gap: spacing.xs, paddingBottom: spacing.lg },
  pickerRow: {
    minHeight: touchTargets.min,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  pickerName: { flex: 1, ...textStyles.bodyMedium },
  pickerUnit: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
  },
});
