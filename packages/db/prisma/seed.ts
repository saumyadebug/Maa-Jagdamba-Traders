import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { config as loadEnv } from "dotenv";

const rootEnvPath = resolve(import.meta.dirname, "../../../.env");
if (existsSync(rootEnvPath)) {
  loadEnv({ path: rootEnvPath, quiet: true });
}

import { createPrismaClient } from "../src/client";
import { BASELINE_SETTING_KEY } from "../src/index";

/**
 * Phase 1 placeholder seed. It is safe to run repeatedly and refuses production.
 * Real demo/staging seed data (roles, dummy catalogue, content) is added in Phase 3/4.
 */
async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Placeholder Phase 1 seed must not run in production.");
  }

  const prisma = createPrismaClient();
  try {
    const setting = await prisma.systemSetting.upsert({
      where: { key: BASELINE_SETTING_KEY },
      update: {
        value: "phase-1-ready",
        description: "Baseline migration and placeholder seed completed for Phase 1 project setup.",
      },
      create: {
        key: BASELINE_SETTING_KEY,
        value: "phase-1-ready",
        description: "Baseline migration and placeholder seed completed for Phase 1 project setup.",
      },
    });
    console.log(`Seed OK: ${setting.key} = ${setting.value}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
