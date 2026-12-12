"use client";

import { HealthCheckPanel } from "../organisms/HealthCheckPanel";
import type { HealthServiceContract } from "../services/health-service";
import {
  Container,
  Eyebrow,
  Heading,
  Hero,
  Lead,
  PageMain,
} from "./SystemHealthTemplate.styles";

export interface SystemHealthTemplateProps {
  healthService?: HealthServiceContract;
}

export function SystemHealthTemplate({
  healthService,
}: SystemHealthTemplateProps) {
  return (
    <PageMain>
      <Container>
        <Hero>
          <Eyebrow>Full-Stack Project Template</Eyebrow>
          <Heading>Laravel + Next.js Starter</Heading>
          <Lead>
            Modular backend architecture paired with a Next.js App Router,
            Styled Components, and dependency-inverted Axios HTTP client.
          </Lead>
        </Hero>

        <HealthCheckPanel healthService={healthService} />
      </Container>
    </PageMain>
  );
}
