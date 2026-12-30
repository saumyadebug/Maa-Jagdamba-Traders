/**
 * Design tokens — the single source of truth for the MVP UI layer.
 *
 * Plan v1.2 Phase 2 work item 1 (Blueprint Section 8 visual language).
 * Light theme only for MVP. Do not hard-code colours/spacing elsewhere;
 * import from this module instead.
 */

/** Brand palette exactly as specified in Plan §Phase 2 work items. */
export const colors = {
  /** Deep navy — primary brand, headers, primary buttons. */
  primary: "#0F172A",
  /** Orange — secondary actions, highlights, CTAs. */
  secondary: "#F97316",
  /** Yellow — accent details, badges, emphasis. */
  accent: "#FACC15",
  /** Page background. */
  background: "#FFFFFF",
  /** Light surface — cards on tinted areas, skeleton bases. */
  light: "#F8FAFC",
  /** Default body text. */
  text: "#1E293B",
  /** Borders, dividers, input outlines. */
  border: "#E2E8F0",
  /** Success states, "Available" stock. */
  success: "#22C55E",
  /** Warning states, "Limited Stock". */
  warning: "#F59E0B",
  /** Error states, destructive actions, "Out of Stock". */
  error: "#EF4444",

  // Supporting tones derived from the same slate scale (readability only).
  /** Pure white for text/icons on dark surfaces. */
  white: "#FFFFFF",
  /** Muted/secondary text (slate-500). */
  textMuted: "#64748B",
  /** Text on primary/dark surfaces (slate-100). */
  textInverse: "#F8FAFC",
  /** Tinted section backgrounds (slate-50). */
  surface: "#F1F5F9",
  /** Disabled control background. */
  disabled: "#E2E8F0",
  /** Disabled control text. */
  disabledText: "#94A3B8",
  /** Scrim behind modals/bottom sheets. */
  overlay: "rgba(15, 23, 42, 0.55)",

  // Semantic surfaces for badges, alerts and state tints (AA-verified pairs).
  /** Success tint background (green-50). */
  successSurface: "#F0FDF4",
  /** Warning tint background (amber-50). */
  warningSurface: "#FFFBEB",
  /** Error tint background (red-50). */
  errorSurface: "#FEF2F2",
  /** Info tint background (slate-100). */
  infoSurface: "#F1F5F9",
  /** Info/links text (blue-600). */
  info: "#2563EB",
  /**
   * Dark success text (green-700) — AA-compliant on white and successSurface
   * (4.79–5.02:1). Use for any success *text*; `success` stays for fills/borders.
   */
  successText: "#15803D",
  /**
   * Dark error text (red-700) — AA-compliant on white and errorSurface
   * (5.91–6.47:1). Use for any error *text*; `error` stays for fills/borders.
   */
  errorText: "#B91C1C",
} as const;

/**
 * Font families loaded via expo-font (see app/_layout.tsx).
 * Poppins for headings, Inter for body — both open source (Plan §Phase 2).
 */
export const fontFamilies = {
  headingRegular: "Poppins_400Regular",
  headingMedium: "Poppins_500Medium",
  headingSemiBold: "Poppins_600SemiBold",
  headingBold: "Poppins_700Bold",
  bodyRegular: "Inter_400Regular",
  bodyMedium: "Inter_500Medium",
  bodySemiBold: "Inter_600SemiBold",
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
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: "#0F172A",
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
