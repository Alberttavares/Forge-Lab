import { resolvePwaConfig } from "../config/pwa.config";
import type { PwaServiceContract } from "../contracts/pwa-service.contract";
import type {
  BeforeInstallPromptEvent,
  PwaConfig,
  PwaInstallOutcome,
  PwaSnapshot,
} from "../types/pwa.types";

interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

function detectStandalone(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const nav = window.navigator as NavigatorWithStandalone;
  if (nav.standalone === true) {
    return true;
  }

  if (typeof window.matchMedia === "function") {
    return window.matchMedia("(display-mode: standalone)").matches;
  }

  return false;
}

function detectIosSafari(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const ua = window.navigator.userAgent;
  const isIosDevice =
    /iPad|iPhone|iPod/.test(ua) ||
    (window.navigator.platform === "MacIntel" &&
      window.navigator.maxTouchPoints > 1);

  if (!isIosDevice) {
    return false;
  }

  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  return isSafari;
}

function readDismissedFlag(storageKey: string): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return window.localStorage.getItem(storageKey) === "true";
  } catch {
    return false;
  }
}

function writeDismissedFlag(storageKey: string): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, "true");
  } catch {
    // Storage unavailable (private mode or blocked storage)
  }
}

export class BrowserPwaService implements PwaServiceContract {
  private readonly config: PwaConfig;
  private snapshot: PwaSnapshot;
  private readonly listeners = new Set<(snapshot: PwaSnapshot) => void>();
  private deferredInstallEvent: BeforeInstallPromptEvent | null = null;
  private registration: ServiceWorkerRegistration | null = null;
  private initialized = false;
  private refreshingForUpdate = false;
  private updateCheckTimer: ReturnType<typeof setInterval> | null = null;
  private cleanupFns: Array<() => void> = [];

