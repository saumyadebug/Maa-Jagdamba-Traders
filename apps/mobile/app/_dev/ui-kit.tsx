/**
 * Development-only UI Kit showcase (Phase 2, subphase 2.8).
 *
 * One scrollable page previewing every kit component and state for visual
 * approval. This route is never linked from production navigation — the only
 * entry is the hidden 5-tap gesture on the home screen's MJT mark.
 */
import { useState, type ComponentProps, type ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

import {
  AccountActionRow,
  AppHeader,
  Badge,
  BottomSheet,
  BrandTile,
  Button,
  Card,
  CategoryTile,
  ConfirmDialog,
  Divider,
  DocumentActions,
  EmptyState,
  ErrorState,
  FaqItem,
  FilterChip,
  FormField,
  GalleryGrid,
  HeroBanner,
  IconButton,
  InquiryCard,
  Input,
  LoadMoreFooter,
  PasswordInput,
  PriceDisplay,
  ProductCard,
  QuantityUnitInput,
  QuotationStatusBadge,
  Screen,
  SearchBar,
  SectionHeader,
  Select,
  Skeleton,
  StockStatusBadge,
  TabBar,
  TextArea,
  TestimonialCard,
  ToastProvider,
  useToast,
  type AccountAction,
  type SelectOption,
  type TabBarItem,
} from "@/components/ui";
import { textStyles } from "@/theme/textStyles";
import {
  borderWidths,
  colors,
  radii,
  shadows,
  spacing,
  touchTargets,
  type ColorToken,
  type SpacingToken,
} from "@/theme/tokens";
import type { ProductUnit } from "@mjt/shared";

const noop = () => undefined;

const COLOR_NAMES = Object.keys(colors) as ColorToken[];
const SPACING_NAMES = Object.keys(spacing) as SpacingToken[];
const RADIUS_NAMES = Object.keys(radii) as (keyof typeof radii)[];
const SHADOW_NAMES = ["sm", "md", "lg"] as const;

const TYPE_SAMPLES: { name: string; style: ComponentProps<typeof Text>["style"] }[] = [
  { name: "h1", style: textStyles.h1 },
  { name: "h2", style: textStyles.h2 },
  { name: "h3", style: textStyles.h3 },
  { name: "h4", style: textStyles.h4 },
  { name: "body", style: textStyles.body },
  { name: "bodyMedium", style: textStyles.bodyMedium },
  { name: "bodySemibold", style: textStyles.bodySemibold },
  { name: "label", style: textStyles.label },
  { name: "caption", style: textStyles.caption },
  { name: "price", style: textStyles.price },
];

const CONTACT_ACTIONS: AccountAction[] = [
  { key: "call", label: "Call", value: "+91 98765 43210", kind: "call" },
  { key: "whatsapp", label: "WhatsApp", value: "+91 98765 43210", kind: "whatsapp" },
  { key: "email", label: "Email", value: "sales@maajagdamba.in", kind: "email" },
];

const CATEGORY_OPTIONS: SelectOption[] = [
  { label: "Cement", value: "cement" },
  { label: "Steel", value: "steel" },
  { label: "Paint", value: "paint" },
  { label: "Hardware", value: "hardware" },
];

const SHEET_ITEMS = ["Newest first", "Price: low to high", "In stock only"];

const TABS: TabBarItem[] = [
  { key: "home", label: "Home" },
  { key: "catalogue", label: "Catalogue" },
  { key: "inquiries", label: "Inquiries" },
];

const GALLERY_IMAGES = [
  { uri: "https://placehold.co/300x300/F8FAFC/0F172A?text=MJT+1", alt: "Cement bags" },
  { uri: "https://placehold.co/300x300/F8FAFC/0F172A?text=MJT+2", alt: "Steel rods" },
  { uri: "https://placehold.co/300x300/F8FAFC/0F172A?text=MJT+3", alt: "Paint buckets" },
  { uri: "https://placehold.co/300x300/F8FAFC/0F172A?text=MJT+4", alt: "Hardware tools" },
];

const DOCUMENTS = [
  { id: "doc-quotation", name: "Quotation QT-1042.pdf" },
  { id: "doc-catalogue", name: "Catalogue-2026.pdf" },
];

function GroupLabel({ children }: { children: ReactNode }) {
  return <Text style={textStyles.label}>{children}</Text>;
}

function Note({ children }: { children: ReactNode }) {
  return <Text style={textStyles.caption}>{children}</Text>;
}

export default function UiKitScreen() {
  return (
    <ToastProvider>
      <UiKitShowcase />
    </ToastProvider>
  );
}

function UiKitShowcase() {
  const router = useRouter();
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("cement");
  const [quantity, setQuantity] = useState("25");
  const [unit, setUnit] = useState<ProductUnit>("bag");
  const [activeTab, setActiveTab] = useState("home");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <View style={styles.root}>
      <AppHeader title="UI Kit Showcase" subtitle="Development preview · Phase 2" />
      <Screen edges={["bottom"]}>
        <View style={styles.intro}>
          <Text style={textStyles.caption}>
            Every kit component and state, live — never linked from production navigation.
          </Text>
          <View style={styles.row}>
            <Button
              label="Management kit →"
              variant="ghost"
              fullWidth={false}
              onPress={() => router.push("/_dev/ui-kit-management")}
            />
          </View>
        </View>

        {/* ---------------------------------------------------------------- */}

        <SectionHeader title="Foundations" />

        <View style={styles.section}>
          <View style={styles.group}>
            <GroupLabel>Colour tokens</GroupLabel>
            <View style={styles.swatchGrid}>
              {COLOR_NAMES.map((name) => (
                <View key={name} style={styles.swatchCell}>
                  <View style={[styles.swatch, { backgroundColor: colors[name] }]} />
                  <Text numberOfLines={2} style={[textStyles.caption, styles.swatchCaption]}>
                    {name}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>Type scale</GroupLabel>
            {TYPE_SAMPLES.map((sample) => (
              <View key={sample.name} style={styles.typeRow}>
                <Text style={sample.style}>The quick brown fox — ₹380</Text>
                <Note>{sample.name}</Note>
              </View>
            ))}
          </View>

          <View style={styles.group}>
            <GroupLabel>Spacing scale</GroupLabel>
            {SPACING_NAMES.map((name) => (
              <View key={name} style={styles.spacingRow}>
                <View style={[styles.spacingBar, { width: spacing[name] }]} />
                <Note>{`${name} · ${spacing[name]}`}</Note>
              </View>
            ))}
          </View>

          <View style={styles.group}>
            <GroupLabel>Radii</GroupLabel>
            <View style={styles.radiusGrid}>
              {RADIUS_NAMES.map((name) => (
                <View key={name} style={styles.radiusCell}>
                  <View style={[styles.radiusBox, { borderRadius: radii[name] }]} />
                  <Note>{name}</Note>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>Shadows</GroupLabel>
            <View style={styles.row}>
              {SHADOW_NAMES.map((name) => (
                <View key={name} style={[styles.shadowCard, shadows[name]]}>
                  <Text style={textStyles.bodySemibold}>{`shadows.${name}`}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>Touch targets</GroupLabel>
            <View style={styles.targetRow}>
              <View style={styles.targetCell}>
                <View
                  style={[
                    styles.targetBox,
                    { width: touchTargets.compact, height: touchTargets.compact },
                  ]}
                >
                  <Text style={textStyles.label}>44</Text>
                </View>
                <Note>compact · 44dp</Note>
              </View>
              <View style={styles.targetCell}>
                <View
                  style={[styles.targetBox, { width: touchTargets.min, height: touchTargets.min }]}
                >
                  <Text style={textStyles.label}>48</Text>
                </View>
                <Note>minimum · 48dp</Note>
              </View>
            </View>
            <Note>WCAG 2.5.8 — every tappable control meets at least 44dp.</Note>
          </View>

          <View style={styles.group}>
            <GroupLabel>Card</GroupLabel>
            <Card>
              <Text style={textStyles.body}>Default card — white, bordered, shadowed.</Text>
            </Card>
            <Card tinted>
              <Text style={textStyles.body}>Tinted card — slate surface.</Text>
            </Card>
            <Card flush>
              <View style={styles.flushDemo}>
                <Text style={textStyles.body}>Flush card — content owns its padding.</Text>
              </View>
            </Card>
          </View>
        </View>

        {/* ---------------------------------------------------------------- */}

        <SectionHeader title="Actions" />

        <View style={styles.section}>
          <View style={styles.group}>
            <GroupLabel>Button — full width (default)</GroupLabel>
            <Button label="Primary action" onPress={noop} />
          </View>

          <View style={styles.group}>
            <GroupLabel>Button — variants</GroupLabel>
            <View style={styles.row}>
              <Button label="Primary" variant="primary" fullWidth={false} onPress={noop} />
              <Button label="Secondary" variant="secondary" fullWidth={false} onPress={noop} />
              <Button label="Outline" variant="outline" fullWidth={false} onPress={noop} />
              <Button label="Ghost" variant="ghost" fullWidth={false} onPress={noop} />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>Button — states</GroupLabel>
            <View style={styles.row}>
              <Button label="Disabled" disabled fullWidth={false} onPress={noop} />
              <Button label="Loading" loading fullWidth={false} onPress={noop} />
              <Button
                label="Add item"
                variant="outline"
                fullWidth={false}
                leading={<Text style={textStyles.bodySemibold}>＋</Text>}
                onPress={noop}
              />
              <Button label="Non-full width" variant="secondary" fullWidth={false} onPress={noop} />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>IconButton — shapes × tones</GroupLabel>
            <View style={styles.row}>
              <IconButton accessibilityLabel="Circle default" onPress={noop}>
                <Text style={textStyles.bodySemibold}>★</Text>
              </IconButton>
              <IconButton accessibilityLabel="Circle inverse" tone="inverse" onPress={noop}>
                <Text style={textStyles.bodySemibold}>＋</Text>
              </IconButton>
              <IconButton accessibilityLabel="Circle danger" tone="danger" onPress={noop}>
                <Text style={[textStyles.bodySemibold, styles.glyphDanger]}>✕</Text>
              </IconButton>
              <IconButton accessibilityLabel="Square default" shape="square" onPress={noop}>
                <Text style={textStyles.bodySemibold}>★</Text>
              </IconButton>
              <IconButton
                accessibilityLabel="Square inverse"
                shape="square"
                tone="inverse"
                onPress={noop}
              >
                <Text style={textStyles.bodySemibold}>＋</Text>
              </IconButton>
              <IconButton
                accessibilityLabel="Square danger"
                shape="square"
                tone="danger"
                onPress={noop}
              >
                <Text style={[textStyles.bodySemibold, styles.glyphDanger]}>✕</Text>
              </IconButton>
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>FilterChip</GroupLabel>
            <View style={styles.row}>
              <FilterChip label="Cement" selected onPress={noop} />
              <FilterChip label="Steel" onPress={noop} />
              <FilterChip label="Paint" onPress={noop} />
            </View>
          </View>
        </View>

        {/* ---------------------------------------------------------------- */}

        <SectionHeader title="Inputs" />

        <View style={styles.section}>
          <View style={styles.group}>
            <GroupLabel>FormField — default</GroupLabel>
            <FormField label="Company name" required>
              <Input placeholder="e.g. Shivam Traders" />
            </FormField>
          </View>

          <View style={styles.group}>
            <GroupLabel>FormField — invalid</GroupLabel>
            <FormField label="Phone" error="Enter a valid 10-digit phone number">
              <Input defaultValue="98765" invalid accessibilityLabel="Phone" />
            </FormField>
          </View>

          <View style={styles.group}>
            <GroupLabel>FormField — hint</GroupLabel>
            <FormField label="GSTIN (optional)" hint="15-digit format, e.g. 27ABCDE1234F1Z5">
              <Input placeholder="27ABCDE1234F1Z5" />
            </FormField>
          </View>

          <View style={styles.group}>
            <GroupLabel>PasswordInput</GroupLabel>
            <FormField label="Password" required>
              <PasswordInput placeholder="Enter your password" />
            </FormField>
          </View>

          <View style={styles.group}>
            <GroupLabel>TextArea</GroupLabel>
            <FormField label="Requirements" hint="Tell us quantities and delivery dates.">
              <TextArea placeholder="50 bags cement, deliver by Friday…" />
            </FormField>
          </View>

          <View style={styles.group}>
            <GroupLabel>Select</GroupLabel>
            <FormField label="Category">
              <Select
                label="Category"
                options={CATEGORY_OPTIONS}
                value={category}
                onChange={setCategory}
              />
            </FormField>
          </View>

          <View style={styles.group}>
            <GroupLabel>QuantityUnitInput</GroupLabel>
            <FormField label="Order quantity">
              <QuantityUnitInput
                quantity={quantity}
                onQuantityChange={setQuantity}
                unit={unit}
                onUnitChange={setUnit}
              />
            </FormField>
          </View>

          <View style={styles.group}>
            <GroupLabel>SearchBar</GroupLabel>
            <SearchBar value={query} onChangeText={setQuery} />
            {query.length > 0 ? <Note>{`Query: ${query}`}</Note> : null}
          </View>
        </View>

        {/* ---------------------------------------------------------------- */}

        <SectionHeader title="Feedback" />

        <View style={styles.section}>
          <View style={styles.group}>
            <GroupLabel>Toast</GroupLabel>
            <View style={styles.row}>
              <Button
                label="Show success"
                variant="secondary"
                fullWidth={false}
                onPress={() => toast.show("Saved", "success")}
              />
              <Button
                label="Show error"
                variant="outline"
                fullWidth={false}
                onPress={() => toast.show("Something failed", "error")}
              />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>BottomSheet</GroupLabel>
            <View style={styles.row}>
              <Button
                label="Open bottom sheet"
                variant="outline"
                fullWidth={false}
                onPress={() => setSheetOpen(true)}
              />
            </View>
            <BottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)} title="Sort by">
              {SHEET_ITEMS.map((item) => (
                <Text key={item} style={textStyles.body}>
                  {item}
                </Text>
              ))}
            </BottomSheet>
          </View>

          <View style={styles.group}>
            <GroupLabel>ConfirmDialog — destructive</GroupLabel>
            <View style={styles.row}>
              <Button
                label="Delete something"
                variant="outline"
                fullWidth={false}
                onPress={() => setConfirmOpen(true)}
              />
            </View>
            <ConfirmDialog
              visible={confirmOpen}
              destructive
              title="Delete this inquiry?"
              message="The inquiry and its quotation history will be removed. This cannot be undone."
              confirmLabel="Delete"
              onConfirm={() => setConfirmOpen(false)}
              onCancel={() => setConfirmOpen(false)}
            />
          </View>

          <View style={styles.group}>
            <GroupLabel>Skeleton</GroupLabel>
            <View style={styles.panel}>
              <Skeleton width="90%" />
              <Skeleton width="70%" />
              <Skeleton width="45%" />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>EmptyState</GroupLabel>
            <EmptyState
              title="No saved products yet"
              message="Tap the heart on any product to save it here."
              actionLabel="Browse catalogue"
              onAction={noop}
            />
          </View>

          <View style={styles.group}>
            <GroupLabel>ErrorState</GroupLabel>
            <ErrorState onRetry={noop} />
          </View>

          <View style={styles.group}>
            <GroupLabel>Badge — tones</GroupLabel>
            <View style={styles.row}>
              <Badge label="Neutral" tone="neutral" />
              <Badge label="Success" tone="success" />
              <Badge label="Warning" tone="warning" />
              <Badge label="Error" tone="error" />
              <Badge label="Info" tone="info" />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>Divider — spaced</GroupLabel>
            <Note>Above the divider</Note>
            <Divider spaced />
            <Note>Below the divider</Note>
          </View>

          <View style={styles.group}>
            <GroupLabel>TabBar</GroupLabel>
            <View style={styles.tabShell}>
              <TabBar tabs={TABS} activeKey={activeTab} onTabPress={setActiveTab} />
            </View>
          </View>
        </View>

        {/* ---------------------------------------------------------------- */}

        <SectionHeader title="Catalogue" />

        <View style={styles.section}>
          <View style={styles.group}>
            <GroupLabel>HeroBanner</GroupLabel>
            <HeroBanner
              eyebrow="Maa Jagdamba Traders"
              title="25+ years of trusted supply"
              subtitle="Cement, steel, paint and hardware — delivered on schedule."
              actionLabel="Browse catalogue"
              onAction={noop}
            />
          </View>

          <View style={styles.group}>
            <GroupLabel>ProductCard</GroupLabel>
            <View style={styles.row}>
              <View style={styles.cardCell}>
                <ProductCard
                  name="Ultratech Cement 50kg"
                  brand="Ultratech"
                  price={380}
                  unitLabel="bag"
                  status="AVAILABLE"
                  bulkAvailable
                  onPress={noop}
                />
              </View>
              <View style={styles.cardCell}>
                <ProductCard
                  name="Tata TMT Bar 12mm"
                  brand="Tata Steel"
                  price={560}
                  unitLabel="piece"
                  status="OUT_OF_STOCK"
                  onPress={noop}
                />
              </View>
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>PriceDisplay</GroupLabel>
            <View style={styles.priceGrid}>
              <View style={styles.priceCell}>
                <PriceDisplay amount={380} unitLabel="bag" size="md" />
                <Note>md · GST note</Note>
              </View>
              <View style={styles.priceCell}>
                <PriceDisplay amount={380} unitLabel="bag" size="md" showGstNote={false} />
                <Note>md · no GST note</Note>
              </View>
              <View style={styles.priceCell}>
                <PriceDisplay amount={380.5} unitLabel="bag" size="lg" />
                <Note>lg · GST note</Note>
              </View>
              <View style={styles.priceCell}>
                <PriceDisplay amount={380.5} unitLabel="bag" size="lg" showGstNote={false} />
                <Note>lg · no GST note</Note>
              </View>
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>StockStatusBadge</GroupLabel>
            <View style={styles.row}>
              <StockStatusBadge status="AVAILABLE" />
              <StockStatusBadge status="LIMITED_STOCK" />
              <StockStatusBadge status="OUT_OF_STOCK" />
              <StockStatusBadge status="COMING_SOON" />
              <StockStatusBadge status="AVAILABLE" bulkAvailable />
              <StockStatusBadge status="LIMITED_STOCK" updatedAt="2026-12-20" />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>QuotationStatusBadge</GroupLabel>
            <View style={styles.row}>
              <QuotationStatusBadge status="NEW" />
              <QuotationStatusBadge status="QUOTATION_SENT" />
              <QuotationStatusBadge status="COMPLETED" />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>CategoryTile</GroupLabel>
            <View style={styles.row}>
              <CategoryTile label="Steel" onPress={noop} />
              <CategoryTile label="Cement" selected onPress={noop} />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>BrandTile</GroupLabel>
            <View style={styles.row}>
              <BrandTile name="Ultratech" onPress={noop} />
              <BrandTile name="Asian Paints" onPress={noop} />
            </View>
          </View>

          <View style={styles.group}>
            <GroupLabel>GalleryGrid</GroupLabel>
            <GalleryGrid images={GALLERY_IMAGES} />
            <Note>Empty case</Note>
            <GalleryGrid images={[]} />
          </View>

          <View style={styles.group}>
            <GroupLabel>FaqItem</GroupLabel>
            <FaqItem
              question="Do you offer bulk discounts?"
              answer="Yes — bulk pricing is shown on each product and confirmed on your quotation."
              defaultOpen
            />
            <FaqItem
              question="How fast is delivery?"
              answer="Most orders are delivered within 2–3 working days."
            />
          </View>

          <View style={styles.group}>
            <GroupLabel>TestimonialCard</GroupLabel>
            <TestimonialCard
              quote="Reliable cement supply for all our sites — never a delayed load in three years."
              authorName="Ramesh Patil"
              authorDetail="Patil Constructions, Nagpur"
            />
          </View>

          <View style={styles.group}>
            <GroupLabel>InquiryCard</GroupLabel>
            <InquiryCard
              reference="INQ-0042"
              date="2026-12-18"
              itemSummary="50 bags Ultratech cement + 12 TMT bars"
              status="QUOTATION_SENT"
              onPress={noop}
            />
          </View>

          <View style={styles.group}>
            <GroupLabel>AccountActionRow</GroupLabel>
            <AccountActionRow actions={CONTACT_ACTIONS} onPress={noop} />
          </View>

          <View style={styles.group}>
            <GroupLabel>DocumentActions</GroupLabel>
            <Note>Two documents, first one downloading</Note>
            <DocumentActions
              documents={DOCUMENTS}
              downloadingId="doc-quotation"
              onDownload={noop}
            />
            <Note>Empty case</Note>
            <DocumentActions documents={[]} onDownload={noop} />
          </View>

          <View style={styles.group}>
            <GroupLabel>LoadMoreFooter</GroupLabel>
            <Note>Loading</Note>
            <LoadMoreFooter loading />
            <Note>Has more</Note>
            <LoadMoreFooter hasMore onEndReached={noop} />
            <Note>Reached end</Note>
            <LoadMoreFooter />
          </View>
        </View>

        {/* ---------------------------------------------------------------- */}

        <SectionHeader title="States" />

        <View style={styles.stateGrid}>
          <View style={styles.stateCell}>
            <Note>Button — disabled</Note>
            <Button label="Disabled" disabled fullWidth={false} onPress={noop} />
          </View>
          <View style={styles.stateCell}>
            <Note>Button — loading</Note>
            <Button label="Loading" loading fullWidth={false} onPress={noop} />
          </View>
          <View style={styles.stateCell}>
            <Note>Input — invalid</Note>
            <Input defaultValue="oops" invalid accessibilityLabel="Invalid example" />
          </View>
          <View style={styles.stateCell}>
            <Note>Skeleton</Note>
            <Skeleton width="100%" />
          </View>
          <View style={styles.stateCell}>
            <Note>EmptyState</Note>
            <EmptyState title="Nothing here yet" />
          </View>
          <View style={styles.stateCell}>
            <Note>ErrorState</Note>
            <ErrorState message="We could not load this right now." onRetry={noop} />
          </View>
          <View style={styles.stateCell}>
            <Note>Badge — error</Note>
            <Badge label="Failed" tone="error" />
          </View>
        </View>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  intro: { gap: spacing.sm, marginBottom: spacing.sm },
  section: { gap: spacing.xxl },
  group: { gap: spacing.md },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: spacing.md,
  },
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
  swatchGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  swatchCell: { flexBasis: "30%", gap: spacing.xs },
  swatch: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: radii.md,
    borderWidth: borderWidths.thin,
    borderColor: colors.border,
  },
  swatchCaption: { color: colors.text },
  typeRow: { gap: spacing.xs },
  spacingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  spacingBar: {
    height: spacing.md,
    borderRadius: radii.full,
    backgroundColor: colors.secondary,
  },
  radiusGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.lg,
  },
  radiusCell: { gap: spacing.xs, alignItems: "center" },
  radiusBox: {
    width: spacing.giant,
    height: spacing.giant,
    backgroundColor: colors.surface,
    borderWidth: borderWidths.thin,
    borderColor: colors.border,
  },
  shadowCard: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: radii.lg,
    borderWidth: borderWidths.thin,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  targetRow: {
    flexDirection: "row",
    gap: spacing.xl,
    alignItems: "flex-end",
  },
  targetCell: { gap: spacing.xs, alignItems: "center" },
  targetBox: {
    backgroundColor: colors.surface,
    borderWidth: borderWidths.thin,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  flushDemo: {
    backgroundColor: colors.light,
    padding: spacing.lg,
  },
  glyphDanger: { color: colors.error },
  tabShell: {
    borderRadius: radii.lg,
    borderWidth: borderWidths.thin,
    borderColor: colors.border,
    overflow: "hidden",
  },
  cardCell: { flexBasis: "47%" },
  priceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.lg,
  },
  priceCell: { flexBasis: "45%", gap: spacing.xs },
  stateGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  stateCell: {
    flexBasis: "47%",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: borderWidths.thin,
    borderColor: colors.border,
    padding: spacing.md,
  },
});
