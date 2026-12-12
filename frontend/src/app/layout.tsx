import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppProviders } from "./providers";
import { StyledComponentsRegistry } from "./registry";

export const metadata: Metadata = {
  title: "Fullstack Project Template",
  description:
    "Reusable full-stack template with Laravel REST API and Next.js App Router + Styled Components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <AppProviders>{children}</AppProviders>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
