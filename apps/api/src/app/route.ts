import { NextResponse } from "next/server";

import { API_VERSION, type ApiSuccess } from "@mjt/shared";

/** Minimal service index for /api — real domain endpoints arrive in Phase 4. */
export async function GET() {
  const body: ApiSuccess<{ service: "api"; version: string; health: string }> = {
    data: {
      service: "api",
      version: API_VERSION,
      health: `/api/${API_VERSION}/health`,
    },
  };
  return NextResponse.json(body, { status: 200 });
}
