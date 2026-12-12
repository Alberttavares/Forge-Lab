"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { AxiosHttpClient, type HttpClient } from "@/infrastructure/http";

export interface AppServices {
  httpClient: HttpClient;
}

const ServiceContext = createContext<AppServices | null>(null);

function createDefaultServices(): AppServices {
  return {
    httpClient: new AxiosHttpClient(),
  };
}

export interface ServiceProviderProps {
  children: ReactNode;
  services?: Partial<AppServices>;
}

export function ServiceProvider({ children, services }: ServiceProviderProps) {
  const resolvedServices = useMemo<AppServices>(() => {
    const defaults = createDefaultServices();

    return {
      ...defaults,
      ...services,
    };
  }, [services]);

  return (
    <ServiceContext.Provider value={resolvedServices}>
      {children}
    </ServiceContext.Provider>
  );
}

export function useServices(): AppServices {
  const context = useContext(ServiceContext);

  if (!context) {
    throw new Error("useServices must be used within a ServiceProvider.");
  }

  return context;
}
