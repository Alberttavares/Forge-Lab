export type PwaCacheStrategy =
  | "network-first"
  | "cache-first"
  | "stale-while-revalidate"
  | "network-only";

export interface PwaIconConfig {
  readonly src: string;
  readonly sizes: string;
  readonly type: string;
  readonly purpose?: "any" | "maskable" | "monochrome";
}

export interface PwaAppleIconConfig {
  readonly url: string;
  readonly sizes: string;
  readonly type: "image/png";
}

export interface PwaIconSet {
  readonly manifest: readonly PwaIconConfig[];
  readonly appleTouchIcon: string;
  readonly appleIcons: readonly PwaAppleIconConfig[];
  readonly svgIcon: string;
}

export interface PwaRuntimeCacheRule {
  readonly id: string;
  readonly pathPrefix: string;
  readonly strategy: PwaCacheStrategy;
}

export interface PwaConfig {
  readonly enabled: boolean;
  readonly registerInDevelopment: boolean;
  readonly useDefaultIcon: boolean;
  readonly version: string;
  readonly app: {
    readonly name: string;
    readonly shortName: string;
    readonly description: string;
    readonly lang: string;
    readonly categories: readonly string[];
  };
  readonly display: {
    readonly startUrl: string;
    readonly scope: string;
    readonly mode: "standalone" | "minimal-ui" | "fullscreen" | "browser";
    readonly orientation:
      | "any"
      | "natural"
      | "portrait"
      | "portrait-primary"
      | "landscape";
    readonly backgroundColor: string;
    readonly themeColor: string;
  };
  readonly icons: {
    readonly defaultAssetPath: string;
    readonly defaultIconUrl: string;
    readonly defaultPngDirectory: string;
    readonly customAppleTouchIconPath: string;
    readonly customFaviconPath: string;
    readonly defaultIcon: PwaIconSet;
    readonly customIcons: PwaIconSet;
  };
  readonly installPrompt: {
    readonly autoShow: boolean;
    readonly showIosHint: boolean;
    readonly interceptDefaultPrompt: boolean;
    readonly dismissStorageKey: string;
  };
  readonly offline: {
    readonly fallbackUrl: string;
    readonly precacheUrls: readonly string[];
  };
  readonly cache: {
    readonly prefix: string;
    readonly neverCachePathPrefixes: readonly string[];
    readonly runtimeRules: readonly PwaRuntimeCacheRule[];
  };
  readonly update: {
    readonly skipWaitingOnInstall: boolean;
    readonly autoCheckIntervalMs: number | null;
  };
}

export type ServiceWorkerRegistrationState =
  | "idle"
  | "disabled"
  | "unsupported"
  | "registering"
  | "registered"
  | "updating"
  | "error";

export type PwaInstallOutcome = "accepted" | "dismissed" | "unavailable";

export interface PwaSnapshot {
  readonly enabled: boolean;
  readonly isOnline: boolean;
  readonly canInstall: boolean;
  readonly isInstalled: boolean;
  readonly isIosInstallable: boolean;
  readonly isInstallDismissed: boolean;
  readonly updateAvailable: boolean;
  readonly registrationState: ServiceWorkerRegistrationState;
  readonly lastError: string | null;
}

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: readonly string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}
