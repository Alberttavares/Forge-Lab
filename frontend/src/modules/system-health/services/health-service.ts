import type { HttpClient } from "@/infrastructure/http";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { ApiSuccessResponse } from "@/shared/types/api.types";
import type { HealthCheckResult, HealthStatusData } from "../types/health.types";

export interface HealthServiceContract {
  checkHealth(signal?: AbortSignal): Promise<HealthCheckResult>;
}

export class HttpHealthService implements HealthServiceContract {
  constructor(private readonly httpClient: HttpClient) {}

  public async checkHealth(signal?: AbortSignal): Promise<HealthCheckResult> {
    const response = await this.httpClient.get<
      ApiSuccessResponse<HealthStatusData>
    >(API_ENDPOINTS.SYSTEM.HEALTH, { signal });

    return {
      message: response.data.message,
      data: response.data.data,
    };
  }
}
