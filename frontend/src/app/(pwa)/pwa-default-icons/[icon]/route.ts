import {
  buildDefaultAssetResponse,
  getDefaultPwaIconParams,
} from "@/modules/pwa/server/static-icon-response";

export const dynamic = "force-static";

export function generateStaticParams(): Array<{ icon: string }> {
  return getDefaultPwaIconParams();
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ icon: string }> }
): Promise<Response> {
  const { icon } = await context.params;
  return buildDefaultAssetResponse(icon);
}
