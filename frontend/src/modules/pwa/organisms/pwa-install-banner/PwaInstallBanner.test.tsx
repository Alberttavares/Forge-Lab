import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppProviders } from "@/app/providers";
import { MockPwaService } from "../../mocks/mock-pwa.service";

describe("PwaInstallBanner", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:8000";
  });

  it("stays hidden when online and no install or update action is active", () => {
    const pwaService = new MockPwaService();

    render(
      <AppProviders services={{ pwaService }}>
        <div />
      </AppProviders>
    );

    expect(screen.queryByText(/Instalar/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Sem conexão/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Atualização disponível/i)).not.toBeInTheDocument();
  });

  it("renders install prompt when canInstall is true and triggers promptInstall", async () => {
    const pwaService = new MockPwaService({ canInstall: true });
    const promptSpy = vi.spyOn(pwaService, "promptInstall");

    render(
      <AppProviders services={{ pwaService }}>
        <div />
      </AppProviders>
    );

    expect(screen.getByText("Instalar Forge Lab")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Instalar" }));
    expect(promptSpy).toHaveBeenCalledTimes(1);
  });

  it("renders iOS Safari instructions when isIosInstallable is true", () => {
    const pwaService = new MockPwaService({ isIosInstallable: true });

    render(
      <AppProviders services={{ pwaService }}>
        <div />
      </AppProviders>
    );

    expect(screen.getByText("Instalar no iOS")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Entendi" }));
    expect(screen.queryByText("Instalar no iOS")).not.toBeInTheDocument();
  });

  it("renders update prompt and triggers applyUpdate", () => {
    const pwaService = new MockPwaService({ updateAvailable: true });
    const updateSpy = vi.spyOn(pwaService, "applyUpdate");

    render(
      <AppProviders services={{ pwaService }}>
        <div />
      </AppProviders>
    );

    expect(screen.getByText("Atualização disponível")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Atualizar" }));
    expect(updateSpy).toHaveBeenCalledTimes(1);
  });

  it("renders offline indicator when connection is lost", () => {
    const pwaService = new MockPwaService({ isOnline: false });

    render(
      <AppProviders services={{ pwaService }}>
        <div />
      </AppProviders>
    );

    expect(screen.getAllByText("Sem conexão").length).toBeGreaterThan(0);
  });
});
