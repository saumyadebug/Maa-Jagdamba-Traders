import { NextResponse } from "next/server";

import { API_VERSION, type HealthResponse } from "@mjt/shared";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * GET /api/v1/health — unauthenticated baseline health check.
 * Returns the shared success envelope with service metadata and an IST-capable UTC timestamp.
 */
export async function GET() {
  const body: HealthResponse = {
    data: {
      status: "ok",
      service: "api",
      version: API_VERSION,
      environment: process.env.NODE_ENV ?? "development",
      timestamp: new Date().toISOString(),
    },
  };

  return NextResponse.json(body, {
    status: 200,
    headers: {
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
