"use client";

import { useEffect } from "react";
import { Button } from "@/shared/components/Button";
import { useServices } from "@/shared/services/service-provider";
import { PwaStatusBadge } from "../../atoms/pwa-status-badge";
import { pwaConfig } from "../../config/pwa.config";
import { usePwaInstall } from "../../hooks/usePwaInstall";
import { usePwaStatus } from "../../hooks/usePwaStatus";
import {
  BannerActions,
  BannerContainer,
  BannerMessage,
} from "./PwaInstallBanner.styles";

export function PwaInstallBanner() {
  const { pwaService } = useServices();
  const { isOnline, updateAvailable, applyUpdate } = usePwaStatus();
  const {
    enabled,
    canInstall,
    isInstalled,
    isIosInstallable,
    isInstallDismissed,
    promptInstall,
    dismissInstallPrompt,
  } = usePwaInstall();

  useEffect(() => {
    void pwaService.initialize();
    return () => {
      pwaService.dispose();
    };
  }, [pwaService]);

  if (!enabled) {
    return null;
  }

  if (updateAvailable) {
    return (
      <BannerContainer role="status" aria-live="polite" aria-label="Atualização disponível">
        <PwaStatusBadge tone="info" label="Atualização disponível" />
        <BannerMessage>
          Uma nova versão do {pwaConfig.app.name} está pronta para ser ativada.
        </BannerMessage>
        <BannerActions>
          <Button variant="primary" onClick={() => void applyUpdate()}>
            Atualizar
          </Button>
        </BannerActions>
      </BannerContainer>
    );
  }

  if (!isOnline) {
    return (
      <BannerContainer role="status" aria-live="polite" aria-label="Modo offline">
        <PwaStatusBadge tone="warning" label="Sem conexão" />
        <BannerMessage>
          Você está offline. Recursos previamente armazenados continuam disponíveis.
        </BannerMessage>
      </BannerContainer>
    );
  }

  if (
    !pwaConfig.installPrompt.autoShow ||
    isInstalled ||
    isInstallDismissed
  ) {
    return null;
  }

  if (canInstall) {
    return (
      <BannerContainer role="region" aria-label={`Instalar ${pwaConfig.app.name}`}>
        <PwaStatusBadge tone="info" label={`Instalar ${pwaConfig.app.name}`} />
        <BannerMessage>
          Adicione a aplicação ao dispositivo para acesso rápido e suporte offline.
        </BannerMessage>
        <BannerActions>
          <Button variant="secondary" onClick={dismissInstallPrompt}>
            Agora não
          </Button>
          <Button variant="primary" onClick={() => void promptInstall()}>
            Instalar
          </Button>
        </BannerActions>
      </BannerContainer>
    );
  }

  if (isIosInstallable) {
    return (
      <BannerContainer role="region" aria-label={`Instalar ${pwaConfig.app.name} no iOS`}>
        <PwaStatusBadge tone="info" label="Instalar no iOS" />
        <BannerMessage>
          No Safari, toque em Compartilhar e escolha &ldquo;Adicionar à Tela de
          Início&rdquo;.
        </BannerMessage>
        <BannerActions>
          <Button variant="secondary" onClick={dismissInstallPrompt}>
            Entendi
          </Button>
        </BannerActions>
      </BannerContainer>
    );
  }

  return null;
}
