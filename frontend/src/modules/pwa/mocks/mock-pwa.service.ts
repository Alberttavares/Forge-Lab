import type { PwaServiceContract } from "../contracts/pwa-service.contract";
import type { PwaInstallOutcome, PwaSnapshot } from "../types/pwa.types";

const INITIAL_MOCK_SNAPSHOT: PwaSnapshot = {
  enabled: true,
  isOnline: true,
  canInstall: false,
  isInstalled: false,
  isIosInstallable: false,
  isInstallDismissed: false,
  updateAvailable: false,
  registrationState: "registered",
  lastError: null,
};

export class MockPwaService implements PwaServiceContract {
  private snapshot: PwaSnapshot;
  private listeners = new Set<(snapshot: PwaSnapshot) => void>();
  private nextInstallOutcome: PwaInstallOutcome = "accepted";

  constructor(initialSnapshot: Partial<PwaSnapshot> = {}) {
    this.snapshot = { ...INITIAL_MOCK_SNAPSHOT, ...initialSnapshot };
  }

  public getSnapshot(): PwaSnapshot {
    return this.snapshot;
  }

  public subscribe(listener: (snapshot: PwaSnapshot) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public emitSnapshot(patch: Partial<PwaSnapshot>): void {
    this.snapshot = { ...this.snapshot, ...patch };
    for (const listener of this.listeners) {
      listener(this.snapshot);
    }
  }

  public setNextInstallOutcome(outcome: PwaInstallOutcome): void {
    this.nextInstallOutcome = outcome;
  }

  public async initialize(): Promise<void> {
    // No-op in tests unless driven explicitly.
  }

  public async promptInstall(): Promise<PwaInstallOutcome> {
    if (!this.snapshot.canInstall) {
      return "unavailable";
    }

    if (this.nextInstallOutcome === "accepted") {
      this.emitSnapshot({ canInstall: false, isInstalled: true });
    } else {
      this.emitSnapshot({ canInstall: false, isInstallDismissed: true });
    }

    return this.nextInstallOutcome;
  }

  public dismissInstallPrompt(): void {
    this.emitSnapshot({ isInstallDismissed: true });
  }

  public async applyUpdate(): Promise<void> {
    this.emitSnapshot({ updateAvailable: false, registrationState: "registered" });
  }

  public async checkForUpdates(): Promise<void> {
    // No-op in tests.
  }

  public dispose(): void {
    this.listeners.clear();
  }
}
