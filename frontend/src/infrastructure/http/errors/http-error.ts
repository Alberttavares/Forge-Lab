import axios from "axios";

export type HttpErrorKind =
  | "network"
  | "timeout"
  | "validation"
  | "http"
  | "unexpected";

export type ValidationErrors = Record<string, string[]>;

export interface HttpErrorOptions {
  kind: HttpErrorKind;
  message: string;
  status?: number;
  code?: string;
  validationErrors?: ValidationErrors;
}

interface BackendErrorShape {
  message?: unknown;
  code?: unknown;
  errors?: unknown;
}

export class HttpError extends Error {
  public readonly kind: HttpErrorKind;
  public readonly status?: number;
  public readonly code: string;
  public readonly validationErrors?: ValidationErrors;

  constructor(options: HttpErrorOptions) {
    super(options.message);
    this.name = "HttpError";
    this.kind = options.kind;
    this.status = options.status;
    this.code = options.code ?? "HTTP_ERROR";
    this.validationErrors = options.validationErrors;
  }

  public get isRetryable(): boolean {
    return (
      this.kind === "network" ||
      this.kind === "timeout" ||
      (this.status !== undefined && this.status >= 500)
    );
  }
}

function sanitizeValidationErrors(raw: unknown): ValidationErrors | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return undefined;
  }

  const normalized: ValidationErrors = {};

  for (const [field, value] of Object.entries(raw)) {
    if (Array.isArray(value)) {
      const messages = value.filter(
        (item): item is string => typeof item === "string" && item.trim() !== ""
      );

      if (messages.length > 0) {
        normalized[field] = messages;
      }
    }
  }

  return Object.keys(normalized).length > 0 ? normalized : undefined;
}

function getSafeServerMessage(
  status: number,
  payload: BackendErrorShape | undefined
): string {
  if (
    status < 500 &&
    payload &&
    typeof payload.message === "string" &&
    payload.message.trim() !== ""
  ) {
    return payload.message;
  }

  if (status === 401) return "Authentication is required to perform this action.";
  if (status === 403) return "You do not have permission to access this resource.";
  if (status === 404) return "The requested resource was not found.";
  if (status === 422) return "Please check the submitted fields and try again.";
  if (status >= 500) return "The server encountered an error. Please try again later.";

  return "Request failed. Please try again.";
}

export function normalizeHttpError(error: unknown): HttpError {
  if (error instanceof HttpError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    if (axios.isCancel(error) || error.code === "ERR_CANCELED") {
      return new HttpError({
        kind: "unexpected",
        message: "The request was canceled.",
        code: "REQUEST_CANCELED",
      });
    }

    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return new HttpError({
        kind: "timeout",
        message: "The request timed out. Please check your connection and try again.",
        code: "TIMEOUT",
      });
    }

    if (!error.response) {
      return new HttpError({
        kind: "network",
        message:
          "Unable to reach the server. Verify the API is running and accessible.",
        code: "NETWORK_ERROR",
      });
    }

    const { status, data } = error.response;
    const payload =
      data && typeof data === "object" ? (data as BackendErrorShape) : undefined;
    const validationErrors = sanitizeValidationErrors(payload?.errors);
    const code =
      typeof payload?.code === "string" && payload.code.trim() !== ""
        ? payload.code
        : status === 422
          ? "VALIDATION_ERROR"
          : "HTTP_ERROR";

    return new HttpError({
      kind: status === 422 || validationErrors ? "validation" : "http",
      status,
      code,
      message: getSafeServerMessage(status, payload),
      validationErrors,
    });
  }

  if (error instanceof Error && error.name === "CanceledError") {
    return new HttpError({
      kind: "unexpected",
      message: "The request was canceled.",
      code: "REQUEST_CANCELED",
    });
  }

  return new HttpError({
    kind: "unexpected",
    message: "An unexpected client error occurred.",
    code: "UNEXPECTED_ERROR",
  });
}
