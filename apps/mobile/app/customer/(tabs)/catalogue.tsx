import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import {
  Badge,
  DataList,
  FilterChip,
  PageHeader,
  ProductCard,
  Screen,
  SearchBar,
} from "@/components/ui";
import type { Brand, Category, Product } from "@/lib/catalogue";
import { brandsForCategory, filterCatalogue, materialTypesForCategory } from "@/lib/catalogue";
import { CATEGORY_IMAGE_URI } from "@/lib/images";
import { mockGetBrands, mockGetCategories, mockGetProducts } from "@/services/mock/api";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";

type SortKey = "name" | "price-asc" | "price-desc";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "name", label: "Name A–Z" },
  { key: "price-asc", label: "Price: low first" },
  { key: "price-desc", label: "Price: high first" },
];

/**
 * Catalogue (MVP_Scope #3): search plus the progressive drill-down the owner
 * asked for — pick a category, then the companies that stock it, then that
 * company's material types (Cement → Shakti Cement → OPC 53). Sort and a
 * two-column product grid with price + availability complete the screen;
 * reachable only while signed in (gate in `app/customer/_layout.tsx`, D-03).
 *
 * Query/category/brand/materialType live in the URL params (updated with
 * router.setParams) so links from Home land with filters pre-applied and
 * stay shareable.
 */
