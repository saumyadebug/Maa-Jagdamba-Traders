import { useLocalSearchParams, useRouter } from "expo-router";
import { Linking, StyleSheet, Text, View } from "react-native";

import {
  AccountActionRow,
  AppHeader,
  Badge,
  Button,
  Card,
  EmptyState,
  FaqItem,
  GalleryGrid,
  PageHeader,
  Screen,
  type AccountAction,
} from "@/components/ui";
import { dialUrl, whatsappUrl } from "@/lib/contact";
import { CONTENT_PAGES, isContentSlug, type ContentBlock } from "@/lib/content";
import { GALLERY_IMAGES } from "@/lib/images";
import { colors, fontFamilies, fontSizes, lineHeights, spacing } from "@/theme/tokens";
import { BUSINESS_CONTACT } from "@mjt/shared";

const CONTACT_ACTIONS: AccountAction[] = [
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
  { key: "wa", label: "WhatsApp us", value: BUSINESS_CONTACT.primaryWhatsApp, kind: "whatsapp" },
];

function Block({ block }: { block: ContentBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <Text style={styles.paragraph}>{block.text}</Text>;

    case "list":
      return (
        <Card style={styles.card}>
          {block.items.map((item) => (
            <View key={item} style={styles.bulletRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </Card>
      );

    case "faq":
      return (
        <View style={styles.stack}>
          {block.items.map((item) => (
            <FaqItem key={item.question} question={item.question} answer={item.answer} />
          ))}
        </View>
      );

    case "contact":
      return (
        <Card style={styles.card}>
          <AccountActionRow
            actions={CONTACT_ACTIONS}
            onPress={(kind, value) => {
              const url =
                kind === "call"
                  ? dialUrl(value)
                  : kind === "whatsapp"
                    ? whatsappUrl(value)
                    : undefined;
              if (url) Linking.openURL(url).catch(() => undefined);
            }}
          />
          <Text style={styles.hours}>Open: {BUSINESS_CONTACT.hours}</Text>
        </Card>
      );

    case "gallery":
      return <GalleryGrid images={GALLERY_IMAGES} columns={2} />;
  }
}

/**
 * Content pages (MVP_Scope #14): one dynamic route rendering the seven
 * information pages from `lib/content.ts`. Every page carries a placeholder
 * badge until the owner approves the final copy.
 */
export default function ContentScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();

  if (!slug || !isContentSlug(slug)) {
    return (
      <Screen>
        <AppHeader title="Information" onBack={() => router.back()} />
        <EmptyState
          title="Page not found"
          message="That information page does not exist."
          actionLabel="Go back"
          onAction={() => router.back()}
        />
      </Screen>
    );
  }

  const page = CONTENT_PAGES[slug];

  return (
    <Screen contentContainerStyle={styles.content}>
      <AppHeader title="Information" onBack={() => router.back()} />
      <PageHeader title={page.title} subtitle={page.subtitle} />
      <Badge
        label="Placeholder copy — final wording pending review"
        tone="info"
        style={styles.badge}
      />

      <View style={styles.stack}>
        {page.blocks.map((block, index) => (
          <Block key={`${block.kind}-${index}`} block={block} />
        ))}
      </View>

      <Button
        label="Contact the shop"
        variant="outline"
        onPress={() => router.push("/customer/content/contact")}
        style={styles.contactButton}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingBottom: spacing.xl },
  badge: { alignSelf: "flex-start" },
  stack: { gap: spacing.lg },
  card: { gap: spacing.md },
  paragraph: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
    color: colors.text,
  },
  bulletRow: { flexDirection: "row", gap: spacing.sm, alignItems: "flex-start" },
  bullet: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    color: colors.accent,
  },
  bulletText: {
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
  contactButton: { alignSelf: "flex-start" },
});
