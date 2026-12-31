/**
 * Bundled demo images (D-22) — placeholder photography standing in for the
 * real shop photos that arrive with final content. Every product shares its
 * category's photo; the home photo card and the Gallery page use the yard,
 * loading and site shots.
 *
 * `resolveAssetSource` turns a static require into a URI the kit components
 * accept (`imageUri`, `GalleryImage.uri`) without changing their APIs.
 */
import { Image } from "react-native";

import type { CategorySlug } from "@mjt/shared";

function uri(source: number): string {
  const resolved = Image.resolveAssetSource(source);
  return resolved?.uri ?? "";
}

/** One demo photo per catalogue category. */
export const CATEGORY_IMAGE_URI: Record<CategorySlug, string> = {
  cement: uri(require("../assets/images/cement.jpg")),
  "tmt-bars": uri(require("../assets/images/tmt-bars.jpg")),
  waterproofing: uri(require("../assets/images/waterproofing.jpg")),
  "sand-aggregate": uri(require("../assets/images/sand-aggregate.jpg")),
  "bricks-blocks": uri(require("../assets/images/bricks-blocks.jpg")),
  chemicals: uri(require("../assets/images/chemicals.jpg")),
  other: uri(require("../assets/images/other.jpg")),
};

/** Shop yard photo used by the Home "Our shop and sites" card. */
export const SHOP_IMAGE_URI = uri(require("../assets/images/shop.jpg"));

/** Gallery page photos (yard, stock, loading, site delivery). */
export const GALLERY_IMAGES: { uri: string; alt: string }[] = [
  { uri: SHOP_IMAGE_URI, alt: "The shop yard with stacked material" },
  { uri: CATEGORY_IMAGE_URI.cement, alt: "Stacked cement bags" },
  { uri: uri(require("../assets/images/loading.jpg")), alt: "Material being loaded for delivery" },
  { uri: uri(require("../assets/images/site.jpg")), alt: "Delivery at a construction site" },
];
