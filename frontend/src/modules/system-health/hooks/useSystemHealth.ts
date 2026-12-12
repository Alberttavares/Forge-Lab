"use client";

import { useCallback, useState } from "react";
import { HttpError, type ValidationErrors } from "@/infrastructure/http";
import { useServices } from "@/shared/services/service-provider";
import type { HealthServiceContract } from "../services/health-service";
import type {
  HealthCheckResult,
  HealthRequestStatus,
} from "../types/health.types";

export interface UseSystemHealthResult {
  status: HealthRequestStatus;
  result: HealthCheckResult | null;
  errorMessage: string | null;
  validationErrors: ValidationErrors | undefined;
  checkHealth: () => Promise<void>;
  reset: () => void;
}

export function useSystemHealth(
  injectedService?: HealthServiceContract
): UseSystemHealthResult {
  const { healthService: contextService } = useServices();
  const healthService = injectedService ?? contextService;

  const [status, setStatus] = useState<HealthRequestStatus>("idle");
  const [result, setResult] = useState<HealthCheckResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<
    ValidationErrors | undefined
  >(undefined);

  const checkHealth = useCallback(async () => {
    setStatus("loading");
    setErrorMessage(null);
    setValidationErrors(undefined);

    try {
      const response = await healthService.checkHealth();
      setResult(response);
      setStatus("success");
    } catch (error) {
      setResult(null);
      setStatus("error");

      if (error instanceof HttpError) {
        setErrorMessage(error.message);
        setValidationErrors(error.validationErrors);
        return;
      }

      setErrorMessage("Unable to complete the health check request.");
    }
  }, [healthService]);

  const reset = useCallback(() => {
    setStatus("idle");
    setResult(null);
    setErrorMessage(null);
    setValidationErrors(undefined);
  }, []);

  return {
    status,
    result,
    errorMessage,
    validationErrors,
    checkHealth,
    reset,
  };
}
