import type { Metadata } from "next";
import { OfflineFallbackTemplate } from "@/modules/pwa";

export const metadata: Metadata = {
  title: "Sem conexão — Forge Lab",
  description: "Modo offline do Forge Lab.",
};

export default function OfflinePage() {
  return <OfflineFallbackTemplate />;
}
