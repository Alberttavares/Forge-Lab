import { describe, expect, it } from "vitest";
import { resolvePwaConfig } from "../config/pwa.config";
import { generateServiceWorkerScript } from "./service-worker-script";

describe("generateServiceWorkerScript", () => {
  it("generates service worker with versioned caches, offline fallback, and API exclusions", () => {
    const config = resolvePwaConfig({ enabled: true, version: "2.3.4" });
    const script = generateServiceWorkerScript(config);

    expect(script).toContain('"version": "2.3.4"');
    expect(script).toContain('"offlineUrl": "/offline"');
    expect(script).toContain('"/api/"');
    expect(script).toContain('"/sanctum/"');
    expect(script).toContain('request.headers.has("Authorization")');
    expect(script).toContain('event.data.type === "SKIP_WAITING"');
    expect(script).toContain("caches.delete(oldName)");
  });

  it("generates a self-unregistering cleanup worker when PWA is disabled", () => {
    const config = resolvePwaConfig({ enabled: false });
    const script = generateServiceWorkerScript(config);

    expect(script).toContain("self.registration.unregister()");
    expect(script).not.toContain('self.addEventListener("fetch"');
  });

  it("precaches only the active icon set based on useDefaultIcon", () => {
    const defaultIconConfig = resolvePwaConfig({ useDefaultIcon: true });
    const defaultScript = generateServiceWorkerScript(defaultIconConfig);

    expect(defaultScript).toContain('"/pwa-default-icons/icon.svg"');
    expect(defaultScript).toContain('"/pwa-default-icons/apple-touch-icon.png"');
    expect(defaultScript).toContain('"/pwa-default-icons/apple-touch-icon-167x167.png"');
    expect(defaultScript).toContain('"/pwa-default-icons/apple-touch-icon-152x152.png"');
    expect(defaultScript).toContain('"/pwa-default-icons/icon-192x192.png"');
    expect(defaultScript).not.toContain('"/icons/icon-192x192.png"');
    expect(defaultScript).not.toContain('"/icons/apple-touch-icon.png"');

    const customIconConfig = resolvePwaConfig({ useDefaultIcon: false });
    const customScript = generateServiceWorkerScript(customIconConfig);

    expect(customScript).toContain('"/icons/icon-192x192.png"');
    expect(customScript).toContain('"/icons/apple-touch-icon.png"');
    expect(customScript).toContain('"/icons/apple-touch-icon-167x167.png"');
    expect(customScript).toContain('"/icons/apple-touch-icon-152x152.png"');
  });
});
