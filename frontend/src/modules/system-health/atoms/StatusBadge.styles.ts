"use client";

import styled, { css } from "styled-components";
import type { HealthRequestStatus } from "../types/health.types";

interface BadgeProps {
  $status: HealthRequestStatus;
}

export const Badge = styled.span<BadgeProps>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxs};
  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: ${({ theme }) => theme.typography.fontSizes.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  border: 1px solid;

  ${({ theme, $status }) => {
    switch ($status) {
      case "success":
        return css`
          background-color: ${theme.colors.successBg};
          border-color: ${theme.colors.successBorder};
          color: ${theme.colors.successText};
        `;
      case "error":
        return css`
          background-color: ${theme.colors.errorBg};
          border-color: ${theme.colors.errorBorder};
          color: ${theme.colors.errorText};
        `;
      case "loading":
        return css`
          background-color: ${theme.colors.infoBg};
          border-color: ${theme.colors.infoBorder};
          color: ${theme.colors.infoText};
        `;
      default:
        return css`
          background-color: ${theme.colors.surfaceMuted};
          border-color: ${theme.colors.border};
          color: ${theme.colors.textSecondary};
        `;
    }
  }}
`;
