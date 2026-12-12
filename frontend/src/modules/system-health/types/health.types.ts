export type HealthRequestStatus = "idle" | "loading" | "success" | "error";

export interface HealthStatusData {
  status: string;
  service: string;
  environment: string;
  version: string;
  checked_at: string;
}

export interface HealthCheckResult {
  message: string;
  data: HealthStatusData;
}
