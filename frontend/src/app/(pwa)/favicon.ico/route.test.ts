import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /favicon.ico", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("serves the default Forge Lab favicon.ico when NEXT_PUBLIC_PWA_USE_DEFAULT_ICON is true", async () => {
    process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON = "true";
    const response = GET();
    const body = Buffer.from(await response.arrayBuffer());
    const expected = readFileSync(
      path.join(
        process.cwd(),
        "src/modules/pwa/assets/default-icons/favicon.ico"
      )
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("image/x-icon");
    expect(body.equals(expected)).toBe(true);
  });

  it("serves the custom public/icons/favicon.ico when NEXT_PUBLIC_PWA_USE_DEFAULT_ICON is false", async () => {
    process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON = "false";
    const response = GET();
    const body = Buffer.from(await response.arrayBuffer());
    const expected = readFileSync(
      path.join(process.cwd(), "public/icons/favicon.ico")
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("image/x-icon");
    expect(body.equals(expected)).toBe(true);
  });
});
