import { describe, expect, it } from "vitest";

import { GET as getIndex } from "@/app/route";
import { GET as getHealth } from "@/app/api/v1/health/route";

describe("API baseline endpoints", () => {
  it("GET /api/v1/health returns the standard healthy envelope", async () => {
    const response = await getHealth();
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");

    const body = (await response.json()) as {
      data: {
        status: string;
        service: string;
        version: string;
        environment: string;
        timestamp: string;
      };
    };

    expect(body.data.status).toBe("ok");
    expect(body.data.service).toBe("api");
    expect(body.data.version).toBe("v1");
    expect(body.data.environment).toBeTruthy();
    expect(Number.isNaN(Date.parse(body.data.timestamp))).toBe(false);
  });

  it("GET /api points callers to the versioned health route", async () => {
    const response = await getIndex();
    const body = (await response.json()) as { data: { health: string } };
    expect(response.status).toBe(200);
    expect(body.data.health).toBe("/api/v1/health");
  });
});
