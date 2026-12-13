import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { GET, generateStaticParams } from "./route";

describe("GET /pwa-default-icons/[icon]", () => {
  it("lists static params for all default Forge Lab SVG and derived PNG icons", () => {
    expect(generateStaticParams()).toEqual([
      { icon: "icon.svg" },
      { icon: "apple-touch-icon.png" },
      { icon: "apple-touch-icon-167x167.png" },
      { icon: "apple-touch-icon-152x152.png" },
      { icon: "icon-192x192.png" },
      { icon: "icon-512x512.png" },
      { icon: "icon-maskable-512x512.png" },
    ]);
  });

  it("serves the canonical LAB..svg asset at /pwa-default-icons/icon.svg", async () => {
    const response = await GET(
      new Request("http://localhost/pwa-default-icons/icon.svg"),
      { params: Promise.resolve({ icon: "icon.svg" }) }
    );
    const body = await response.text();
    const expected = readFileSync(
      path.join(process.cwd(), "src/modules/pwa/assets/LAB..svg"),
      "utf-8"
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe(
      "image/svg+xml; charset=utf-8"
    );
    expect(body).toBe(expected);
  });

  it("serves derived PNG icons from src/modules/pwa/assets/default-icons", async () => {
    const response = await GET(
      new Request("http://localhost/pwa-default-icons/apple-touch-icon.png"),
      { params: Promise.resolve({ icon: "apple-touch-icon.png" }) }
    );
    const body = Buffer.from(await response.arrayBuffer());
    const expected = readFileSync(
      path.join(
        process.cwd(),
        "src/modules/pwa/assets/default-icons/apple-touch-icon.png"
      )
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("image/png");
    expect(body.equals(expected)).toBe(true);
  });

  it("returns 404 for unknown icon names", async () => {
    const response = await GET(
      new Request("http://localhost/pwa-default-icons/unknown.png"),
      { params: Promise.resolve({ icon: "unknown.png" }) }
    );

    expect(response.status).toBe(404);
  });
});
