"use client";

import { Button } from "@/shared/components/Button";
import { FeedbackState } from "@/shared/components/FeedbackState";
import pulseIcon from "../assets/pulse-icon.svg";
import { StatusBadge } from "../atoms/StatusBadge";
import { useSystemHealth } from "../hooks/useSystemHealth";
import { HealthStatusCard } from "../molecules/HealthStatusCard";
import type { HealthServiceContract } from "../services/health-service";
import { HealthStatusCardSkeleton } from "../skeletons/HealthStatusCardSkeleton";
import {
  ActionsRow,
  IconBox,
  Panel,
  PanelHeader,
  PanelSubtitle,
  PanelTitle,
  TitleGroup,
} from "./HealthCheckPanel.styles";

export interface HealthCheckPanelProps {
  healthService?: HealthServiceContract;
}

export function HealthCheckPanel({ healthService }: HealthCheckPanelProps) {
  const {
    status,
    result,
    errorMessage,
    validationErrors,
    checkHealth,
    reset,
  } = useSystemHealth(healthService);

  const iconSrc = typeof pulseIcon === "string" ? pulseIcon : pulseIcon.src;
  const isLoading = status === "loading";

  return (
    <Panel aria-label="Backend health integration panel">
      <PanelHeader>
        <TitleGroup>
          <IconBox aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={iconSrc} alt="" width={18} height={18} />
          </IconBox>
          <div>
            <PanelTitle>API Health Check</PanelTitle>
            <PanelSubtitle>
              Verifies the injected HTTP client contract against Laravel{" "}
              <code>/api/v1/health</code>.
            </PanelSubtitle>
          </div>
        </TitleGroup>

        <StatusBadge status={status} />
      </PanelHeader>

      <ActionsRow>
        <Button
          onClick={() => void checkHealth()}
          isLoading={isLoading}
          loadingLabel="Checking API..."
        >
          Check API Health
        </Button>

        <Button
          variant="secondary"
          onClick={reset}
          disabled={status === "idle" || isLoading}
        >
          Reset
        </Button>
      </ActionsRow>

      {isLoading ? <HealthStatusCardSkeleton /> : null}

      {status === "idle" ? (
        <FeedbackState
          tone="neutral"
          title="No health check executed yet"
          description="Click Check API Health to test end-to-end communication with the Laravel backend."
        />
      ) : null}

      {status === "error" && errorMessage ? (
        <FeedbackState
          tone="error"
          title="Backend connection failed"
          description={errorMessage}
          validationErrors={validationErrors}
        />
      ) : null}

      {status === "success" && result ? (
        <>
          <FeedbackState
            tone="success"
            title="Connection verified"
            description={result.message}
          />
          <HealthStatusCard result={result} />
        </>
      ) : null}
    </Panel>
  );
}
