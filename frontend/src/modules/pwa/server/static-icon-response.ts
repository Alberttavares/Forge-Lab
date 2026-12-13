import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { DEFAULT_PWA_CONFIG, resolvePwaConfig } from "../config/pwa.config";

interface ActiveIconFileOptions {
  readonly defaultFileName: string;
  readonly customRelativePath: (customPaths: {
    readonly customAppleTouchIconPath: string;
    readonly customFaviconPath: string;
  }) => string;
  readonly contentType: string;
  readonly cacheControl: string;
  readonly notFoundMessage: string;
}

const DEFAULT_ASSET_FILES: Readonly<
  Record<string, { readonly relativePath: string; readonly contentType: string }>
> = {
  "icon.svg": {
    relativePath: DEFAULT_PWA_CONFIG.icons.defaultAssetPath,
    contentType: "image/svg+xml; charset=utf-8",
  },
  "apple-touch-icon.png": {
    relativePath: path.join(
      DEFAULT_PWA_CONFIG.icons.defaultPngDirectory,
      "apple-touch-icon.png"
    ),
    contentType: "image/png",
  },
  "apple-touch-icon-167x167.png": {
    relativePath: path.join(
      DEFAULT_PWA_CONFIG.icons.defaultPngDirectory,
      "apple-touch-icon-167x167.png"
    ),
    contentType: "image/png",
  },
  "apple-touch-icon-152x152.png": {
    relativePath: path.join(
      DEFAULT_PWA_CONFIG.icons.defaultPngDirectory,
      "apple-touch-icon-152x152.png"
    ),
    contentType: "image/png",
  },
  "icon-192x192.png": {
    relativePath: path.join(
      DEFAULT_PWA_CONFIG.icons.defaultPngDirectory,
      "icon-192x192.png"
    ),
    contentType: "image/png",
  },
  "icon-512x512.png": {
    relativePath: path.join(
      DEFAULT_PWA_CONFIG.icons.defaultPngDirectory,
      "icon-512x512.png"
    ),
    contentType: "image/png",
  },
  "icon-maskable-512x512.png": {
    relativePath: path.join(
      DEFAULT_PWA_CONFIG.icons.defaultPngDirectory,
      "icon-maskable-512x512.png"
    ),
    contentType: "image/png",
  },
};

export function getDefaultPwaIconParams(): Array<{ icon: string }> {
  return Object.keys(DEFAULT_ASSET_FILES).map((icon) => ({ icon }));
}

export function buildDefaultAssetResponse(icon: string): Response {
  const entry = Object.prototype.hasOwnProperty.call(DEFAULT_ASSET_FILES, icon)
    ? DEFAULT_ASSET_FILES[icon]
    : undefined;

  if (!entry) {
    return new Response("Not Found", { status: 404 });
  }

  const assetPath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    entry.relativePath
  );

  if (!existsSync(assetPath)) {
    return new Response("Default PWA icon not found", { status: 404 });
  }

  return new Response(readFileSync(assetPath), {
    status: 200,
    headers: {
      "Content-Type": entry.contentType,
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}

/**
 * Serves the active default or custom static icon binary without falling back
 * to Forge Lab branding when custom icons are selected.
 */
export function buildActiveIconFileResponse(
  options: ActiveIconFileOptions
): Response {
  const config = resolvePwaConfig();
  const relativePath = config.useDefaultIcon
    ? path.join(config.icons.defaultPngDirectory, options.defaultFileName)
    : options.customRelativePath(config.icons);

  const assetPath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    relativePath
  );

  if (!existsSync(assetPath)) {
    return new Response(options.notFoundMessage, { status: 404 });
  }

  return new Response(readFileSync(assetPath), {
    status: 200,
    headers: {
      "Content-Type": options.contentType,
      "Cache-Control": options.cacheControl,
    },
  });
}
