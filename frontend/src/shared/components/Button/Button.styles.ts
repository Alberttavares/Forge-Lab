"use client";

import styled, { css } from "styled-components";

export type ButtonVariant = "primary" | "secondary";

interface StyledButtonProps {
  $variant: ButtonVariant;
}

export const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xs};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};
  min-height: 2.75rem;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: ${({ theme }) => theme.typography.fontSizes.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  line-height: 1;
  cursor: pointer;
  touch-action: manipulation;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 120ms ease,
    opacity 160ms ease;

  ${({ theme, $variant }) =>
    $variant === "primary"
      ? css`
          background-color: ${theme.colors.primary};
          color: ${theme.colors.primaryText};
          border: 1px solid ${theme.colors.primary};

          &:hover:not(:disabled) {
            background-color: ${theme.colors.primaryHover};
            border-color: ${theme.colors.primaryHover};
          }
        `
      : css`
          background-color: ${theme.colors.surfaceElevated};
          color: ${theme.colors.textSecondary};
          border: 1px solid ${theme.colors.borderStrong};

          &:hover:not(:disabled) {
            background-color: ${theme.colors.surface};
            color: ${theme.colors.textPrimary};
            border-color: ${theme.colors.textMuted};
          }
        `}

  &:active:not(:disabled) {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;
