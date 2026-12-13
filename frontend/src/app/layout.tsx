import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { buildPwaMetadata, resolvePwaConfig } from "@/modules/pwa";
import { AppProviders } from "./providers";
import { StyledComponentsRegistry } from "./registry";

export function generateMetadata(): Metadata {
  return buildPwaMetadata(resolvePwaConfig());
}

export function generateViewport(): Viewport {
  const config = resolvePwaConfig();
  return {
    themeColor: config.display.themeColor,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const config = resolvePwaConfig();

  return (
    <html lang={config.app.lang}>
      <body>
        <StyledComponentsRegistry>
          <AppProviders>{children}</AppProviders>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
