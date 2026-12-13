"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useServices } from "@/shared/services/service-provider";

export function usePwaStatus() {
  const { pwaService } = useServices();

  const snapshot = useSyncExternalStore(
    (onStoreChange) => pwaService.subscribe(onStoreChange),
    () => pwaService.getSnapshot(),
    () => pwaService.getSnapshot()
  );

  const applyUpdate = useCallback(
    () => pwaService.applyUpdate(),
    [pwaService]
  );

  const checkForUpdates = useCallback(
    () => pwaService.checkForUpdates(),
    [pwaService]
  );

  return {
    enabled: snapshot.enabled,
    isOnline: snapshot.isOnline,
    updateAvailable: snapshot.updateAvailable,
    registrationState: snapshot.registrationState,
    lastError: snapshot.lastError,
    applyUpdate,
    checkForUpdates,
  };
}
