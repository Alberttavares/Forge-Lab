"use client";

import styled from "styled-components";

export type PwaBadgeTone = "neutral" | "warning" | "info" | "success";

const TONE_DOT_COLORS: Record<PwaBadgeTone, string> = {
  neutral: "#64748B",
  warning: "#D97706",
  info: "#2563EB",
  success: "#10B981",
};

export const BadgePill = styled.span<{ $tone: PwaBadgeTone }>`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: ${({ theme }) => theme.typography.fontSizes.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const BadgeDot = styled.span<{ $tone: PwaBadgeTone }>`
  width: 0.5rem;
  height: 0.5rem;
  border-radius: ${({ theme }) => theme.radii.full};
  background-color: ${({ $tone }) => TONE_DOT_COLORS[$tone]};
  flex-shrink: 0;
`;
