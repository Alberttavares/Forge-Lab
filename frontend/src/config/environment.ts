export interface EnvironmentConfig {
  readonly apiUrl: string;
  readonly apiTimeoutMs: number;
  readonly apiWithCredentials: boolean;
}

const DEFAULT_TIMEOUT_MS = 10_000;

function parseApiUrl(rawUrl: string | undefined): string {
  const trimmed = rawUrl?.trim();

  if (!trimmed) {
    throw new Error(
      "Missing required environment variable: NEXT_PUBLIC_API_URL. Set it in .env.local (e.g. http://localhost:8000) or in your deployment environment variables before making HTTP requests."
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(
      `Invalid NEXT_PUBLIC_API_URL value ("${trimmed}"). Expected a valid HTTP or HTTPS URL.`
    );
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(
      `Invalid NEXT_PUBLIC_API_URL protocol ("${parsed.protocol}"). Expected http: or https:.`
    );
  }

  return trimmed.replace(/\/+$/, "");
}

function parseTimeoutMs(rawTimeout: string | undefined): number {
  if (!rawTimeout?.trim()) {
    return DEFAULT_TIMEOUT_MS;
  }

  const parsed = Number(rawTimeout);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(
      `Invalid NEXT_PUBLIC_API_TIMEOUT_MS value ("${rawTimeout}"). Expected a positive integer in milliseconds.`
    );
  }

  return parsed;
}

function parseBooleanFlag(rawValue: string | undefined, defaultValue: boolean): boolean {
  if (!rawValue?.trim()) {
    return defaultValue;
  }

  return rawValue.trim().toLowerCase() === "true";
}

export function getEnvironmentConfig(): EnvironmentConfig {
  return {
    apiUrl: parseApiUrl(process.env.NEXT_PUBLIC_API_URL),
    apiTimeoutMs: parseTimeoutMs(process.env.NEXT_PUBLIC_API_TIMEOUT_MS),
    apiWithCredentials: parseBooleanFlag(
      process.env.NEXT_PUBLIC_API_WITH_CREDENTIALS,
      false
    ),
  };
}
