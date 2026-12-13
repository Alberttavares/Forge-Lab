"use client";

import { BadgeDot, BadgePill, type PwaBadgeTone } from "./PwaStatusBadge.styles";

export interface PwaStatusBadgeProps {
  tone?: PwaBadgeTone;
  label: string;
}

export function PwaStatusBadge({
  tone = "neutral",
  label,
}: PwaStatusBadgeProps) {
  return (
    <BadgePill $tone={tone}>
      <BadgeDot $tone={tone} aria-hidden="true" />
      <span>{label}</span>
    </BadgePill>
  );
}
