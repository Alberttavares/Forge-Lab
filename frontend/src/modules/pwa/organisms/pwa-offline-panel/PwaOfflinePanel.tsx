"use client";

import Link from "next/link";
import { Button } from "@/shared/components/Button";
import { FeedbackState } from "@/shared/components/FeedbackState";
import { PwaStatusBadge } from "../../atoms/pwa-status-badge";
import { pwaConfig } from "../../config/pwa.config";
import { usePwaStatus } from "../../hooks/usePwaStatus";
import { OfflineActionRow, OfflinePanelCard } from "./PwaOfflinePanel.styles";

export function PwaOfflinePanel() {
  const { isOnline } = usePwaStatus();

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <OfflinePanelCard aria-label="Estado de conexão">
      <PwaStatusBadge
        tone={isOnline ? "success" : "warning"}
        label={isOnline ? "Conexão restabelecida" : "Você está offline"}
      />

      <FeedbackState
        tone={isOnline ? "success" : "warning"}
        title={
          isOnline
            ? "Conexão com a internet restabelecida"
            : "Sem conexão com a internet"
        }
        description={
          isOnline
            ? `Sua conexão voltou ao normal. Você já pode retomar o uso completo do ${pwaConfig.app.name}.`
            : "Não foi possível carregar esta página no momento. Verifique sua rede e tente novamente ou acesse uma rota já armazenada em cache."
        }
        action={
          <OfflineActionRow>
            <Button variant="primary" onClick={handleRetry}>
              Tentar novamente
            </Button>
            <Link href="/">
              <Button variant="secondary">Voltar ao início</Button>
            </Link>
          </OfflineActionRow>
        }
      />
    </OfflinePanelCard>
  );
}
