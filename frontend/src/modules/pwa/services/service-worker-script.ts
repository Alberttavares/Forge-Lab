import type { PwaConfig } from "../types/pwa.types";

/**
 * Gera o script JavaScript do Service Worker (`/sw.js`) a partir da configuracao
 * centralizada (`PwaConfig`), evitando duplicacao de versoes, rotas ou regras.
 */
export function generateServiceWorkerScript(config: PwaConfig): string {
  if (!config.enabled) {
    const prefixJson = JSON.stringify(`${config.cache.prefix}-`);

    return `// Forge Lab PWA disabled cleanup worker
const CACHE_PREFIX = ${prefixJson};

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX))
          .map((key) => caches.delete(key))
      );
      await self.registration.unregister();
      await self.clients.claim();
    })()
  );
});
`;
  }

  const serializedConfig = JSON.stringify(
    {
      cachePrefix: config.cache.prefix,
      version: config.version,
      offlineUrl: config.offline.fallbackUrl,
      precacheUrls: Array.from(
        new Set([config.offline.fallbackUrl, ...config.offline.precacheUrls])
      ),
      neverCachePrefixes: config.cache.neverCachePathPrefixes,
      runtimeRules: config.cache.runtimeRules,
      skipWaitingOnInstall: config.update.skipWaitingOnInstall,
    },
    null,
    2
  );

  return `// Forge Lab Service Worker (generated from centralized pwaConfig)
const PWA_SW_CONFIG = ${serializedConfig};

const CACHE_NAME_PREFIX = PWA_SW_CONFIG.cachePrefix + "-";
const VERSION_SUFFIX = "-" + PWA_SW_CONFIG.version;
const STATIC_CACHE = CACHE_NAME_PREFIX + "static" + VERSION_SUFFIX;
const PAGES_CACHE = CACHE_NAME_PREFIX + "pages" + VERSION_SUFFIX;
const RUNTIME_CACHE = CACHE_NAME_PREFIX + "runtime" + VERSION_SUFFIX;

const STATIC_IMAGE_EXTENSIONS = /\\.(?:png|jpg|jpeg|webp|svg|ico|woff2)$/i;

function isCacheableResponse(response) {
  return Boolean(
    response &&
      response.ok &&
      response.status === 200 &&
      (response.type === "basic" || response.type === "default")
  );
}

function shouldBypassRequest(request, url) {
  if (request.method !== "GET") {
    return true;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return true;
  }

  if (url.origin !== self.location.origin) {
    return true;
  }

  if (request.headers.has("Authorization")) {
    return true;
  }

  if (
    url.pathname === "/sw.js" ||
    url.pathname === "/manifest.webmanifest" ||
    url.pathname === "/manifest.json"
  ) {
    return true;
  }

  return PWA_SW_CONFIG.neverCachePrefixes.some((prefix) =>
    url.pathname.startsWith(prefix)
  );
}

function resolveStrategy(pathname) {
  const matchedRule = PWA_SW_CONFIG.runtimeRules.find((rule) =>
    pathname.startsWith(rule.pathPrefix)
  );

  if (matchedRule) {
    return matchedRule.strategy;
  }

  if (STATIC_IMAGE_EXTENSIONS.test(pathname)) {
    return "stale-while-revalidate";
  }

  return null;
}

async function putInCache(cacheName, request, response) {
  if (!isCacheableResponse(response)) {
    return;
  }

  const cache = await caches.open(cacheName);
  await cache.put(request, response.clone());
}

async function handleNavigationRequest(request) {
  try {
    const networkResponse = await fetch(request);

    if (isCacheableResponse(networkResponse)) {
      await putInCache(PAGES_CACHE, request, networkResponse);
    }

    return networkResponse;
  } catch {
    const cachedPage = await caches.match(request, { ignoreSearch: false });
    if (cachedPage) {
      return cachedPage;
    }

    const offlineFallback = await caches.match(PWA_SW_CONFIG.offlineUrl);
    if (offlineFallback) {
      return offlineFallback;
    }

    return new Response("Offline", {
      status: 503,
      statusText: "Service Unavailable",
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }

  const networkResponse = await fetch(request);
  await putInCache(cacheName, request, networkResponse);
  return networkResponse;
}

async function networkFirst(request, cacheName) {
  try {
    const networkResponse = await fetch(request);
    await putInCache(cacheName, request, networkResponse);
    return networkResponse;
  } catch {
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }

    throw new Error("Network and cache miss for " + request.url);
  }
}

async function staleWhileRevalidate(event, request, cacheName) {
  const cached = await caches.match(request);

  const networkPromise = fetch(request)
    .then(async (networkResponse) => {
      await putInCache(cacheName, request, networkResponse);
      return networkResponse;
    })
    .catch(() => cached);

  if (cached) {
    event.waitUntil(networkPromise);
    return cached;
  }

  const response = await networkPromise;
  if (response) {
    return response;
  }

  return new Response("", { status: 504, statusText: "Gateway Timeout" });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(STATIC_CACHE);

      // Garante o cache da pagina offline obrigatoria
      try {
        const offlineRequest = new Request(PWA_SW_CONFIG.offlineUrl, {
          cache: "reload",
        });
        const offlineResponse = await fetch(offlineRequest);
        if (isCacheableResponse(offlineResponse)) {
          await cache.put(PWA_SW_CONFIG.offlineUrl, offlineResponse);
        }
      } catch {
        // Ignora falha pontual durante install sem impedir inicializacao da aplicacao
      }

      const otherUrls = PWA_SW_CONFIG.precacheUrls.filter(
        (url) => url !== PWA_SW_CONFIG.offlineUrl
      );

      await Promise.allSettled(
        otherUrls.map(async (url) => {
          const response = await fetch(new Request(url, { cache: "reload" }));
          if (isCacheableResponse(response)) {
            await cache.put(url, response);
          }
        })
      );

      if (PWA_SW_CONFIG.skipWaitingOnInstall) {
        await self.skipWaiting();
      }
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter(
            (name) =>
              name.startsWith(CACHE_NAME_PREFIX) &&
              !name.endsWith(VERSION_SUFFIX)
          )
          .map((oldName) => caches.delete(oldName))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (shouldBypassRequest(request, url)) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(handleNavigationRequest(request));
    return;
  }

  const strategy = resolveStrategy(url.pathname);
  if (!strategy || strategy === "network-only") {
    return;
  }

  const targetCache =
    url.pathname.startsWith("/_next/static/") ? STATIC_CACHE : RUNTIME_CACHE;

  if (strategy === "cache-first") {
    event.respondWith(cacheFirst(request, targetCache));
    return;
  }

  if (strategy === "network-first") {
    event.respondWith(networkFirst(request, targetCache));
    return;
  }

  if (strategy === "stale-while-revalidate") {
    event.respondWith(staleWhileRevalidate(event, request, targetCache));
  }
});
`;
}
