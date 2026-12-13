import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { AppProviders } from "@/app/providers";
import { MockHttpClient } from "@/infrastructure/mocks";
import { BrowserPwaService, MockPwaService } from "@/modules/pwa";
import { useServices } from "./service-provider";

function ServiceConsumer() {
  const { httpClient, pwaService } = useServices();

  return (
    <div>
      <span>
        {httpClient instanceof MockHttpClient ? "mock-client" : "axios-client"}
      </span>
      <span>
        {pwaService instanceof MockPwaService ? "mock-pwa" : "browser-pwa"}
      </span>
      <span>
        {pwaService instanceof BrowserPwaService ? "is-browser" : "not-browser"}
      </span>
    </div>
  );
}

describe("ServiceProvider", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
  });

  it("provides the default AxiosHttpClient and BrowserPwaService implementations", () => {
    render(
      <AppProviders>
        <ServiceConsumer />
      </AppProviders>
    );

    expect(screen.getByText("axios-client")).toBeInTheDocument();
    expect(screen.getByText("browser-pwa")).toBeInTheDocument();
    expect(screen.getByText("is-browser")).toBeInTheDocument();
  });

  it("mounts without NEXT_PUBLIC_API_URL during frontend-only static rendering", () => {
    delete process.env.NEXT_PUBLIC_API_URL;

    render(
      <AppProviders>
        <ServiceConsumer />
      </AppProviders>
    );

    expect(screen.getByText("axios-client")).toBeInTheDocument();
    expect(screen.getByText("browser-pwa")).toBeInTheDocument();
  });

  it("allows replacing HttpClient and PwaService with mocks in tests", () => {
    const mockHttpClient = new MockHttpClient();
    const mockPwaService = new MockPwaService();

    render(
      <AppProviders
        services={{ httpClient: mockHttpClient, pwaService: mockPwaService }}
      >
        <ServiceConsumer />
      </AppProviders>
    );

    expect(screen.getByText("mock-client")).toBeInTheDocument();
    expect(screen.getByText("mock-pwa")).toBeInTheDocument();
  });
});
