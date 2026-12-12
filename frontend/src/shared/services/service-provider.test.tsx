import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { AppProviders } from "@/app/providers";
import { MockHttpClient } from "@/infrastructure/mocks";
import { useServices } from "./service-provider";

function ServiceConsumer() {
  const { httpClient } = useServices();

  return (
    <span>
      {httpClient instanceof MockHttpClient ? "mock-client" : "axios-client"}
    </span>
  );
}

describe("ServiceProvider", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
  });

  it("provides the default AxiosHttpClient implementation", () => {
    render(
      <AppProviders>
        <ServiceConsumer />
      </AppProviders>
    );

    expect(screen.getByText("axios-client")).toBeInTheDocument();
  });

  it("allows replacing HttpClient with MockHttpClient in tests", () => {
    const mockHttpClient = new MockHttpClient();

    render(
      <AppProviders services={{ httpClient: mockHttpClient }}>
        <ServiceConsumer />
      </AppProviders>
    );

    expect(screen.getByText("mock-client")).toBeInTheDocument();
  });
});
