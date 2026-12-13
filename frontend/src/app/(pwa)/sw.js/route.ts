import {
  generateServiceWorkerScript,
  resolvePwaConfig,
} from "@/modules/pwa";

export const dynamic = "force-static";

export function GET(): Response {
  const script = generateServiceWorkerScript(resolvePwaConfig());

  return new Response(script, {
    status: 200,
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "Service-Worker-Allowed": "/",
    },
  });
}
