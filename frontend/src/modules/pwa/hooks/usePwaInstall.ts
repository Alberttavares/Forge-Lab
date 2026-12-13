"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useServices } from "@/shared/services/service-provider";

export function usePwaInstall() {
  const { pwaService } = useServices();

  const snapshot = useSyncExternalStore(
    (onStoreChange) => pwaService.subscribe(onStoreChange),
    () => pwaService.getSnapshot(),
    () => pwaService.getSnapshot()
  );

  const promptInstall = useCallback(
    () => pwaService.promptInstall(),
    [pwaService]
  );

  const dismissInstallPrompt = useCallback(
    () => pwaService.dismissInstallPrompt(),
    [pwaService]
  );

  return {
    enabled: snapshot.enabled,
    canInstall: snapshot.canInstall,
    isInstalled: snapshot.isInstalled,
    isIosInstallable: snapshot.isIosInstallable,
    isInstallDismissed: snapshot.isInstallDismissed,
    promptInstall,
    dismissInstallPrompt,
  };
}
