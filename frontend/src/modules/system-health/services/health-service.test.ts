import { describe, expect, it } from "vitest";
import { HttpError } from "@/infrastructure/http";
import { MockHttpClient } from "@/infrastructure/mocks";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import { mockHealthCheckResult } from "../mocks/health.mock";
import { HttpHealthService } from "./health-service";

describe("HttpHealthService", () => {
  it("fetches health status through the injected HttpClient contract without Axios", async () => {
    const mockHttpClient = new MockHttpClient().enqueueResponse({
      success: true,
      message: mockHealthCheckResult.message,
      data: mockHealthCheckResult.data,
    });

    const service = new HttpHealthService(mockHttpClient);
    const result = await service.checkHealth();

    expect(mockHttpClient.requests).toHaveLength(1);
    expect(mockHttpClient.requests[0]).toMatchObject({
      method: "GET",
      url: API_ENDPOINTS.SYSTEM.HEALTH,
    });
    expect(result).toEqual(mockHealthCheckResult);
  });

  it("propagates normalized HttpError failures from the HttpClient contract", async () => {
    const mockHttpClient = new MockHttpClient().enqueueError(
      new HttpError({
        kind: "network",
        message: "Unable to reach the server.",
        code: "NETWORK_ERROR",
      })
    );

    const service = new HttpHealthService(mockHttpClient);

    await expect(service.checkHealth()).rejects.toMatchObject({
      name: "HttpError",
      kind: "network",
      code: "NETWORK_ERROR",
    });
  });
});