export default function CatalogueScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    query?: string;
    category?: string;
    brand?: string;
    materialType?: string;
  }>();

  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("name");

  const fetchCatalogue = useCallback(
    () => Promise.all([mockGetProducts(), mockGetBrands(), mockGetCategories()]),
    [],
  );

  useEffect(() => {
    let cancelled = false;
    fetchCatalogue()
      .then(([productList, brandList, categoryList]) => {
        if (cancelled) return;
        setProducts(productList);
        setBrands(brandList);
        setCategories(categoryList);
        setError(null);
      })
      .catch((loadError: unknown) => {
        if (cancelled) return;
        setError(loadError instanceof Error ? loadError.message : "Could not load the catalogue.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchCatalogue]);

  // Retries run from event handlers, where a direct setState() is fine.
  const handleRetry = useCallback(() => {
    setLoading(true);
    fetchCatalogue()
      .then(([productList, brandList, categoryList]) => {
        setProducts(productList);
        setBrands(brandList);
        setCategories(categoryList);
        setError(null);
      })
      .catch((loadError: unknown) => {
        setError(loadError instanceof Error ? loadError.message : "Could not load the catalogue.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [fetchCatalogue]);

  const query = (params.query ?? "").trim().toLowerCase();
  const activeCategory = params.category || null;
  const activeBrand = params.brand || null;
  const activeMaterialType = params.materialType || null;

  // Progressive drill-down: companies stocking the chosen category, then
  // the material types that company offers inside it.
  const categoryBrands = useMemo(
    () => brandsForCategory(products, brands, activeCategory),
    [products, brands, activeCategory],
  );
  const materialTypes = useMemo(
    () => materialTypesForCategory(products, activeCategory, activeBrand),
    [products, activeCategory, activeBrand],
  );

  // The company row appears once a category is chosen; the type row waits
  // for a company — unless the category has no branded products at all.
  const showBrandRow = Boolean(activeCategory) || Boolean(activeBrand);
  const showTypeRow =
    Boolean(activeCategory) && (Boolean(activeBrand) || categoryBrands.length === 0);

  const filtered = useMemo(() => {
    const matches = filterCatalogue(products, {
      query,
      categorySlug: activeCategory,
      brandId: activeBrand,
      materialType: activeMaterialType,
      brands,
    });

    const sorted = [...matches];
    if (sortKey === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sortKey === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [products, brands, query, activeCategory, activeBrand, activeMaterialType, sortKey]);

  // Two products per row for a grid inside DataList's single-column layout.
  const rows = useMemo(() => {
    const chunks: Product[][] = [];
    for (let index = 0; index < filtered.length; index += 2) {
      chunks.push(filtered.slice(index, index + 2));
    }
    return chunks;
  }, [filtered]);

  const hasActiveFilters = Boolean(query || activeCategory || activeBrand || activeMaterialType);

  function clearFilters() {
    router.setParams({ query: "", category: "", brand: "", materialType: "" });
  }

  return (
    <Screen contentContainerStyle={styles.content}>
      <PageHeader
        title="Catalogue"
        subtitle={
          loading
            ? "Loading products…"
            : `${filtered.length} product${filtered.length === 1 ? "" : "s"}${
                hasActiveFilters ? " match your filters" : ""
              }`
        }
      />

      <Badge
        label="Demo catalogue — dummy products and prices"
        tone="info"
        style={styles.demoBadge}
      />

      <SearchBar
        value={params.query ?? ""}
        onChangeText={(value) => router.setParams({ query: value })}
        onClear={() => router.setParams({ query: "" })}
        placeholder="Search cement, TMT bar, sand…"
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        <FilterChip
          label="All categories"
          selected={activeCategory === null}
          onPress={() => router.setParams({ category: "", brand: "", materialType: "" })}
        />
        {categories.map((category) => (
          <FilterChip
            key={category.slug}
            label={category.name}
            selected={activeCategory === category.slug}
            onPress={() =>
              router.setParams({
                category: category.slug,
                brand: "",
                materialType: "",
              })
            }
          />
        ))}
      </ScrollView>

      {showBrandRow ? (
        <View style={styles.filterGroup}>
          <Text style={styles.filterCaption}>Company</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            <FilterChip
              label="All companies"
              selected={activeBrand === null}
              onPress={() => router.setParams({ brand: "", materialType: "" })}
            />
            {categoryBrands.map((brand) => (
              <FilterChip
                key={brand.id}
                label={brand.name}
                selected={activeBrand === brand.id}
                onPress={() => router.setParams({ brand: brand.id, materialType: "" })}
              />
            ))}
          </ScrollView>
        </View>
      ) : null}

      {showTypeRow ? (
        <View style={styles.filterGroup}>
          <Text style={styles.filterCaption}>Type</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            <FilterChip
              label="All types"
              selected={activeMaterialType === null}
              onPress={() => router.setParams({ materialType: "" })}
            />
            {materialTypes.map((type) => (
              <FilterChip
                key={type}
                label={type}
                selected={activeMaterialType === type}
                onPress={() => router.setParams({ materialType: type })}
              />
            ))}
          </ScrollView>
        </View>
      ) : null}

      <DataList
        items={rows}
        keyExtractor={(row) => row[0]?.id ?? "empty-row"}
        loading={loading}
        error={error}
        onRetry={handleRetry}
        emptyTitle={hasActiveFilters ? "No products match" : "Catalogue is empty"}
        emptyMessage={
          hasActiveFilters
            ? "Try a different search term, or clear the filters to see everything."
            : "Products will appear here once they are added."
        }
        emptyAction={
          hasActiveFilters ? { label: "Clear filters", onPress: clearFilters } : undefined
        }
        sortOptions={SORT_OPTIONS.map((option) => ({ key: option.key, label: option.label }))}
        activeSortKey={sortKey}
        onSortChange={(key) => setSortKey(key as SortKey)}
        renderItem={(row) => (
          <View style={styles.gridRow}>
            {row.map((product) => (
              <View key={product.id} style={styles.gridCell}>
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
          </View>
        )}
      />

      <Text style={styles.gstNote}>
        All prices are per unit and exclusive of GST, which is added as applicable.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  demoBadge: { alignSelf: "flex-start" },
  filterGroup: { gap: spacing.xs },
  filterCaption: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
  },
  chipRow: { gap: spacing.sm, paddingRight: spacing.lg },
  gridRow: { flexDirection: "row", gap: spacing.md },
  gridCell: { flex: 1 },
  gstNote: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
    color: colors.textMuted,
    textAlign: "center",
  },
});
