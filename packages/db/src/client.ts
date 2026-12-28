import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "./generated/prisma/client";

const localDefaultUrl = "postgresql://mjt:mjt_local_dev@127.0.0.1:5432/mjt_dev?schema=public";

/** Resolve the pooled runtime connection string (DATABASE_URL). */
export function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    // Local development may omit .env; production/staging must always set DATABASE_URL explicitly.
    if (process.env.NODE_ENV === "production") {
      throw new Error("DATABASE_URL must be set before creating the Prisma client.");
    }
    return localDefaultUrl;
  }
  return url;
}

/** Create a new Prisma 7 client backed by the pg driver adapter. */
export function createPrismaClient(connectionString: string = getDatabaseUrl()): PrismaClient {
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

// Reuse one client in development so Next.js hot reloads do not exhaust database connections.
const globalForPrisma = globalThis as unknown as { mjtPrisma?: PrismaClient };

/** Shared application Prisma client (lazy singleton). */
export function getPrisma(): PrismaClient {
  if (!globalForPrisma.mjtPrisma) {
    globalForPrisma.mjtPrisma = createPrismaClient();
  }
  return globalForPrisma.mjtPrisma;
}
