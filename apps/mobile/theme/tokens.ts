/**
 * Design tokens — the single source of truth for the MVP UI layer.
 *
 * Plan v1.2 Phase 2 work item 1 (Blueprint Section 8 visual language).
 * Light theme only for MVP. Do not hard-code colours/spacing elsewhere;
 * import from this module instead.
 */

/**
 * "Heritage Trust" brand palette (design concept 01, owner-approved) —
 * warm ivory, deep maroon, marigold gold, terracotta accent.
 * Every text pair below is WCAG AA-verified (≥4.5:1); control outlines ≥3:1.
 */
export const colors = {
  /** Deep maroon — primary brand, headers, primary buttons (12.68:1 vs white). */
  primary: "#5B1F1A",
  /** Marigold gold — secondary actions, highlights, CTAs (maroon text on it: 7.9:1). */
  secondary: "#F0C67D",
  /** Terracotta accent — links, eyebrows, emphasis (5.09:1 on background). */
  accent: "#9A562B",
  /** Page background — warm ivory. */
  background: "#FAF3E7",
  /** Tinted surface — section backgrounds, skeleton bases. */
  light: "#F5ECDE",
  /** Default body text — deep brown ink (14.85:1 on background). */
  text: "#2E1B12",
  /** Borders, dividers (decorative; use borderStrong for control outlines). */
  border: "#E6D9C6",
  /** Control outlines — input/select/search borders (3.60:1 on surface). */
  borderStrong: "#948371",
  /** Success states, "Available" stock (AA as text and as fill). */
  success: "#37653C",
  /** Warning states, "Limited Stock". */
  warning: "#885A1B",
  /** Error states, destructive actions, "Out of Stock". */
  error: "#964234",
  /** Deeper maroon for dark elevated surfaces (role cards on the landing screen). */
  primaryDark: "#6E2A24",
  /** Mid-maroon outline on dark maroon surfaces (3:1+ vs primaryDark). */
  primaryBorder: "#8A4A40",

  // Supporting tones from the heritage ivory/ink scale (readability only).
  /** Pure white for text/icons on dark surfaces. */
  white: "#FFFFFF",
  /** Muted/secondary text (5.32:1 on background). */
  textMuted: "#75614F",
  /** Text on primary/dark surfaces (12:1 on primary). */
  textInverse: "#FFF8EA",
  /** Cards and elevated surfaces — warm near-white. */
  surface: "#FFFDF8",
  /** Disabled control background. */
  disabled: "#E6D9C6",
  /** Disabled control text (4.64:1 on disabled). */
  disabledText: "#6E5B4A",
  /** Scrim behind modals/bottom sheets. */
  overlay: "rgba(44, 28, 20, 0.55)",

  // Semantic surfaces for badges, alerts and state tints (AA-verified pairs).
  /** Success tint background. */
  successSurface: "#E6F1DF",
  /** Warning tint background. */
  warningSurface: "#FBEAD0",
  /** Error tint background. */
  errorSurface: "#F5DDD8",
  /** Info tint background. */
  infoSurface: "#E9EDF4",
  /** Info/links text (5.36:1 on infoSurface). */
  info: "#456285",
  /**
   * Success text — AA on successSurface (5.83:1), background (6.16:1)
   * and as toast fill under white text (6.8:1).
   */
  successText: "#37653C",
  /** Error text — AA on errorSurface (5.19:1) and background (6.09:1). */
  errorText: "#964234",
  /** Destructive fill (white on it: 6.35:1). */
  danger: "#A83A2D",
} as const;

/**
 * Font families loaded via expo-font (see app/_layout.tsx).
 * Fraunces for headings/display, Manrope for body — the "Heritage Trust"
 * pairing chosen by the Owner (D-36). Noto Serif Devanagari is reserved
 * for a future Hindi release (D-27) and not loaded yet.
 */
export const fontFamilies = {
  headingRegular: "Fraunces_400Regular",
  headingMedium: "Fraunces_500Medium",
  headingSemiBold: "Fraunces_600SemiBold",
  headingBold: "Fraunces_700Bold",
  bodyRegular: "Manrope_400Regular",
  bodyMedium: "Manrope_500Medium",
  bodySemiBold: "Manrope_600SemiBold",
} as const;

/** Type scale (sp). */
export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  md: 18,
  lg: 20,
  xl: 24,
  xxl: 30,
  xxxl: 36,
} as const;

/** Line heights paired with the type scale. */
export const lineHeights = {
  xs: 16,
  sm: 20,
  base: 24,
  md: 26,
  lg: 28,
  xl: 32,
  xxl: 38,
  xxxl: 44,
} as const;

/** 4-based spacing scale. */
export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  giant: 48,
  mega: 64,
} as const;

/** Corner radii. */
export const radii = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 999,
} as const;

/**
 * Elevation shadows — usable directly in RN styles on both platforms
 * (iOS shadow* props + Android elevation).
 */
export const shadows = {
  none: {
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: "#2C1C14",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: "#2C1C14",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: "#2C1C14",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 6,
  },
} as const;

/** Border widths. */
export const borderWidths = {
  thin: 1,
  thick: 2,
} as const;

/** Stacking order. */
export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  overlay: 300,
  modal: 400,
  toast: 500,
} as const;

/** Responsive breakpoints (dp width) from Plan §Phase 2. */
export const breakpoints = {
  phone: 360,
  phoneLarge: 390,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
} as const;

/** Minimum touch target sizes (iOS pt / Android dp) — WCAG 2.5.8 + Plan gate. */
export const touchTargets = {
  min: 48,
  compact: 44,
} as const;

/** Aggregate token object — import this for future-proofing. */
export const tokens = {
  colors,
  fontFamilies,
  fontSizes,
  lineHeights,
  spacing,
  radii,
  shadows,
  borderWidths,
  zIndex,
  breakpoints,
  touchTargets,
} as const;

export type Tokens = typeof tokens;
export type ColorToken = keyof typeof colors;
export type SpacingToken = keyof typeof spacing;
