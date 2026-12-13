import { buildWebAppManifest, resolvePwaConfig } from "@/modules/pwa";

export const dynamic = "force-static";

export function GET(): Response {
  const config = resolvePwaConfig();
  const payload = config.enabled ? buildWebAppManifest(config) : {};

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/manifest+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, must-revalidate",
    },
  });
}
