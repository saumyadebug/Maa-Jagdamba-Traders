// Packages that ship untranspiled ESM and must be transformed by Babel.
// Prefix matches (same approach as Expo's documented pattern) so scoped
// packages like expo-modules-core or @expo/router are covered too.
const allowlistedPackages = [
  "(?:jest-)?react-native",
  "@react-native(?:-community)?",
  "jest-expo",
  "expo",
  "@expo",
  "@expo-google-fonts",
  "react-navigation",
  "@react-navigation",
  "@sentry/react-native",
  "native-base",
  "react-native-svg",
  "standard-navigation",
  "test-renderer",
  "@testing-library",
  "@mjt",
].join("|");

/**
 * pnpm stores packages under `node_modules/.pnpm/<pkg>@<hash>/node_modules/<pkg>`,
 * so a plain `node_modules/(?!allowed)` pattern inspects the wrong segment. Anchoring
 * with a greedy prefix makes the last `node_modules/<name>` segment decide.
 * @type {import('jest').Config}
 */
module.exports = {
  preset: "jest-expo",
  testMatch: ["**/__tests__/**/*.test.(ts|tsx)", "**/*.test.(ts|tsx)"],
  testPathIgnorePatterns: ["/node_modules/", "/dist/", "/.expo/"],
  transformIgnorePatterns: [
    `^.*node_modules[\\\\/](?!\\.pnpm[\\\\/])(?!(?:${allowlistedPackages}))`,
  ],
};
