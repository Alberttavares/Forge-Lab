"use client";

import type { HealthRequestStatus } from "../types/health.types";
import { Badge } from "./StatusBadge.styles";

export interface StatusBadgeProps {
  status: HealthRequestStatus;
}

const STATUS_LABELS: Record<HealthRequestStatus, string> = {
  idle: "Not checked",
  loading: "Checking...",
  success: "Connected",
  error: "Unavailable",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return <Badge $status={status}>{STATUS_LABELS[status]}</Badge>;
}
