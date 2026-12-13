import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  buildPwaMetadata,
  buildWebAppManifest,
  resolvePwaConfig,
} from "./pwa.config";

describe("pwa.config", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON;
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("uses the Forge Lab default icon (LAB..svg + derived PNGs including iOS 180x180) when NEXT_PUBLIC_PWA_USE_DEFAULT_ICON is unset, true, or malformed", () => {
    const defaultConfig = resolvePwaConfig();
    expect(defaultConfig.useDefaultIcon).toBe(true);
    expect(defaultConfig.icons.defaultAssetPath).toBe(
      "src/modules/pwa/assets/LAB..svg"
    );

    const manifest = buildWebAppManifest(defaultConfig);
    expect(manifest.name).toBe("Forge Lab");
    expect(manifest.short_name).toBe("Forge Lab");
    expect(manifest.start_url).toBe("/");
    expect(manifest.scope).toBe("/");
    expect(manifest.display).toBe("standalone");
    expect(manifest.icons).toEqual([
      {
        src: "/pwa-default-icons/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/pwa-default-icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-default-icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-default-icons/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ]);

    const metadata = buildPwaMetadata(defaultConfig);
    expect(metadata.appleWebApp).toEqual({
      capable: true,
      statusBarStyle: "default",
      title: "Forge Lab",
    });
    expect(metadata.other).toEqual({
      "apple-mobile-web-app-capable": "yes",
    });
    expect(metadata.icons).toEqual({
      icon: expect.arrayContaining([
        { url: "/pwa-default-icons/icon.svg", type: "image/svg+xml" },
        {
          url: "/pwa-default-icons/icon-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      ]),
      apple: [
        {
          url: "/pwa-default-icons/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
        {
          url: "/pwa-default-icons/apple-touch-icon-167x167.png",
          sizes: "167x167",
          type: "image/png",
        },
        {
          url: "/pwa-default-icons/apple-touch-icon-152x152.png",
          sizes: "152x152",
          type: "image/png",
        },
      ],
    });

    process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON = "true";
    expect(resolvePwaConfig().useDefaultIcon).toBe(true);

    process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON = "invalid-value";
    expect(resolvePwaConfig().useDefaultIcon).toBe(true);
  });

  it("uses custom user icons in /icons/ (including custom apple-touch-icon.png) when NEXT_PUBLIC_PWA_USE_DEFAULT_ICON is false", () => {
    process.env.NEXT_PUBLIC_PWA_USE_DEFAULT_ICON = "false";

    const config = resolvePwaConfig();
    expect(config.useDefaultIcon).toBe(false);

    const manifest = buildWebAppManifest(config);
    expect(manifest.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          src: "/icons/icon-192x192.png",
          sizes: "192x192",
          type: "image/png",
          purpose: "any",
        }),
        expect.objectContaining({
          src: "/icons/icon-512x512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "any",
        }),
        expect.objectContaining({
          src: "/icons/icon-maskable-512x512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        }),
      ])
    );

    const metadata = buildPwaMetadata(config);
    expect(metadata.icons).toEqual({
      icon: expect.arrayContaining([
        { url: "/icons/icon.svg", type: "image/svg+xml" },
        {
          url: "/icons/icon-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
      ]),
      apple: [
        {
          url: "/icons/apple-touch-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
        {
          url: "/icons/apple-touch-icon-167x167.png",
          sizes: "167x167",
          type: "image/png",
        },
        {
          url: "/icons/apple-touch-icon-152x152.png",
          sizes: "152x152",
          type: "image/png",
        },
      ],
    });
  });

  it("allows enabling or disabling PWA through environment variables", () => {
    process.env.NEXT_PUBLIC_PWA_ENABLED = "false";
    process.env.NEXT_PUBLIC_PWA_DEV = "true";

    const config = resolvePwaConfig();

    expect(config.enabled).toBe(false);
    expect(config.registerInDevelopment).toBe(true);
  });
});
