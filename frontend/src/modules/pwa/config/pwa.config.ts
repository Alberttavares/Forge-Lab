import type { Metadata, MetadataRoute } from "next";
import { themeTokens } from "@/styles/theme/tokens";
import type {
  PwaAppleIconConfig,
  PwaConfig,
  PwaIconSet,
} from "../types/pwa.types";

const DEFAULT_PNG_BASE_URL = "/pwa-default-icons";
const DEFAULT_ICON_ROUTE_URL = `${DEFAULT_PNG_BASE_URL}/icon.svg`;

function createAppleIcons(baseUrl: string): readonly PwaAppleIconConfig[] {
  return [
    {
      url: `${baseUrl}/apple-touch-icon.png`,
      sizes: "180x180",
      type: "image/png",
    },
    {
      url: `${baseUrl}/apple-touch-icon-167x167.png`,
      sizes: "167x167",
      type: "image/png",
    },
    {
      url: `${baseUrl}/apple-touch-icon-152x152.png`,
      sizes: "152x152",
      type: "image/png",
    },
  ];
}

function parseBooleanEnv(
  rawValue: string | undefined,
  defaultValue: boolean
): boolean {
  const normalized = rawValue?.trim().toLowerCase();

  if (!normalized) {
    return defaultValue;
  }

  if (normalized === "true") {
    return true;
  }

  if (normalized === "false") {
    return false;
  }

  return defaultValue;
}

