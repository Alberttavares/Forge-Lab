import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getEnvironmentConfig } from "./environment";

describe("getEnvironmentConfig", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("returns normalized environment configuration when variables are valid", () => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000/";
    process.env.NEXT_PUBLIC_API_TIMEOUT_MS = "15000";
    process.env.NEXT_PUBLIC_API_WITH_CREDENTIALS = "true";

    expect(getEnvironmentConfig()).toEqual({
      apiUrl: "http://localhost:8000",
      apiTimeoutMs: 15000,
      apiWithCredentials: true,
    });
  });

  it("throws a clear error when NEXT_PUBLIC_API_URL is missing", () => {
    delete process.env.NEXT_PUBLIC_API_URL;

    expect(() => getEnvironmentConfig()).toThrow(
      /Missing required environment variable: NEXT_PUBLIC_API_URL/
    );
  });

  it("throws a clear error when NEXT_PUBLIC_API_URL is not a valid HTTP URL", () => {
    process.env.NEXT_PUBLIC_API_URL = "ftp://invalid.local";

    expect(() => getEnvironmentConfig()).toThrow(
      /Invalid NEXT_PUBLIC_API_URL protocol/
    );
  });

  it("throws a clear error when NEXT_PUBLIC_API_TIMEOUT_MS is invalid", () => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
    process.env.NEXT_PUBLIC_API_TIMEOUT_MS = "-50";

    expect(() => getEnvironmentConfig()).toThrow(
      /Invalid NEXT_PUBLIC_API_TIMEOUT_MS value/
    );
  });
});
