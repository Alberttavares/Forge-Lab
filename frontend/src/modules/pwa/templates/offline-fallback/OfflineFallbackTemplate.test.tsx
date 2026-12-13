import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { AppProviders } from "@/app/providers";
import { MockPwaService } from "../../mocks/mock-pwa.service";
import { OfflineFallbackTemplate } from "./OfflineFallbackTemplate";

describe("OfflineFallbackTemplate", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
  });

  it("shows offline guidance and reacts when connection recovers", () => {
    const pwaService = new MockPwaService({ isOnline: false });

    render(
      <AppProviders services={{ pwaService }}>
        <OfflineFallbackTemplate />
      </AppProviders>
    );

    expect(screen.getByText("Você está offline")).toBeInTheDocument();
    expect(
      screen.getByText("Sem conexão com a internet")
    ).toBeInTheDocument();

    act(() => {
      pwaService.emitSnapshot({ isOnline: true });
    });

    expect(screen.getByText("Conexão restabelecida")).toBeInTheDocument();
    expect(
      screen.getByText("Conexão com a internet restabelecida")
    ).toBeInTheDocument();
  });
});
