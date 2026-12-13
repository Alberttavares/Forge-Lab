"use client";

import { FloatingNavbar } from "@/shared/components/FloatingNavbar";
import { PwaOfflinePanel } from "../../organisms/pwa-offline-panel";
import { OfflineMain, OfflineShell } from "./OfflineFallbackTemplate.styles";

export function OfflineFallbackTemplate() {
  return (
    <OfflineShell>
      <FloatingNavbar />

      <OfflineMain>
        <PwaOfflinePanel />
      </OfflineMain>
    </OfflineShell>
  );
}
