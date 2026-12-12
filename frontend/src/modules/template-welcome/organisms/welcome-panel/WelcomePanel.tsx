"use client";

import { WelcomeHeader } from "../../molecules/welcome-header";
import { WelcomePanelSection } from "./WelcomePanel.styles";

export function WelcomePanel() {
  return (
    <WelcomePanelSection aria-label="Painel de boas-vindas">
      <WelcomeHeader
        title="Bem-vindo ao meu template"
        subtitle="Uma base sólida para tirar seus próximos projetos do papel."
      />
    </WelcomePanelSection>
  );
}
