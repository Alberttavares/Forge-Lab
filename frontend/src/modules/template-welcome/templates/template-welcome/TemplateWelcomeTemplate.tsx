"use client";

import { FloatingNavbar } from "@/shared/components/FloatingNavbar";
import { HeroCanvasArtwork } from "../../molecules/hero-canvas-artwork";
import { FloatingTechnologies } from "../../organisms/floating-technologies";
import { TemplateFooter } from "../../organisms/template-footer";
import { WelcomePanel } from "../../organisms/welcome-panel";
import {
  PageMain,
  PageShell,
  WelcomeStage,
} from "./TemplateWelcomeTemplate.styles";

export function TemplateWelcomeTemplate() {
  return (
    <PageShell>
      <FloatingNavbar />
      <HeroCanvasArtwork />

      <PageMain>
        <WelcomeStage>
          <WelcomePanel />
          <FloatingTechnologies />
        </WelcomeStage>
      </PageMain>

      <TemplateFooter />
    </PageShell>
  );
}
