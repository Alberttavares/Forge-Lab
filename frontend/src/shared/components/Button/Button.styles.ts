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
  min-height: 2.5rem;
  border-radius: ${({ theme }) => theme.radii.md};
  font-size: ${({ theme }) => theme.typography.fontSizes.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease, opacity 150ms ease;

  ${({ theme, $variant }) =>
    $variant === "primary"
      ? css`
          background-color: ${theme.colors.primary};
          color: ${theme.colors.primaryText};
          border: 1px solid ${theme.colors.primary};

          &:hover:not(:disabled) {
            background-color: ${theme.colors.primaryHover};
          }
        `
      : css`
          background-color: ${theme.colors.surface};
          color: ${theme.colors.textPrimary};
          border: 1px solid ${theme.colors.borderStrong};

          &:hover:not(:disabled) {
            background-color: ${theme.colors.surfaceMuted};
          }
        `}

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;