  constructor(config: PwaConfig = resolvePwaConfig()) {
    this.config = config;
    const isInstalled = detectStandalone();
    const isIosInstallable =
      config.enabled &&
      config.installPrompt.showIosHint &&
      !isInstalled &&
      detectIosSafari();

    this.snapshot = {
      enabled: config.enabled,
      isOnline:
        typeof navigator !== "undefined" ? navigator.onLine !== false : true,
      canInstall: false,
      isInstalled,
      isIosInstallable,
      isInstallDismissed: readDismissedFlag(
        config.installPrompt.dismissStorageKey
      ),
      updateAvailable: false,
      registrationState: config.enabled ? "idle" : "disabled",
      lastError: null,
    };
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

  private updateSnapshot(patch: Partial<PwaSnapshot>): void {
    this.snapshot = { ...this.snapshot, ...patch };
    for (const listener of this.listeners) {
      listener(this.snapshot);
    }
  }

  public async initialize(): Promise<void> {
    if (this.initialized || typeof window === "undefined") {
      return;
    }

    this.initialized = true;
    this.bindBrowserEvents();

    if (!this.config.enabled) {
      this.updateSnapshot({ enabled: false, registrationState: "disabled" });
      await this.unregisterExistingWorkers();
      return;
    }

    if (!("serviceWorker" in navigator)) {
      this.updateSnapshot({ registrationState: "unsupported" });
      return;
    }

    const isDev = process.env.NODE_ENV === "development";
    if (isDev && !this.config.registerInDevelopment) {
      this.updateSnapshot({ registrationState: "idle" });
      return;
    }

    await this.registerServiceWorker();
  }

  private bindBrowserEvents(): void {
    const handleOnline = () => {
      this.updateSnapshot({ isOnline: true });
    };

    const handleOffline = () => {
      this.updateSnapshot({ isOnline: false });
    };

    const handleBeforeInstallPrompt = (event: Event) => {
      if (!this.config.enabled) {
        return;
      }

      const installEvent = event as BeforeInstallPromptEvent;
      if (this.config.installPrompt.interceptDefaultPrompt) {
        installEvent.preventDefault();
      }

      this.deferredInstallEvent = installEvent;
      this.updateSnapshot({ canInstall: true });
    };

    const handleAppInstalled = () => {
      this.deferredInstallEvent = null;
      this.updateSnapshot({
        canInstall: false,
        isInstalled: true,
        isIosInstallable: false,
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    this.cleanupFns.push(() => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    });
  }

  private async unregisterExistingWorkers(): Promise<void> {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((reg) => reg.unregister()));
    } catch {
      // Safe fallback when Service Worker storage is unavailable
    }
  }

  private async registerServiceWorker(): Promise<void> {
    this.updateSnapshot({ registrationState: "registering", lastError: null });

    try {
      const registration = await navigator.serviceWorker.register("/sw.js", {
        scope: this.config.display.scope,
        updateViaCache: "none",
      });

      this.registration = registration;
      this.observeRegistrationUpdates(registration);

      this.updateSnapshot({
        registrationState: "registered",
        updateAvailable: Boolean(registration.waiting),
      });

      if (this.config.update.autoCheckIntervalMs) {
        this.updateCheckTimer = setInterval(() => {
          void this.checkForUpdates();
        }, this.config.update.autoCheckIntervalMs);
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Falha ao registrar Service Worker.";
      this.updateSnapshot({
        registrationState: "error",
        lastError: message,
      });
    }
  }

  private observeRegistrationUpdates(
    registration: ServiceWorkerRegistration
  ): void {
    const handleUpdateFound = () => {
      const installing = registration.installing;
      if (!installing) {
        return;
      }

      installing.addEventListener("statechange", () => {
        if (
          installing.state === "installed" &&
          navigator.serviceWorker.controller
        ) {
          this.updateSnapshot({ updateAvailable: true });
        }
      });
    };

    const handleControllerChange = () => {
      if (this.refreshingForUpdate) {
        window.location.reload();
      }
    };

    registration.addEventListener("updatefound", handleUpdateFound);
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      handleControllerChange
    );

    this.cleanupFns.push(() => {
      registration.removeEventListener("updatefound", handleUpdateFound);
      navigator.serviceWorker.removeEventListener(
        "controllerchange",
        handleControllerChange
      );
    });
  }

  public async promptInstall(): Promise<PwaInstallOutcome> {
    if (!this.config.enabled || !this.deferredInstallEvent) {
      return "unavailable";
    }

    const promptEvent = this.deferredInstallEvent;
    this.deferredInstallEvent = null;

    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;

    if (choice.outcome === "accepted") {
      this.updateSnapshot({ canInstall: false, isInstalled: true });
      return "accepted";
    }

    writeDismissedFlag(this.config.installPrompt.dismissStorageKey);
    this.updateSnapshot({ canInstall: false, isInstallDismissed: true });
    return "dismissed";
  }

  public dismissInstallPrompt(): void {
    writeDismissedFlag(this.config.installPrompt.dismissStorageKey);
    this.updateSnapshot({ isInstallDismissed: true });
  }

  public async applyUpdate(): Promise<void> {
    const waitingWorker = this.registration?.waiting;
    if (!waitingWorker) {
      return;
    }

    this.refreshingForUpdate = true;
    this.updateSnapshot({
      registrationState: "updating",
      updateAvailable: false,
    });
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  }

  public async checkForUpdates(): Promise<void> {
    if (!this.registration) {
      return;
    }

    try {
      await this.registration.update();
    } catch {
      // Offline or transient update check failure is non-fatal
    }
  }

  public dispose(): void {
    for (const cleanup of this.cleanupFns) {
      cleanup();
    }
    this.cleanupFns = [];

    if (this.updateCheckTimer) {
      clearInterval(this.updateCheckTimer);
      this.updateCheckTimer = null;
    }

    this.listeners.clear();
    this.initialized = false;
  }
}
