import { buildActiveIconFileResponse } from "@/modules/pwa/server/static-icon-response";

export const dynamic = "force-static";

export function GET(): Response {
  return buildActiveIconFileResponse({
    defaultFileName: "apple-touch-icon.png",
    customRelativePath: (icons) => icons.customAppleTouchIconPath,
    contentType: "image/png",
    cacheControl: "public, max-age=3600, must-revalidate",
    notFoundMessage: "Apple touch icon not found",
  });
}