const DEFAULT_ICON_SET: PwaIconSet = {
  manifest: [
    {
      src: DEFAULT_ICON_ROUTE_URL,
      sizes: "any",
      type: "image/svg+xml",
      purpose: "any",
    },
    {
      src: `${DEFAULT_PNG_BASE_URL}/icon-192x192.png`,
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: `${DEFAULT_PNG_BASE_URL}/icon-512x512.png`,
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
    {
      src: `${DEFAULT_PNG_BASE_URL}/icon-maskable-512x512.png`,
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
  appleTouchIcon: `${DEFAULT_PNG_BASE_URL}/apple-touch-icon.png`,
  appleIcons: createAppleIcons(DEFAULT_PNG_BASE_URL),
  svgIcon: DEFAULT_ICON_ROUTE_URL,
};

const CUSTOM_ICON_SET: PwaIconSet = {
  manifest: [
    {
      src: "/icons/icon-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icons/icon-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icons/icon-maskable-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
  appleTouchIcon: "/icons/apple-touch-icon.png",
  appleIcons: createAppleIcons("/icons"),
  svgIcon: "/icons/icon.svg",
};

export const DEFAULT_PWA_CONFIG: PwaConfig = {
  enabled: true,
  registerInDevelopment: false,
  useDefaultIcon: true,
  version: "1.0.8",
  app: {
    name: "Forge Lab",
    shortName: "Forge Lab",
    description:
      "Template full stack modular com Laravel REST API e Next.js App Router pronto para Progressive Web App.",
    lang: "pt-BR",
    categories: ["developer", "productivity", "utilities"],
  },
  display: {
    startUrl: "/",
    scope: "/",
    mode: "standalone",
    orientation: "portrait-primary",
    backgroundColor: themeTokens.colors.background,
    themeColor: themeTokens.colors.textPrimary,
  },
  icons: {
    defaultAssetPath: "src/modules/pwa/assets/LAB..svg",
    defaultIconUrl: DEFAULT_ICON_ROUTE_URL,
    defaultPngDirectory: "src/modules/pwa/assets/default-icons",
    customAppleTouchIconPath: "public/icons/apple-touch-icon.png",
    customFaviconPath: "public/icons/favicon.ico",
    defaultIcon: DEFAULT_ICON_SET,
    customIcons: CUSTOM_ICON_SET,
  },
  installPrompt: {
    autoShow: true,
    showIosHint: true,
    interceptDefaultPrompt: true,
    dismissStorageKey: "forge_lab_pwa_install_dismissed",
  },
  offline: {
    fallbackUrl: "/offline",
    precacheUrls: ["/", "/offline"],
  },
  cache: {
    prefix: "forge-lab",
    neverCachePathPrefixes: [
      "/api/",
      "/sanctum/",
      "/oauth/",
      "/auth/",
      "/_next/webpack-hmr",
    ],
    runtimeRules: [
      {
        id: "next-static",
        pathPrefix: "/_next/static/",
        strategy: "cache-first",
      },
      {
        id: "public-icons",
        pathPrefix: "/icons/",
        strategy: "stale-while-revalidate",
      },
      {
        id: "default-pwa-icons",
        pathPrefix: `${DEFAULT_PNG_BASE_URL}/`,
        strategy: "stale-while-revalidate",
      },
      {
        id: "root-apple-touch-icon",
        pathPrefix: "/apple-touch-icon.png",
        strategy: "stale-while-revalidate",
      },
      {
        id: "root-favicon",
        pathPrefix: "/favicon.ico",
        strategy: "stale-while-revalidate",
      },
    ],
  },
  update: {
    skipWaitingOnInstall: false,
    autoCheckIntervalMs: 60 * 60 * 1000,
  },
};

export function getActivePwaIcons(config: PwaConfig): PwaIconSet {
  return config.useDefaultIcon
    ? config.icons.defaultIcon
    : config.icons.customIcons;
}

export function resolvePwaConfig(
  overrides?: Partial<PwaConfig>
): PwaConfig {
  const envEnabled = parseBooleanEnv(
    process.env.NEXT_PUBLIC_PWA_ENABLED,
    DEFAULT_PWA_CONFIG.enabled
  );
  const envDevEnabled = parseBooleanEnv(
    process.env.NEXT_PUBLIC_PWA_DEV,
    DEFAULT_PWA_CONFIG.registerInDevelopment
  );
  const envUseDefaultIcon = parseBooleanEnv(
    process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON,
    DEFAULT_PWA_CONFIG.useDefaultIcon
  );

  const merged: PwaConfig = {
    ...DEFAULT_PWA_CONFIG,
    enabled: overrides?.enabled ?? envEnabled,
    registerInDevelopment: overrides?.registerInDevelopment ?? envDevEnabled,
    useDefaultIcon: overrides?.useDefaultIcon ?? envUseDefaultIcon,
    ...overrides,
  };

  const activeIcons = getActivePwaIcons(merged);
  const activeIconUrls = [
    activeIcons.svgIcon,
    ...activeIcons.manifest.map((icon) => icon.src),
    ...activeIcons.appleIcons.map((icon) => icon.url),
  ];

  const basePrecache = overrides?.offline?.precacheUrls ?? merged.offline.precacheUrls;

  return {
    ...merged,
    offline: {
      ...merged.offline,
      precacheUrls: Array.from(new Set([...basePrecache, ...activeIconUrls])),
    },
  };
}

export const pwaConfig: PwaConfig = resolvePwaConfig();

export function buildWebAppManifest(
  config: PwaConfig = resolvePwaConfig()
): MetadataRoute.Manifest {
  const activeIcons = getActivePwaIcons(config);

  return {
    name: config.app.name,
    short_name: config.app.shortName,
    description: config.app.description,
    lang: config.app.lang,
    categories: [...config.app.categories],
    start_url: config.display.startUrl,
    scope: config.display.scope,
    display: config.display.mode,
    orientation: config.display.orientation,
    background_color: config.display.backgroundColor,
    theme_color: config.display.themeColor,
    icons: activeIcons.manifest.map((icon) => ({
      src: icon.src,
      sizes: icon.sizes,
      type: icon.type,
      purpose: icon.purpose,
    })),
  };
}

export function buildPwaMetadata(
  config: PwaConfig = resolvePwaConfig()
): Metadata {
  const activeIcons = getActivePwaIcons(config);
  const iconEntries = [
    { url: activeIcons.svgIcon, type: "image/svg+xml" },
    ...activeIcons.manifest
      .filter((icon) => icon.src !== activeIcons.svgIcon)
      .map((icon) => ({
        url: icon.src,
        sizes: icon.sizes,
        type: icon.type,
      })),
    { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
  ];

  return {
    title: config.app.name,
    description: config.app.description,
    ...(config.enabled
      ? {
          manifest: "/manifest.webmanifest",
          appleWebApp: {
            capable: true,
            statusBarStyle: "default",
            title: config.app.shortName,
          },
          other: {
            "apple-mobile-web-app-capable": "yes",
          },
        }
      : {}),
    icons: {
      icon: iconEntries,
      apple: activeIcons.appleIcons.map((icon) => ({
        url: icon.url,
        sizes: icon.sizes,
        type: icon.type,
      })),
    },
  };
}
