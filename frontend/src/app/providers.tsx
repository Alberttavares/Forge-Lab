"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";
import { PwaInstallBanner } from "@/modules/pwa";
import {
  ServiceProvider,
  type AppServices,
} from "@/shared/services/service-provider";
import { GlobalStyle } from "@/styles/global/GlobalStyle";
import { theme } from "@/styles/theme";

export interface AppProvidersProps {
  children: ReactNode;
  services?: Partial<AppServices>;
}

export function AppProviders({ children, services }: AppProvidersProps) {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <ServiceProvider services={services}>
        {children}
        <PwaInstallBanner />
      </ServiceProvider>
    </ThemeProvider>
  );
}
