import type { PwaInstallOutcome, PwaSnapshot } from "../types/pwa.types";

export interface PwaServiceContract {
  getSnapshot(): PwaSnapshot;
  subscribe(listener: (snapshot: PwaSnapshot) => void): () => void;
  initialize(): Promise<void>;
  promptInstall(): Promise<PwaInstallOutcome>;
  dismissInstallPrompt(): void;
  applyUpdate(): Promise<void>;
  checkForUpdates(): Promise<void>;
  dispose(): void;
}
