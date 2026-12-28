import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Load the single repository-root .env file for local development and CI.
const rootEnvPath = resolve(import.meta.dirname, "../../.env");
if (existsSync(rootEnvPath)) {
  loadEnv({ path: rootEnvPath, quiet: true });
}

// Prisma CLI (migrations) uses the direct connection; the app runtime uses DATABASE_URL.
// Local fallback mirrors compose.yaml and never contains production credentials.
const localDefaultUrl = "postgresql://mjt:mjt_local_dev@127.0.0.1:5432/mjt_dev?schema=public";
const migrationUrl = process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? localDefaultUrl;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: migrationUrl,
  },
});
