"use client";

import { StatusBadge } from "../atoms/StatusBadge";
import type { HealthCheckResult } from "../types/health.types";
import { formatHealthTimestamp } from "../utils/format-health-timestamp";
import {
  Card,
  CardHeader,
  CardTitle,
  MetaGrid,
  MetaItem,
  MetaLabel,
  MetaValue,
} from "./HealthStatusCard.styles";

export interface HealthStatusCardProps {
  result: HealthCheckResult;
}

export function HealthStatusCard({ result }: HealthStatusCardProps) {
  const { data } = result;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{data.service}</CardTitle>
        <StatusBadge status="success" />
      </CardHeader>

      <MetaGrid>
        <MetaItem>
          <MetaLabel>Status</MetaLabel>
          <MetaValue>{data.status}</MetaValue>
        </MetaItem>
        <MetaItem>
          <MetaLabel>Environment</MetaLabel>
          <MetaValue>{data.environment}</MetaValue>
        </MetaItem>
        <MetaItem>
          <MetaLabel>Version</MetaLabel>
          <MetaValue>{data.version}</MetaValue>
        </MetaItem>
        <MetaItem>
          <MetaLabel>Checked At</MetaLabel>
          <MetaValue>{formatHealthTimestamp(data.checked_at)}</MetaValue>
        </MetaItem>
      </MetaGrid>
    </Card>
  );
}
