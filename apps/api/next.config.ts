import { existsSync } from "node:fs";
import { resolve } from "node:path";

import type { NextConfig } from "next";

// Locally the repository-root .env is the single source of environment values.
// On Vercel, environment variables are supplied by the project settings instead.
const rootEnvPath = resolve(process.cwd(), "../../.env");
if (existsSync(rootEnvPath)) {
  process.loadEnvFile(rootEnvPath);
}

const nextConfig: NextConfig = {
  transpilePackages: ["@mjt/shared", "@mjt/validation"],
};

export default nextConfig;
