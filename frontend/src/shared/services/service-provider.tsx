"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { AxiosHttpClient } from "@/infrastructure/http";
import {
  HttpHealthService,
  type HealthServiceContract,
} from "@/modules/system-health/services/health-service";

export interface AppServices {
  healthService: HealthServiceContract;
}

const ServiceContext = createContext<AppServices | null>(null);

function createDefaultServices(): AppServices {
  const httpClient = new AxiosHttpClient();

  return {
    healthService: new HttpHealthService(httpClient),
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
