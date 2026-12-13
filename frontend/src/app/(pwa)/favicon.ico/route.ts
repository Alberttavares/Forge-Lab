import { buildActiveIconFileResponse } from "@/modules/pwa/server/static-icon-response";

export const dynamic = "force-static";

export function GET(): Response {
  return buildActiveIconFileResponse({
    defaultFileName: "favicon.ico",
    customRelativePath: (icons) => icons.customFaviconPath,
    contentType: "image/x-icon",
    cacheControl: "public, max-age=86400, stale-while-revalidate=604800",
    notFoundMessage: "Favicon not found",
  });
}
