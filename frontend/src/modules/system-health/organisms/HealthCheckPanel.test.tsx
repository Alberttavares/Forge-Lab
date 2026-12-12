import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { AppProviders } from "@/app/providers";
import { HttpError } from "@/infrastructure/http";
import { MockHttpClient } from "@/infrastructure/mocks";
import { mockHealthCheckResult } from "../mocks/health.mock";
import { HttpHealthService } from "../services/health-service";
import { HealthCheckPanel } from "./HealthCheckPanel";

describe("HealthCheckPanel", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
  });

  it("renders idle state and transitions through loading to success using an injected MockHttpClient", async () => {
    const mockHttpClient = new MockHttpClient().enqueueResponse({
      success: true,
      message: mockHealthCheckResult.message,
      data: mockHealthCheckResult.data,
    });
    const healthService = new HttpHealthService(mockHttpClient);

    render(
      <AppProviders services={{ healthService }}>
        <HealthCheckPanel />
      </AppProviders>
    );

    expect(screen.getByText("No health check executed yet")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Check API Health" }));

    await waitFor(() => {
      expect(screen.getByText("Connection verified")).toBeInTheDocument();
    });

    expect(screen.getByText(mockHealthCheckResult.data.service)).toBeInTheDocument();
    expect(screen.getByText(mockHealthCheckResult.data.version)).toBeInTheDocument();
    expect(mockHttpClient.requests).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByText("No health check executed yet")).toBeInTheDocument();
  });

  it("renders error feedback when the injected service fails with HttpError", async () => {
    const mockHttpClient = new MockHttpClient().enqueueError(
      new HttpError({
        kind: "network",
        message: "Unable to reach the server.",
        code: "NETWORK_ERROR",
      })
    );
    const healthService = new HttpHealthService(mockHttpClient);

    render(
      <AppProviders services={{ healthService }}>
        <HealthCheckPanel />
      </AppProviders>
    );

    fireEvent.click(screen.getByRole("button", { name: "Check API Health" }));

    await waitFor(() => {
      expect(screen.getByText("Backend connection failed")).toBeInTheDocument();
    });

    expect(screen.getByText("Unable to reach the server.")).toBeInTheDocument();
  });

  it("shows loading skeleton and disables action button while request is pending", async () => {
    let resolvePending: () => void = () => {};
    const pendingService = {
      checkHealth: () =>
        new Promise<typeof mockHealthCheckResult>((resolve) => {
          resolvePending = () => resolve(mockHealthCheckResult);
        }),
    };

    render(
      <AppProviders services={{ healthService: pendingService }}>
        <HealthCheckPanel />
      </AppProviders>
    );

    fireEvent.click(screen.getByRole("button", { name: "Check API Health" }));

    expect(screen.getByRole("status", { name: "Loading health status" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Checking API..." })).toBeDisabled();

    resolvePending();

    await waitFor(() => {
      expect(screen.getByText("Connection verified")).toBeInTheDocument();
    });
  });
});
