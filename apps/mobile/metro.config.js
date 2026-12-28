// Expo SDK 58 enables monorepo support automatically. This file stays explicit
// so later phases have one place for Metro adjustments.
const { getDefaultConfig } = require("expo/metro-config");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

module.exports = config;
