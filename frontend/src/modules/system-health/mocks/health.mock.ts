import type { HealthServiceContract } from "../services/health-service";
import type { HealthCheckResult } from "../types/health.types";

export const mockHealthCheckResult: HealthCheckResult = {
  message: "Service is healthy.",
  data: {
    status: "ok",
    service: "Fullstack Template API",
    environment: "local",
    version: "1.0.0",
    checked_at: "2026-06-01T12:00:00+00:00",
  },
};

export function createMockHealthService(
  overrides?: Partial<HealthServiceContract>
): HealthServiceContract {
  return {
    checkHealth: async () => mockHealthCheckResult,
    ...overrides,
  };
}
