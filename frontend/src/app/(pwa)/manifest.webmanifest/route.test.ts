import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /manifest.webmanifest", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.NEXT_PUBLIC_PWA_ENABLED;
    delete process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("returns the Forge Lab Web App Manifest with application/manifest+json headers", async () => {
    const response = GET();
    const manifest = (await response.json()) as {
      name: string;
      icons: Array<{ src: string }>;
    };

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe(
      "application/manifest+json; charset=utf-8"
    );
    expect(manifest.name).toBe("Forge Lab");
    expect(manifest.icons.map((icon) => icon.src)).toContain(
      "/pwa-default-icons/icon.svg"
    );
  });

  it("returns an empty JSON object when PWA is disabled", async () => {
    process.env.NEXT_PUBLIC_PWA_ENABLED = "false";

    const response = GET();
    const payload = (await response.json()) as Record<string, unknown>;

    expect(response.status).toBe(200);
    expect(payload).toEqual({});
  });
});
