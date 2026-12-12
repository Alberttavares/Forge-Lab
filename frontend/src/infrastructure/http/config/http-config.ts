import { getEnvironmentConfig } from "@/config/environment";

export interface HttpConfig {
  readonly baseUrl: string;
  readonly timeoutMs: number;
  readonly withCredentials: boolean;
  readonly defaultHeaders: Readonly<Record<string, string>>;
}

export function createHttpConfig(): HttpConfig {
  const env = getEnvironmentConfig();

  return {
    baseUrl: env.apiUrl,
    timeoutMs: env.apiTimeoutMs,
    withCredentials: env.apiWithCredentials,
    defaultHeaders: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  };
}
