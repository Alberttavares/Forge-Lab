import { AxiosError, AxiosHeaders } from "axios";
import { describe, expect, it } from "vitest";
import { HttpError, normalizeHttpError } from "./http-error";

describe("normalizeHttpError", () => {
  it("normalizes timeout Axios errors", () => {
    const axiosError = new AxiosError(
      "timeout of 5000ms exceeded",
      "ECONNABORTED"
    );

    const normalized = normalizeHttpError(axiosError);

    expect(normalized).toBeInstanceOf(HttpError);
    expect(normalized.kind).toBe("timeout");
    expect(normalized.code).toBe("TIMEOUT");
    expect(normalized.isRetryable).toBe(true);
  });

  it("normalizes network Axios errors without exposing internals", () => {
    const axiosError = new AxiosError("Network Error", "ERR_NETWORK");

    const normalized = normalizeHttpError(axiosError);

    expect(normalized.kind).toBe("network");
    expect(normalized.code).toBe("NETWORK_ERROR");
    expect(normalized.isRetryable).toBe(true);
  });

  it("normalizes 422 validation responses preserving field errors", () => {
    const axiosError = new AxiosError(
      "Request failed with status code 422",
      "ERR_BAD_REQUEST",
      undefined,
      undefined,
      {
        status: 422,
        statusText: "Unprocessable Entity",
        headers: {},
        config: { headers: new AxiosHeaders() },
        data: {
          success: false,
          message: "The email field is required.",
          code: "VALIDATION_ERROR",
          errors: {
            email: ["The email field is required."],
          },
        },
      }
    );

    const normalized = normalizeHttpError(axiosError);

    expect(normalized.kind).toBe("validation");
    expect(normalized.status).toBe(422);
    expect(normalized.code).toBe("VALIDATION_ERROR");
    expect(normalized.validationErrors).toEqual({
      email: ["The email field is required."],
    });
    expect(normalized.isRetryable).toBe(false);
  });

  it("hides raw 500 backend messages to avoid leaking sensitive internals", () => {
    const axiosError = new AxiosError(
      "Request failed with status code 500",
      "ERR_BAD_RESPONSE",
      undefined,
      undefined,
      {
        status: 500,
        statusText: "Internal Server Error",
        headers: {},
        config: { headers: new AxiosHeaders() },
        data: {
          message: "SQLSTATE[HY000]: sensitive internal trace",
        },
      }
    );

    const normalized = normalizeHttpError(axiosError);

    expect(normalized.kind).toBe("http");
    expect(normalized.status).toBe(500);
    expect(normalized.message).not.toContain("SQLSTATE");
    expect(normalized.isRetryable).toBe(true);
  });

  it("normalizes canceled Axios requests", () => {
    const axiosError = new AxiosError("canceled", "ERR_CANCELED");

    const normalized = normalizeHttpError(axiosError);

    expect(normalized.kind).toBe("unexpected");
    expect(normalized.code).toBe("REQUEST_CANCELED");
  });
});
