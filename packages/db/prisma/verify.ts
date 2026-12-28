import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { config as loadEnv } from "dotenv";

const rootEnvPath = resolve(import.meta.dirname, "../../../.env");
if (existsSync(rootEnvPath)) {
  loadEnv({ path: rootEnvPath, quiet: true });
}

import { createPrismaClient } from "../src/client";
import { BASELINE_SETTING_KEY } from "../src/index";

/** Verifies the database connection, baseline migration and placeholder seed row. */
async function main() {
  const prisma = createPrismaClient();
  try {
    const setting = await prisma.systemSetting.findUnique({ where: { key: BASELINE_SETTING_KEY } });
    if (!setting) {
      throw new Error(`Missing seeded row "${BASELINE_SETTING_KEY}". Run "pnpm db:seed" first.`);
    }
    const tableCount = await prisma.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(*)::bigint AS count
      FROM information_schema.tables
      WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    `;
    console.log(
      `DB verify OK: ${setting.key}=${setting.value}; public base tables=${tableCount[0]?.count.toString() ?? "0"}`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
