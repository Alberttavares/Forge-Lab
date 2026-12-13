// @vitest-environment node
import http from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AxiosHttpClient } from "./axios-http-client";

describe("AxiosHttpClient", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.NEXT_PUBLIC_API_URL;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("can be instantiated without NEXT_PUBLIC_API_URL so static builds succeed without a backend", () => {
    expect(() => new AxiosHttpClient()).not.toThrow();
  });

  it("throws a clear configuration error when a request is made without NEXT_PUBLIC_API_URL", async () => {
    const client = new AxiosHttpClient();

    await expect(client.get("/api/v1/health")).rejects.toThrow(
      /Missing required environment variable: NEXT_PUBLIC_API_URL/
    );
  });

  it("resolves NEXT_PUBLIC_API_URL lazily and completes HTTP requests when configured", async () => {
    const server = http.createServer((req, res) => {
      if (req.url === "/api/v1/health") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: true, data: { status: "ok" } }));
        return;
      }

      res.writeHead(404);
      res.end();
    });

    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => resolve());
    });

    try {
      const { port } = server.address() as AddressInfo;
      process.env.NEXT_PUBLIC_API_URL = `http://127.0.0.1:${port}`;

      const client = new AxiosHttpClient();
      const response = await client.get<{ success: boolean; data: { status: string } }>(
        "/api/v1/health"
      );

      expect(response.status).toBe(200);
      expect(response.data).toEqual({
        success: true,
        data: { status: "ok" },
      });
    } finally {
      await new Promise<void>((resolve) => {
        server.close(() => resolve());
      });
    }
  });
});

